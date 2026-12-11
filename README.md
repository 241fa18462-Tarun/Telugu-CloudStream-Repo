# Telugu CloudStream Repository

A separate CloudStream repository index with selected providers from the public Phisher extensions build (`phisher98/cloudstream-extensions-phisher`).

## Included providers (26)
- `AllMovieLandProvider`
- `AnimeDekhoProvider`
- `Animedubhindi`
- `AnimePahe`
- `Animesalt`
- `Aniworld`
- `Anizone`
- `Cinemacity`
- `DudeFilms`
- `Fivemovierulz`
- `FourKHDHub`
- `HDhub4u`
- `Hdmovie2`
- `HiAnime`
- `Hindmoviez`
- `MassTamilanProvider`
- `MovieBoxProvider`
- `Movies4u`
- `MoviesDrive`
- `MultiMoviesProvider`
- `TamilMV`
- `ToonHub`
- `Toonstream`
- `UHDmoviesProvider`
- `VegaMovies`
- `XonProvider`

**Note:** Individual titles and audio tracks depend on each upstream provider. Check available audio tracks in the player.

## Install
Add this repository URL in CloudStream:
`https://raw.githubusercontent.com/241fa18462-Tarun/Telugu-CloudStream-Repo/main/repo.json`

## Publish
Upload these files to the root of the public GitHub repository `241fa18462-Tarun/Telugu-CloudStream-Repo` on the `main` branch.

## Refresh provider versions
Run `python refresh_plugins.py` from this folder, then commit the updated `plugins.json`.

## Separation
This repository has its own `repo.json` and `plugins.json`. It does not modify or replace the original Phisher Repo. The provider packages remain hosted by their upstream maintainer.
