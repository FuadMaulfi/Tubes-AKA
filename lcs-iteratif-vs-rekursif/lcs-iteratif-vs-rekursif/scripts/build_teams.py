"""Membuat data/teams.js: profil tiap klub (rata-rata Finishing & Aggression 11 pemain terbaik)."""
import csv, json, os
from collections import defaultdict
base = os.path.join(os.path.dirname(__file__), "..", "data")
clubs = defaultdict(list)
with open(os.path.join(base, "FIFA17_official_data.csv"), encoding="utf-8") as f:
    for r in csv.DictReader(f):
        if r["Club"].strip():
            try: clubs[r["Club"]].append((float(r["Overall"]), float(r["Finishing"]), float(r["Aggression"])))
            except ValueError: pass
teams = {}
for c, ps in clubs.items():
    if len(ps) < 11: continue
    top = sorted(ps, reverse=True)[:11]
    teams[c] = {"f": round(sum(p[1] for p in top)/11, 1), "a": round(sum(p[2] for p in top)/11, 1)}
with open(os.path.join(base, "teams.js"), "w", encoding="utf-8") as f:
    f.write("window.TEAMS = " + json.dumps(teams, ensure_ascii=False) + ";\n")
print(len(teams), "klub")
