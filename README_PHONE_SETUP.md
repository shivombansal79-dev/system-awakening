# SYSTEM: AWAKENING — Android-phone-friendly PWA

This version is a Progressive Web App (PWA). It is the easiest way to build and test from an Android phone without Android Studio. Once hosted on HTTPS, Chrome can install it like an app.

## Fast preview (no account)
1. Extract this ZIP using your phone's Files app.
2. Open `index.html` in a code editor such as Acode to inspect/edit it.
3. For a real installable app, host the folder over HTTPS using GitHub Pages or another static host. A `file://` preview does not support service workers/installability.
4. Open the hosted HTTPS address in Chrome → menu (⋮) → **Install app** or **Add to Home screen**.
5. Tap **Enter demo mode** to test quests and XP.

## Publish from your phone with GitHub Pages
1. Create/sign in to a GitHub account in Chrome.
2. Create a new public repository named `system-awakening`.
3. Upload the files from this ZIP to the repository root (GitHub mobile website may show **Add file → Upload files**; select the extracted files).
4. In the repository, open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Open the Pages URL in Chrome and install the app.

## Enable real accounts and cloud progress
1. Open https://console.firebase.google.com/ and create a Firebase project.
2. Add a **Web app** to the project. Firebase will show a config object.
3. Open `app.js` in your phone code editor and replace the four `PASTE_...` values in `firebaseConfig` with the values from Firebase. Keep the quotes and commas.
4. In Firebase Console → Authentication → Sign-in method, enable **Email/Password**.
5. Create a Firestore database.
6. In Firestore → Rules, paste the contents of `firestore.rules` and Publish.
7. Upload the updated `app.js` to GitHub, replacing the old one. Reload the app.

Firebase web config is designed to be included in client apps; security comes from Authentication and Firestore rules. Never put service-account private keys or passwords in this project.

## Included
- Mobile-first dark blue/purple RPG-style UI
- Email/password registration and login (after Firebase setup)
- Demo mode
- Three safe daily quest examples
- XP and level progression
- Cloud-saved XP and completed quest IDs for signed-in users
- Basic PWA manifest and service worker

## Current limitations / next upgrades
- Quest completions are currently lifetime totals; add daily reset/history in a later stage.
- Demo mode stores progress only in the current page session.
- Add profile editing, account deletion, privacy policy, input validation, accessibility testing and robust offline sync before public launch.
- This is a starter, not a production-ready fitness or medical app. Keep activity age-appropriate and comfortable; rest is part of progress.
