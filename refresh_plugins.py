#!/usr/bin/env python3
import json
import urllib.request
from pathlib import Path

UPSTREAM = "https://raw.githubusercontent.com/phisher98/cloudstream-extensions-phisher/refs/heads/builds/plugins.json"
ALLOWED = {
    "AllMovieLandProvider",
    "AnimeDekhoProvider",
    "Animedubhindi",
    "AnimePahe",
    "Animesalt",
    "Aniworld",
    "Anizone",
    "Cinemacity",
    "DudeFilms",
    "Fivemovierulz",
    "FourKHDHub",
    "HDhub4u",
    "Hdmovie2",
    "HiAnime",
    "Hindmoviez",
    "MassTamilanProvider",
    "MovieBoxProvider",
    "Movies4u",
    "MoviesDrive",
    "MultiMoviesProvider",
    "TamilMV",
    "ToonHub",
    "Toonstream",
    "UHDmoviesProvider",
    "VegaMovies",
    "XonProvider",
}

req = urllib.request.Request(UPSTREAM, headers={"User-Agent": "Telugu-CloudStream-Repo-builder"})
with urllib.request.urlopen(req, timeout=30) as response:
    source = json.load(response)

selected = [item for item in source if item.get("internalName") in ALLOWED]
missing = ALLOWED - {item.get("internalName") for item in selected}
if missing:
    raise SystemExit("Missing upstream providers: " + ", ".join(sorted(missing)))

Path("plugins.json").write_text(json.dumps(selected, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("Updated providers:", ", ".join(x["internalName"] for x in selected))
