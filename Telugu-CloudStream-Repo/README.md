# Telugu CloudStream Repository

A separate CloudStream repository index with Telugu-supporting providers selected from the public Phisher extensions build.

## Included providers
- **TamilMV** — provider description lists Telugu among its movie languages.
- **XonProvider** — provider description lists Telugu and supports movies, series and anime.

**Audio limitation:** This is a Telugu-supporting provider shortlist, not a guaranteed Telugu-audio-only filter. Individual titles may not have Telugu audio. Check available audio tracks in the player.

## Install
Add this repository URL in CloudStream:
`https://raw.githubusercontent.com/241fa18462-Tarun/Telugu-CloudStream-Repo/main/repo.json`

## Publish
Upload these files to the root of the public GitHub repository `241fa18462-Tarun/Telugu-CloudStream-Repo` on the `main` branch.

## Refresh provider versions
Run `python refresh_plugins.py` from this folder, then commit the updated `plugins.json`.

## Separation
This repository has its own `repo.json` and `plugins.json`. It does not modify or replace the original Phisher Repo. The provider packages remain hosted by their upstream maintainer.
