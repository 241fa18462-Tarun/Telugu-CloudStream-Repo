# Telugu CloudStream & Nuvio Repository

A repository hosting CloudStream (`.cs3`) and Nuvio (`.js`) provider indexes.

---

## Quick Copy & Paste

### 1. CloudStream (`repo.json`)
Paste this URL into **CloudStream → Settings → Extensions → Add Repository**:
```text
https://raw.githubusercontent.com/241fa18462-Tarun/Telugu-CloudStream-Repo/main/repo.json
```

### 2. Nuvio (`nuvio/manifest.json`)
Paste this URL into **Nuvio → Settings → Plugins → Add Repository**:
```text
https://raw.githubusercontent.com/241fa18462-Tarun/Telugu-CloudStream-Repo/main/nuvio/manifest.json
```

### 3. Stremio (HTTP Addon Server Required)
> **Note:** Stremio cannot load a static GitHub Raw `manifest.json` (like `nuvio/manifest.json`) because Stremio addons require a live HTTP server implementing `/manifest.json` and `/stream/:type/:id.json` endpoints.  
> To use Nuvio/CloudStream-style providers in Stremio, deploy a Stremio addon server (e.g., on Vercel or Cloudflare Workers) and paste its hosted `manifest.json` URL into **Stremio → Addons → Community Addons**:
```text
https://your-hosted-stremio-addon.example.com/manifest.json
```

---

## Included CloudStream Providers (26)
`AllMovieLandProvider`, `AnimeDekhoProvider`, `Animedubhindi`, `AnimePahe`, `Animesalt`, `Aniworld`, `Anizone`, `Cinemacity`, `DudeFilms`, `Fivemovierulz`, `FourKHDHub`, `HDhub4u`, `Hdmovie2`, `HiAnime`, `Hindmoviez`, `MassTamilanProvider`, `MovieBoxProvider`, `Movies4u`, `MoviesDrive`, `MultiMoviesProvider`, `TamilMV`, `ToonHub`, `Toonstream`, `UHDmoviesProvider`, `VegaMovies`, `XonProvider`

## Included Nuvio Providers (21)
`MalluMV`, `MovieBox`, `MovieBlast`, `NetMirror`, `CinemaCity`, `Castle`, `AllMovieLand`, `StreamFlix`, `MoviesMod`, `DooFlix`, `LS2AllAnimes`, `Einthusan`, `MoviesDrive`, `4KHDHub`, `AnimeSalt`, `Torrentio`, `CNCVerse`, `Nuvibox`, `Comet`, `WebStreamr`, `Peerflix`

**Note:** Individual titles and audio tracks depend on each upstream provider. Check available audio tracks in the player.
