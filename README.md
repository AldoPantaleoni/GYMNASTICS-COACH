# Gymnastics Coach beta

A static browser beta for men's artistic gymnastics coaching. It runs on macOS, Windows and iPad in a current browser. There is no sign-in and no application server. Athlete data stays in that browser's local storage; it is not uploaded or synchronized. The Pages host serves only the application files. Use **Export backup** before changing device, browser or clearing site data.

## Build and check locally

Requirements: Node.js 20 or newer. The web build uses only Node's built-in file tools and does not install packages.

```sh
cd app
npm run build:web
python3 -m http.server 4173 --directory dist
```

Open <http://localhost:4173/>. The local HTTP address allows the service worker to cache the app for offline checks. To check offline, load the app once, then disconnect the network or use the browser's offline mode and reload. Data stored in the browser is separate for each browser profile and device.

For the existing Electron desktop development build, use `cd app`, `npm install`, and `npm start`. The web beta uses the same athlete and exercise model, while browser storage saves on each change.

## Publish the public beta on GitHub Pages

1. Create a new, empty GitHub repository. Do not upload `.gymproj` athlete files, exported backups, credentials or other private data.
2. From this project folder, initialize Git if needed and make the first commit:

   ```sh
   git init -b main
   git add .
   git commit -m "Prepare public web beta"
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```

   If Git is already initialized, keep its existing history and remote; add and push the changes to `main` instead.
3. In the repository on GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Open **Actions** and wait for **Build and deploy beta** to finish successfully. Every later push to `main` builds and publishes the site automatically.
5. The usual project-site address is `https://USERNAME.github.io/REPOSITORY/`. For a repository named `USERNAME.github.io`, the address is `https://USERNAME.github.io/`.

The build is static and needs no environment variables, secrets, database, API keys or backend. The workflow publishes only `app/dist`, generated from the web app source and its local PWA assets.

## Data and backups

The existing `gymnastics-project` local-storage key is retained so browser data already stored under the same site origin can be read. Existing `.gymproj` files and version 1 JSON project backups can be imported. Import validates the file and asks before replacing the current project. Exports are readable JSON files in the existing `artistic-gymnastics-project` format.

The local data is tied to the exact browser and site origin. GitHub Pages cannot see data from the old `file://` desktop app, so export a `.gymproj` from the desktop app and import that file into the beta. Browsers can remove local storage, and data does not move between devices. The service worker caches only the static app shell, never athlete data.

## Browser and offline notes

Use a current Safari on iPad, Chrome or Edge on macOS/Windows. On iPad, Safari can add the site to the Home Screen from its Share menu. The service worker and install support require HTTPS (provided by GitHub Pages) or localhost. After the first successful load and cache install, the app shell opens offline. Browser storage still has per-browser limits and may be cleared by the user or operating system; export backups regularly.

No analytics, remote fonts, third-party scripts or data endpoints are used by the app.
