# Telugu CloudStream Repository

A separate CloudStream repository index containing Telugu-supporting providers selected from the public Phisher extensions build.

## Included providers
- **TamilMV** — provider description lists Telugu among its movie languages.
- **XonProvider** — provider description lists Telugu and supports movies, series and anime.

**Audio limitation:** This is a provider shortlist, not a Telugu-audio filter. A provider may return content in several languages, and individual titles may not have a Telugu audio track. Check the audio track in the player.

## Publish on GitHub
1. Create a new **public** GitHub repository named `Telugu-CloudStream-Repo`.
2. Upload `repo.json`, `plugins.json`, `refresh_plugins.py`, and this README to the repository root on the `main` branch.
3. In `repo.json`, replace `YOUR_GITHUB_USERNAME` with your GitHub username.
4. Commit the files.
5. Add this URL in CloudStream:
   `https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/Telugu-CloudStream-Repo/main/repo.json`

## Refresh provider versions
Run `python refresh_plugins.py` from the repository folder, then commit the updated `plugins.json`. Python 3 is required.

## Separation
This repository points to its own `plugins.json`. It does not edit, fork, or replace the original Phisher Repo. The `.cs3` packages remain hosted by their upstream maintainer.

## Legal and safety note
Only access content you are authorized to view. Third-party providers and domains can change or stop working; this repository does not host media.
