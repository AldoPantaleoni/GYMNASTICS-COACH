# Gymnastics Coach

Gymnastics Coach is a standalone men's artistic gymnastics app. The interface and scoring/catalogue logic are in `index.html`; the desktop wrapper uses Electron. The web beta is a static PWA that works in Safari on iPad and current desktop browsers.

## Web beta

```sh
npm run build:web
python3 -m http.server 4173 --directory dist
```

Open <http://localhost:4173/>. `build:web` uses only Node's built-in modules. The generated `dist/` folder contains the files published by the GitHub Pages workflow.

Browser projects save automatically in the existing `gymnastics-project` local-storage key. Data remains in that browser and does not sync. **Import backup** accepts current `.gymproj` project files and version 1 JSON project backups; it validates before asking to replace the current project. **Export backup** downloads a readable JSON project file. The service worker caches only the static app shell for offline use.

See the repository [README](../README.md) for the GitHub Pages publishing steps.

## Electron desktop build

```sh
npm install
npm start
```

The desktop app continues to open and save `.gymproj` project files through the system file dialogs.
