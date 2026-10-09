# defjam-sw installer

The installer page of [defjam-sw](https://github.com/R-drg/defjam-sw), the Nintendo Switch port of
*Def Jam: Fight for NY* (Xbox): **https://r-drg.github.io/defjam-sw-installer/**

You give it your own copy of the original Xbox game (a disc image — full dump or xiso — or the extracted disc with its
`default.xbe`) and it gives you a zip ready to extract into `sdmc:/switch/`. Everything runs in your browser: the
game files never leave your computer.

It is [the-simpsons-game-nx-installer](https://github.com/R-drg/the-simpsons-game-nx-installer) for this game, itself
adapted from [nfsmw-nx-installer](https://github.com/StevensND/nfsmw-nx-installer) by StevensND: the same three
steps, the same disc image reader and zip writer, and the same way of streaming a package of several GB to disk.

## What it does

1. Finds `default.xbe` (in the disc image, or in the chosen folder, even one level down) and identifies it by its
   SHA-256 in `release/manifest.json`. defjam-sw is compiled from one exact executable (the USA release), so the page
   refuses any other: it tells the same game in another release (by the title ID `45410049` in the executable's
   certificate) apart from a different game.
2. Downloads `defjamx.nro` and checks its SHA-256.
3. Writes the zip: the program, `defjamx_env.txt` (settings), `LICENSES.txt` and, for a first installation, the
   disc's files under `game/` (without `$SystemUpdate`), all in `defjamx/`. The update package leaves the disc and the
   settings file out and needs only `default.xbe`.
4. Streams the zip to disk through the service worker, so it never has to fit in memory.

The page and the downloaded program are cached by the service worker: after the first visit it also works without a
connection.

## Layout

| Path | Contents |
|---|---|
| `index.html`, `app.js` | The page and its interface (English, Spanish, Brazilian Portuguese: `lib/i18n.js`) |
| `worker.js` | Builds the package off the main thread |
| `sw.js` | Offline cache and the download stream |
| `lib/` | Disc image reader, identification and packaging, zip writer |
| `release/` | The list of builds, the settings file and the licences that go into the zip |
| `test/` | A Node script that runs the same code as the page on a synthetic game |

## Deployment

The NRO is not stored here. It is the `defjamx.nro` asset of a release of
[R-drg/defjam-sw](https://github.com/R-drg/defjam-sw/releases). The workflow in `.github/workflows/deploy.yml` tests
the package code, downloads the NRO from the latest release, checks its SHA-256 against `release/manifest.json`, and
publishes the page on GitHub Pages. It runs on every push to `main`; after publishing a new release, run it by hand
from the Actions tab. Pages must be set to deploy from GitHub Actions (Settings > Pages > Source).

To publish a new build: run `tools/release.sh` in defjam-sw, which prints the new `nro_sha256` for
`release/manifest.json`, and copy its `dist/defjamx_env.txt` and `dist/LICENSES.txt` here.

## Testing locally

```sh
node test/package_node.mjs [path/to/default.xbe]
cp /path/to/defjamx.nro release/
python3 serve.py           # http://127.0.0.1:8194/
```

With a path to your own `default.xbe`, the test also checks that the manifest knows it.

## Licence

GPL-3.0 (`LICENSE`), as nfsmw-nx-installer. Third-party parts are listed in [NOTICES.md](NOTICES.md).

<sub>*Def Jam: Fight for NY* © 2004 Electronic Arts Inc., developed by AKI Corporation. This is an unofficial fan
project, not affiliated with or endorsed by Electronic Arts, AKI Corporation, Def Jam Recordings, Microsoft or
Nintendo.</sub>
