<div align="center">

<img src="web/public/icon-512.png" alt="Song Catcher logo" width="112" height="112">

# Song Catcher

**Self-hosted music downloader for Deezer and YouTube.**<br>
Run it as a web app on your own server, or as a desktop app on Linux, Windows and macOS.

[![Latest release](https://img.shields.io/github/v/release/djuricmarko/song-catcher?style=flat-square&color=a238ff)](https://github.com/djuricmarko/song-catcher/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/djuricmarko/song-catcher/ci.yaml?branch=main&style=flat-square&label=CI)](https://github.com/djuricmarko/song-catcher/actions/workflows/ci.yaml)
[![Downloads](https://img.shields.io/github/downloads/djuricmarko/song-catcher/total?style=flat-square&color=2ea44f)](https://github.com/djuricmarko/song-catcher/releases)
[![License: MIT](https://img.shields.io/github/license/djuricmarko/song-catcher?style=flat-square&color=blue)](LICENSE)
<br>
![Node.js](https://img.shields.io/badge/node-%E2%89%A522.9-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Platforms](https://img.shields.io/badge/platforms-Linux%20%7C%20Windows%20%7C%20macOS-lightgrey?style=flat-square)
![Docker](https://img.shields.io/badge/docker-ready-2496ED?style=flat-square&logo=docker&logoColor=white)

[**Download**](#-download) · [**Features**](#-features) · [**Quick start**](#-quick-start) · [**Configuration**](#%EF%B8%8F-configuration) · [**Development**](#%EF%B8%8F-development)

<br>

<img src="docs/screenshot.png" alt="Song Catcher search page" width="900">

</div>

<br>

## ✨ Features

|     |                                                                                                   |
| --- | ------------------------------------------------------------------------------------------------- |
| 🔎  | **Search Deezer** for tracks, albums and artists, and preview tracks before you download them.    |
| 💿  | **Download tracks, albums and playlists** as MP3 or FLAC, fully tagged and with cover art.        |
| 📺  | **Grab audio from YouTube**: a single video or a whole playlist.                                  |
| 📊  | **Live download queue** with per-track progress and download speed, plus a built-in file browser. |
| 🖥️  | **Web or desktop**: host it on a server, run it in Docker, or install the native app.             |
| 🎛️  | **MPD integration**, HTTP/SOCKS **proxy** support and HTTP Basic **auth**.                        |

## 📦 Download

Grab the installer for your platform from the [**latest release**](https://github.com/djuricmarko/song-catcher/releases/latest).

| Platform   | Package                          |
| ---------- | -------------------------------- |
| 🐧 Linux   | `.AppImage` or `.tar.gz` (x64)   |
| 🪟 Windows | `.exe` installer (x64)           |
| 🍎 macOS   | `.dmg` or `.zip` (Apple Silicon) |

The desktop app needs no Node.js, no `.env` file and no terminal. The backend runs inside the app, and `yt-dlp` and
`ffmpeg` are bundled.

> [!NOTE]
> The installers are not code-signed, so Windows SmartScreen and macOS Gatekeeper show a warning on first launch.

## 🚀 Quick start

### 🖥️ Desktop app

1. Install and open Song Catcher.
2. Paste your [ARL cookie](#-getting-your-arl-cookie) when the first launch asks for it.
3. Search, click download, done. Files go to `Music/Song Catcher` in your home folder unless you pick another folder.

<details>
<summary><b>Desktop tips</b></summary>
<br>

- Open the settings from the gear in the sidebar or **File → Settings…** (<kbd>Ctrl</kbd>+<kbd>,</kbd>). Saving a
  new ARL or download setting asks to reload the app, which restarts the download service.
- **File → Update yt-dlp** fetches the latest yt-dlp when YouTube downloads start failing.
- FLAC needs `metaflac` (from the `flac` package) installed on the computer.
- To run or package the app from source:

  ```bash
  npm install
  npm run desktop        # build everything and start the app
  npm run desktop:dist   # build an installer for your platform into desktop/release/
  ```

</details>

### 🌐 Web app

**Requirements:** Node.js 22.9+, `ffmpeg` and `yt-dlp` for YouTube downloads, and `metaflac` (from the `flac` package)
for FLAC.

```bash
git clone https://github.com/djuricmarko/song-catcher.git
cd song-catcher

npm install
cp .env.example .env   # then set DEEZER_COOKIE_ARL
npm run build
npm run start:server
```

Then open **<http://127.0.0.1:5000>**.

> [!TIP]
> On Linux, `scripts/install-desktop-entry.sh` adds Song Catcher to your application menu. Launching it starts the
> server in the background and opens the UI in your browser. Run it with `--uninstall` to remove the entry.

### 🐳 Docker

```bash
docker build -t song-catcher .

docker run --rm -p 5000:5000 \
  -v "$(pwd)/downloads:/mnt/deezer-downloader" \
  -e DEEZER_COOKIE_ARL=your_arl_cookie \
  song-catcher
```

The image ships with `ffmpeg`, `flac` and `yt-dlp`. Downloads are stored in `/mnt/deezer-downloader`.

## 🔑 Getting your ARL cookie

1. Log in to [deezer.com](https://www.deezer.com) in your browser.
2. Open the developer tools (<kbd>F12</kbd>).
3. Go to **Storage → Cookies** (Firefox) or **Application → Cookies** (Chromium), find the `arl` cookie for
   `deezer.com` and copy its value.

> [!WARNING]
> The ARL works like a password. Never commit it, and never expose the app to the internet without authentication:
> set `DEEZER_AUTH_USER` and `DEEZER_AUTH_PASSWORD`, or put it behind an authenticating reverse proxy.

## ⚙️ Configuration

The web app is configured with environment variables; [`.env.example`](.env.example) is a documented starting point.
The desktop app keeps these in its settings instead.

The only required variable is `DEEZER_COOKIE_ARL`. Everything else has a sensible default.

<details>
<summary><b>All environment variables</b></summary>
<br>

#### Deezer

| Variable            | Default      | Description                                                               |
| ------------------- | ------------ | ------------------------------------------------------------------------- |
| `DEEZER_COOKIE_ARL` | **required** | Deezer ARL cookie.                                                        |
| `DEEZER_QUALITY`    | `mp3`        | `mp3` or `flac`. Falls back to MP3 if the account has no lossless access. |
| `DEEZER_PROXY_URL`  | empty        | Optional `https://`, `socks5://` or `socks5h://` proxy.                   |

#### Server

| Variable               | Default     | Description                                                               |
| ---------------------- | ----------- | ------------------------------------------------------------------------- |
| `DEEZER_HTTP_HOST`     | `127.0.0.1` | HTTP listen address. Use `0.0.0.0` in Docker.                             |
| `DEEZER_HTTP_PORT`     | `5000`      | HTTP listen port.                                                         |
| `DEEZER_URL_PREFIX`    | empty       | Reverse-proxy path prefix, for example `/deezer`.                         |
| `DEEZER_AUTH_USER`     | empty       | HTTP Basic auth user. Set with `DEEZER_AUTH_PASSWORD` to require a login. |
| `DEEZER_AUTH_PASSWORD` | empty       | HTTP Basic auth password. `/api/health` stays public for health checks.   |
| `DEEZER_WORKERS`       | `4`         | Number of download workers (1–32).                                        |
| `DEEZER_TASK_HISTORY`  | `500`       | Maximum number of finished tasks kept in the queue.                       |

#### Downloads

| Variable                      | Default                  | Description                                                        |
| ----------------------------- | ------------------------ | ------------------------------------------------------------------ |
| `DEEZER_DOWNLOAD_DIR`         | `/tmp/deezer-downloader` | Base download directory.                                           |
| `DEEZER_SONGS_DIR`            | `${base}/songs`          | Track directory.                                                   |
| `DEEZER_ALBUMS_DIR`           | `${base}/albums`         | Album directory.                                                   |
| `DEEZER_PLAYLISTS_DIR`        | `${base}/playlists`      | Playlist directory.                                                |
| `DEEZER_YOUTUBE_DIR`          | `${base}/youtube`        | YouTube download directory.                                        |
| `DEEZER_YOUTUBE_PLAYLIST_MAX` | `500`                    | Maximum number of songs taken from one YouTube playlist (1–10000). |

#### MPD

| Variable                    | Default     | Description                                                               |
| --------------------------- | ----------- | ------------------------------------------------------------------------- |
| `DEEZER_MPD_ENABLED`        | `false`     | Enable MPD integration.                                                   |
| `DEEZER_MPD_HOST`           | `localhost` | MPD host.                                                                 |
| `DEEZER_MPD_PORT`           | `6600`      | MPD port.                                                                 |
| `DEEZER_MPD_MUSIC_DIR_ROOT` | —           | Required when MPD is enabled. All download directories must be inside it. |

#### External tools

| Variable               | Default    | Description                                |
| ---------------------- | ---------- | ------------------------------------------ |
| `DEEZER_YTDLP_PATH`    | `yt-dlp`   | yt-dlp executable name or absolute path.   |
| `DEEZER_FFMPEG_PATH`   | `ffmpeg`   | ffmpeg executable name or absolute path.   |
| `DEEZER_METAFLAC_PATH` | `metaflac` | metaflac executable name or absolute path. |

#### Logging

| Variable               | Default | Description                                                               |
| ---------------------- | ------- | ------------------------------------------------------------------------- |
| `DEEZER_LOG_LEVEL`     | `info`  | `fatal`, `error`, `warn`, `info`, `debug` or `trace`.                     |
| `DEEZER_LOG_FILE`      | empty   | If set, logs are also written to this file and shown in the Logs dialog.  |
| `DEEZER_DEBUG_COMMAND` | empty   | Shell command whose output the Logs dialog shows instead of the log file. |

</details>

## 🛠️ Development

```bash
npm run dev:server   # backend with reload on change (port 5000)
npm run dev:web      # Vite with hot reload (http://localhost:5173)
npm test             # Vitest suites
npm run typecheck    # TypeScript checks
npm run lint         # ESLint (run a build first; it reads the shared types)
npm run format       # Prettier
```

Tests use mocked Deezer responses and need no ARL.

### Project structure

```
song-catcher/
├── shared/    # API types shared by server, web and desktop
├── server/    # Fastify backend
├── web/       # React + Vite frontend
├── desktop/   # Electron app
└── scripts/   # helper scripts (Linux desktop entry, …)
```

### Built with

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Fastify](https://img.shields.io/badge/Fastify-000000?style=flat-square&logo=fastify&logoColor=white)](https://fastify.dev)
[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Electron](https://img.shields.io/badge/Electron-47848F?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org)
[![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev)

## 🤝 Contributing

Issues and pull requests are welcome. Before opening a PR, make sure the same checks CI runs pass locally:

```bash
npm run build && npm run typecheck && npm test && npm run lint && npm run format:check
```

## ⚖️ Disclaimer

Song Catcher is intended for personal use with content you have the right to download. Respect the terms of service
of Deezer and YouTube and the copyright laws of your country. The authors are not responsible for how the software is
used.

## 📄 License

Released under the [MIT License](LICENSE). Originally based on
[kmille/deezer-downloader](https://github.com/kmille/deezer-downloader).

<div align="center">
<br>
<sub>If Song Catcher is useful to you, consider giving it a ⭐</sub>
</div>
