# SYSTEM: AWAKENING — upgraded phone-friendly app

This is an installable web app (PWA) designed to be edited and used from an Android phone. It is not a native APK.

## What's new
- RPG-style hunter dashboard, XP, ranks, and achievements.
- Choose 2–5 planned workout days each week and select the exact weekdays.
- Weekly plan automatically labels the other days as recovery days.
- Daily session cards with gentle, beginner-friendly movement examples.
- Session completion, XP, daily side quests, milestone badges, and activity history.
- Local demo persistence on the same device.
- Optional Firebase email/password login and Firestore cloud sync.
- Mobile-first navigation and installable PWA layout.

## Publish/update with GitHub Pages
1. Extract this ZIP on your phone.
2. Open your `system-awakening` GitHub repository in Chrome.
3. Replace the existing `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, and `sw.js` with these versions. Keep `firestore.rules` too.
4. Commit the changes. GitHub Pages will update the website after a short wait.
5. Open the site in Chrome and refresh. If an older version remains, close the installed app/tab and reopen it after a moment.
6. In Chrome's menu, choose **Install app** or **Add to Home screen**.

## Firebase cloud sync (optional)
The app works in demo mode without Firebase. To enable accounts:
1. In Firebase Console, create a project and register a Web app.
2. Enable Authentication → Email/Password.
3. Create a Firestore database.
4. In `app.js`, replace the four `PASTE_...` values in `firebaseConfig` with the web app config from Firebase.
5. Publish the Firestore rules from `firestore.rules`.
6. Commit the updated `app.js` to GitHub.

Never put Firebase service-account private keys or passwords in the repository. The Firebase web config is intended for client apps; protect data with Authentication and the supplied per-user Firestore rules. If you are under 18, ask a parent/guardian to help with online account setup.

## Firestore rules
The rules in `firestore.rules` let a signed-in user access only their own `/players/{userId}` document.

## Important fitness note
The exercise examples are general, gentle movement ideas, not medical advice or a personal training prescription. Choose movements that feel comfortable, take breaks, and stop if something hurts. Ask a trusted adult or qualified coach for help if you are unsure about an exercise. The app is designed around consistency and recovery, not exercising every day.

## Current limitations
- Demo data is stored in the browser on this device; clearing site data can erase it.
- Cloud sync requires Firebase setup.
- The app currently awards XP for one session per calendar day and daily side quests.
- No AI-generated training, wearable integration, nutrition tracking, or native Android APK is included.
