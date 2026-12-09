# Ionic Demo App

Ionic + Angular + Capacitor demo with a side menu and three pages:

| Page | Route | What it shows |
| --- | --- | --- |
| Home | `/home` | Entry page with navigation buttons |
| Calculs | `/calculs` | Calculator (+, -, *, /) with division-by-zero guard |
| UI | `/ui` | Showcase of common Ionic components |

## Requirements

| Tool | Version | Needed for |
| --- | --- | --- |
| Node.js | 22.22.3+ (or 24.15+ / 26+) | Everything |
| npm | Bundled with Node | Everything |
| Git | Any recent | Cloning |
| Android Studio | Latest, with Android SDK | Android build only |

Check your Node version with `node -v`.

## Run in the browser

```bash
git clone https://github.com/Abdelmoniem-Ouadoudi/Isga-ionic-demo-26.git
cd Isga-ionic-demo-26
npm install
npm start
```

Open http://localhost:4200. (With the Ionic CLI installed, `ionic serve` works too and uses port 8100.)

## Run on Android

1. Build the web app:
   ```bash
   npx ng build
   ```
2. Copy it into the Android project:
   ```bash
   npx cap sync android
   ```
3. Open Android Studio:
   ```bash
   npx cap open android
   ```
4. Wait for the Gradle sync, choose an emulator or a USB-connected phone (USB debugging on), then press **Run**.

After any code change, repeat steps 1 and 2, then press Run again.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm start` | Dev server |
| `npm run build` | Production build into `www/` |
| `npm test` | Unit + end-to-end tests |
| `npm run lint` | Lint |

## Project structure

```
src/app/
  app.component.*   App shell and side menu
  app.routes.ts     Routes
  header/           Shared header component
  home/             Home page
  calculs/          Calculator page
  ui/               Ionic components showcase
android/            Capacitor Android project
```
