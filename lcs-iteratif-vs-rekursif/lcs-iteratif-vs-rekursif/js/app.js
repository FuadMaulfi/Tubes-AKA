const $ = id => document.getElementById(id);
let chart = null;

function init() {
  const names = Object.keys(window.TEAMS).sort();
  for (const id of ["teamA", "teamB"])
    $(id).innerHTML = names.map(n => `<option>${n}</option>`).join("");
  $("teamA").value = names.includes("FC Barcelona") ? "FC Barcelona" : names[0];
  $("teamB").value = names.includes("Real Madrid") ? "Real Madrid" : names[1];
  $("info").textContent = `${names.length} klub tersedia (dari FIFA17_official_data.csv)`;
  $("size").max = MAX_SIZE;
}

const steps = (n, k = 8) => [...new Set(Array.from({ length: k }, (_, i) => Math.max(1, Math.round(n * (i + 1) / k))))];

function run() {
  const A = $("teamA").value, B = $("teamB").value;
  const n = Math.min(Math.max(parseInt($("size").value) || 1, 1), MAX_SIZE);
  const reps = Math.max(parseInt($("reps").value) || 1, 1);
  const mode = document.querySelector('input[name="mode"]:checked').value;
  $("size").value = n;
  const a = eventSequence(A), b = eventSequence(B);
  const useIt = mode !== "rec", useRec = mode !== "iter";

  const rs = steps(n).map(size => ({
    size,
    it: useIt ? measure(() => lcsIterative(a, b, size), reps) : undefined,
    rc: useRec ? measure(() => lcsRecursive(a, b, size), reps) : undefined
  }));
  renderTable(rs, useIt, useRec);
  renderChart(rs, useIt, useRec);

  const last = rs[rs.length - 1], lcs = (last.it || last.rc || {}).result;
  const pv = Math.min(n, 60);
  $("summary").innerHTML = lcs === undefined ? "Hasil LCS tidak tersedia (stack overflow)." :
    `LCS <b>${A}</b> vs <b>${B}</b> pada ${n} kejadian = <b>${lcs}</b> (kemiripan ${(100 * lcs / n).toFixed(1)}%).`;
  $("preview").textContent = `${A}: ${toText(a, pv)}\n${B}: ${toText(b, pv)}\n(G = gol, Y = kartu kuning, R = kartu merah; ${pv} kejadian pertama)`;
  $("results").hidden = false;
}

function renderTable(rs, it, rc) {
  const cell = x => x === null ? "Stack overflow" : x.ms.toFixed(4);
  let h = "<tr><th>Input size (n)</th><th>LCS</th>" + (it ? "<th>Iteratif (ms)</th>" : "") + (rc ? "<th>Rekursif (ms)</th>" : "") + (it && rc ? "<th>Lebih cepat</th>" : "") + "</tr>";
  for (const r of rs) {
    const o = r.it || r.rc;
    h += `<tr><td>${r.size}</td><td>${o ? o.result : "-"}</td>`;
    if (it) h += `<td>${cell(r.it)}</td>`;
    if (rc) h += `<td>${cell(r.rc)}</td>`;
    if (it && rc) h += `<td>${r.it && r.rc ? (r.it.ms <= r.rc.ms ? "Iteratif" : "Rekursif") : "-"}</td>`;
    h += "</tr>";
  }
  $("table").innerHTML = h;
}

function renderChart(rs, it, rc) {
  const ds = [];
  if (it) ds.push({ label: "Iteratif", data: rs.map(r => r.it && r.it.ms), borderColor: "#2563eb", backgroundColor: "#2563eb", tension: .25 });
  if (rc) ds.push({ label: "Rekursif", data: rs.map(r => r.rc && r.rc.ms), borderColor: "#dc2626", backgroundColor: "#dc2626", tension: .25 });
  if (chart) chart.destroy();
  chart = new Chart($("chart"), {
    type: "line",
    data: { labels: rs.map(r => r.size), datasets: ds },
    options: { responsive: true,
      scales: { x: { title: { display: true, text: "Input size (panjang urutan kejadian)" } },
                y: { title: { display: true, text: "Running time rata-rata (ms)" }, beginAtZero: true } },
      plugins: { title: { display: true, text: "Running Time LCS: Iteratif vs Rekursif" } } }
  });
}

$("runBtn").addEventListener("click", run);
$("maxBtn").addEventListener("click", () => { $("size").value = MAX_SIZE; });
init();
