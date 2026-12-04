<div align="center">

<img src="public/icons/icon-192.png" width="96" height="96" alt="Ahorra logo" />

# Ahorra Client

**The installable web app for Ahorra, a personal finance app. Write or say what you spent in your own words, confirm each entry, and read a short report of every day against your income.**

[![React](https://img.shields.io/badge/React-19-3498db)](#technology-stack)
[![Vite](https://img.shields.io/badge/Vite-8-3498db)](#technology-stack)
[![TanStack Query](https://img.shields.io/badge/TanStack%20Query-5-3498db)](#technology-stack)
[![PWA](https://img.shields.io/badge/PWA-installable-3498db)](#progressive-web-app)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-2c3e50)](#technology-stack)

</div>

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [The Problem](#the-problem)
3. [The Solution](#the-solution)
4. [Features](#features)
5. [Technology Stack](#technology-stack)
6. [System Architecture](#system-architecture)
7. [Client Architecture](#client-architecture)
8. [Folder Structure](#folder-structure)
9. [Capture and Confirm Flow](#capture-and-confirm-flow)
10. [Security](#security)
11. [Progressive Web App](#progressive-web-app)
12. [Routes](#routes)
13. [Scripts](#scripts)
14. [Configuration](#configuration)
15. [Running Locally](#running-locally)
16. [Testing](#testing)
17. [Deployment](#deployment)
18. [Author](#author)

---

## Project Overview

Ahorra Client is a React progressive web app. A person types or records a note such as "bought eggs 300 and bread 1500", sees it come back as a card with the items and the total, and confirms it. Once a day is settled, the app shows that day's report, the spending plan and what it has learned about the person's habits.

This repository is the client. It holds no money logic of its own: every figure on screen comes from [ahorra-server](https://github.com/EzeDev98/ahorra-server), which parses the notes, keeps the ledger and writes the reports. The app needs a connection to work and stores no server data on the device.

## The Problem

- **Logging an expense takes too many taps.** Forms, pickers and categories are why people stop tracking.
- **An automatic guess can be wrong.** If the app saves whatever it understood, the books fill up with mistakes.
- **A browser tab is easy to lose.** A money app has to be on the home screen and open at once.
- **Anyone holding the phone can read it.** Spending is private even from people the phone is handed to.
- **Old builds linger.** An installed web app can keep running a stale version for days.

## The Solution

- **One input line.** Type or speak; several purchases can go in one note.
- **Confirm before it counts.** Each parsed entry is a card to confirm, edit, set aside for later or discard, with Undo.
- **Installed, not bookmarked.** The app runs only as an installed PWA and walks the person through installing it.
- **App lock.** An optional 6-digit PIN locks the app when it leaves the foreground or sits idle.
- **Updates that arrive.** The app checks for a newer build every 3 minutes and prompts until the person updates.

## Features

- Onboarding and a guided install for Android, iOS and desktop browsers
- Registration in two steps, phone verification by SMS code, sign-in and password reset
- Access tokens refreshed one minute before they expire, with recovery on a 401 as the fallback
- Home with a single input line, a greeting and the stack of entries waiting for confirmation
- Voice entry: up to 60 seconds recorded with MediaRecorder, transcribed by the server and shown for review
- Editing an entry before confirming: direction, vendor, date, category and items
- Later and swipe to park an entry in the bell; parked entries return when the app is opened again
- The day gate: unconfirmed entries from a past day, or today's after the gate time, must be cleared first
- A side panel with today's running total and navigation
- Reports for the last 30 days, each with its verdict, summary and category lines
- Insights: the 50/30/20 spending plan and spend against the income baseline by category
- Behavior: baselines, detected habits and the weekly trend
- First-run setup for income and fixed obligations, both editable later from Settings
- App lock with Set PIN, Change PIN and turn off, and an Unlock screen
- A daily reminder by web push, switched on from Settings
- Light, dark or system theme, kept on the device and on the server
- A connection screen while offline, and a not-supported screen for browsers that cannot run the app

## Technology Stack

| Area | Technology |
|---|---|
| Language | JavaScript (ES modules, JSX) |
| UI | React 19 |
| Build | Vite 8 |
| Routing | React Router 8 |
| Server state | TanStack Query 5, in memory only |
| Design system | Own components on PatternFly 6, lucide-react icons |
| Styling | Plain CSS with design tokens and `light-dark()` |
| Animation | Web Animations API, no library |
| Offline shell | Hand-written service worker, stamped at build time |
| Browser APIs | Push API, MediaRecorder, Web Crypto |
| Linting | ESLint 9, Stylelint 17 |
| Image tooling | sharp, for icons and launch images |
| Runtime | Node 22 for the tooling |

## System Architecture

```mermaid
flowchart LR
    Person["Person"]
    Client["ahorra-client<br/>installed PWA"]
    SW["Service worker"]
    Server["ahorra-server"]
    Auth["internal-auth-server"]
    Push["Browser push service"]

    Person --> Client
    Client <-->|"REST with JWT"| Server
    Server -->|"sign in, OTP"| Auth
    Server -->|"daily reminder"| Push
    Push --> SW
    SW -->|"notification"| Person
    SW -->|"app shell and offline page"| Client
```

## Client Architecture

Code is split into four layers. A layer imports only from the layers below it.

```mermaid
flowchart TB
    subgraph app["app"]
        startup["startup<br/>StartupGate, decideRoute"]
        router["router<br/>routes, guards, AnimatedRoutes"]
        update["update<br/>UpdatePrompt"]
    end
    subgraph features["features"]
        home["home"]
        auth["auth"]
        lock["lock"]
        setup["setup"]
        reports["reports, insights, behavior"]
        settings["settings, notifications"]
        install["onboarding, install, device"]
    end
    subgraph shared["shared"]
        ui["components/ui"]
        layout["components/layout, feedback"]
        hooks["hooks, utils"]
    end
    subgraph core["core"]
        http["http<br/>httpClient"]
        data["data<br/>queryClient, queryKeys"]
        pwa["pwa"]
        motion["motion"]
        config["config<br/>env"]
    end

    app --> features
    features --> shared
    features --> core
    shared --> core
    http -->|"fetch"| Server["ahorra-server"]
```

Three rules keep it tidy:

- `core/http/httpClient.js` is the only file that talks to the network, and `core/config/env.js` is the only file that reads environment values.
- `app/router/routes.js` holds every path. Screens receive their destinations as props.
- PatternFly is imported only inside `shared/components/ui/`; ESLint rejects it anywhere else.

## Folder Structure

```text
ahorra-client/
├── public/
│   ├── sw.js                   # Service worker
│   ├── offline.html            # Page shown when a navigation fails offline
│   ├── manifest.json           # Web app manifest
│   ├── icons/                  # App icons
│   ├── splash/                 # iOS launch images
│   └── fonts/                  # Self-hosted Red Hat Text
├── scripts/                    # Icon and launch image generators
├── vite-plugins/               # Build step that stamps the service worker
├── assets/                     # Source images for the generators
├── src/
│   ├── main.jsx                # Entry point
│   ├── app/                    # App shell
│   │   ├── router/             # Paths, route table, guards, screen transitions
│   │   ├── startup/            # Loading screen and the launch routing decision
│   │   ├── update/             # New build prompt
│   │   └── dev/                # Component gallery, development only
│   ├── core/                   # No screens, no features
│   │   ├── config/             # Environment values
│   │   ├── data/               # Query cache and query keys
│   │   ├── http/               # HTTP client
│   │   ├── motion/             # Animation helpers
│   │   └── pwa/                # Install detection, updates, service worker registration
│   ├── features/
│   │   ├── auth/               # Welcome, register, verify phone, login, password reset, session
│   │   ├── behavior/           # Baselines, habits and trend
│   │   ├── device/             # Browser support check
│   │   ├── home/               # Input line, pending cards, side panel, day gate
│   │   ├── insights/           # Spending plan and variance
│   │   ├── install/            # Install screen and hand-off
│   │   ├── lock/               # App-lock PIN, auto lock, unlock
│   │   ├── notifications/      # Daily reminder and push subscription
│   │   ├── onboarding/         # First screen in a browser tab
│   │   ├── reports/            # Report list and detail
│   │   ├── settings/           # Income, obligations, account, security, appearance, about
│   │   └── setup/              # First-run income and fixed obligations
│   ├── shared/
│   │   ├── components/         # ui, layout, feedback and branding components
│   │   ├── hooks/              # Countdown, network, overlay and presence hooks
│   │   └── utils/              # Class names, money and time helpers
│   └── styles/                 # Tokens, reset, base, fonts and the PatternFly bridge
├── index.html                  # Static loading screen and theme bootstrap
├── render.yaml                 # Render static site blueprint
└── vite.config.js
```

## Capture and Confirm Flow

```mermaid
sequenceDiagram
    participant P as Person
    participant C as ahorra-client
    participant S as ahorra-server

    P->>C: Types or records a note
    opt Voice
        C->>S: POST /entries/transcribe
        S-->>C: The words that were heard
    end
    C->>S: POST /entries/capture
    S-->>C: Pending entries
    C->>P: One card per entry
    alt Confirm
        P->>C: Confirm, with or without edits
        C->>S: POST /entries/pending/{id}/confirm
        S-->>C: Confirmed entry
    else Later
        P->>C: Later or swipe
        C->>C: Park the card in the bell
    else Discard
        P->>C: Discard
        C->>S: POST /entries/pending/{id}/discard
        C->>P: Toast with Undo for 6 seconds
    end
    C->>S: GET /day/status
    S-->>C: Gate state and entries still waiting
```

A `423` from the server means the day gate is on. The client treats it as state, refreshes the day status and shows what has to be confirmed; it is never shown as an error.

## Security

- **Tokens.** The access and refresh tokens are kept in `localStorage` by one file, `tokenStore.js`. The access token is sent as a `Bearer` header on every authenticated request.
- **Refresh.** A new access token is requested 60 seconds before the current one expires. If a request still gets a `401`, the client refreshes once and retries; a second `401` ends the session.
- **Revoked sessions.** A `401` with the code `SESSION_REVOKED` signs the person out on any screen, clears every cached answer and lands on Login with the reason.
- **App-lock PIN.** The PIN is exactly 6 digits and is checked by the server. The device keeps only a salted PBKDF2-SHA-256 hash (310,000 iterations, one record per user) made with Web Crypto, never the PIN itself.
- **Auto lock.** With a PIN set, the app locks the moment it leaves the foreground and after 5 minutes without a tap, key press or scroll.
- **Nothing cached.** Server data lives in memory only and is dropped when the session ends. The service worker caches the app shell, never an API response.
- **Short-lived flow state.** The phone number being verified and the password reset state are kept in `sessionStorage`, so they end with the tab.
- **Guarded routes.** Every route declares what it needs: the installed app, a session, an unlocked app and finished setup. The guards run in that order.

## Progressive Web App

- **Install first.** The app runs only when installed; a development flag can skip this. A browser tab sees Onboarding and the Install screen, which uses the browser's install prompt where there is one and shows manual steps where there is not.
- **Service worker.** `public/sw.js` precaches the built app shell, serves `offline.html` when a navigation fails, and shows the daily reminder when a push arrives. It is registered in production builds only.
- **Build stamping.** After each build, a Vite plugin writes the build id and the precache list into `dist/sw.js`, writes `dist/version.json`, and copies the stylesheet links into `dist/offline.html`.
- **Updates.** The running build compares its id with `/version.json` every 3 minutes and when the app returns to the foreground, then asks the person to update.
- **Supported browsers.** The app needs CSS `light-dark()`. Desktop Firefox is not supported, because it cannot install a web app.

## Routes

| Path | Screen | Needs |
|---|---|---|
| `/` | Onboarding | Nothing |
| `/install` | Install | Nothing |
| `/welcome` | Welcome | Installed app |
| `/register` | Register | Installed app |
| `/verify-phone` | Verify phone | Installed app |
| `/login` | Login | Installed app |
| `/forgot-password` | Request reset | Installed app |
| `/forgot-password/verify` | Verify reset code | Installed app |
| `/forgot-password/new-password` | Create new password | Installed app |
| `/setup/income` | Income setup | Session, unlocked, setup not finished |
| `/setup/obligations` | Fixed obligations setup | Session, unlocked, setup not finished |
| `/setup/lock` | App lock offer | Session, unlocked, setup not finished |
| `/set-pin` | Set PIN | Session, unlocked |
| `/unlock` | Unlock | Session |
| `/home` | Home | Session, unlocked, setup finished |
| `/reports` | Reports | Session, unlocked, setup finished |
| `/reports/:date` | Report detail | Session, unlocked, setup finished |
| `/insights` | Insights | Session, unlocked, setup finished |
| `/behavior` | Behavior | Session, unlocked, setup finished |
| `/settings` | Settings | Session, unlocked, setup finished |
| `/settings/income` | Income | Session, unlocked, setup finished |
| `/settings/obligations` | Fixed obligations | Session, unlocked, setup finished |
| `/settings/account` | Account | Session, unlocked, setup finished |
| `/settings/security` | Security | Session, unlocked, setup finished |
| `/settings/security/change-pin` | Change PIN | Session, unlocked, setup finished |
| `/settings/security/lock-off` | Turn off app lock | Session, unlocked, setup finished |
| `/settings/appearance` | Appearance | Session, unlocked, setup finished |
| `/settings/about` | About | Session, unlocked, setup finished |
| `/settings/reminder` | Daily reminder | Session, unlocked, setup finished |
| `/gallery` | Component gallery | Development builds only |

Every route that needs a session also needs the installed app. An unknown path redirects to Onboarding.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server on port 2051 |
| `npm run build` | Builds the app into `dist/` and stamps the service worker |
| `npm run preview` | Serves the built app on port 2051 |
| `npm run lint` | Runs ESLint, then Stylelint |
| `npm run lint:js` | Runs ESLint |
| `npm run lint:css` | Runs Stylelint on `src/**/*.css` |
| `npm run icons` | Regenerates the app icons from `assets/icon-source.png` or `.svg` |
| `npm run splash` | Regenerates the iOS launch images and their tags in `index.html` |

## Configuration

Copy `.env.example` to `.env` and set the values. Vite reads them at build time.

| Variable | Required | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | Yes | Base URL of ahorra-server, including `/api/v1`. The app refuses to start without it |
| `VITE_VAPID_PUBLIC_KEY` | No | Public key for web push. Must match the server's `VAPID_PUBLIC_KEY` |
| `VITE_STAND_INS` | No | Comma-separated areas answered on the device instead of by the server: `push`, `obligations` |
| `VITE_SKIP_INSTALL_GUARD` | No | `true` lets a browser tab use the app without installing it. Development only |
| `VERSION_SOURCE_URL` | No | Build time only: the live site address, used to work out the next version number. On Render the site's own address is used |

## Running Locally

You need Node 22 and a running [ahorra-server](https://github.com/EzeDev98/ahorra-server).

```bash
git clone https://github.com/EzeDev98/ahorra-client.git
cd ahorra-client
npm ci
cp .env.example .env
```

Set `VITE_API_BASE_URL` in `.env` (the server's default is `http://localhost:2050/api/v1`), and set `VITE_SKIP_INSTALL_GUARD=true` to use the app in a browser tab. Then:

```bash
npm run dev
```

Open `http://localhost:2051`. The server already allows any `localhost` origin.

## Testing

There is no automated test suite. Code quality is checked with the linters:

```bash
npm run lint
```

## Deployment

The build is a static site, and `render.yaml` describes it as a Render static site.

- Build with `npm ci && npm run build` on Node 22 and publish `dist/`.
- Set `VITE_API_BASE_URL` and `VITE_VAPID_PUBLIC_KEY` in the host's environment before building.
- Rewrite every path to `/index.html`, because routing happens in the browser.
- Serve `/sw.js`, `/version.json`, `/index.html` and `/manifest.json` with `Cache-Control: no-cache`, so updates reach people promptly.
- Serve the site over HTTPS. The service worker, web push and Web Crypto need it.
- Add the site's origin to `APP_CORS_EXTRA_ORIGINS` on the server unless it is on `onrender.com`.

## Author

**Eze Moses John**
Built by Building with Eze.
