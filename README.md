# Warmly Invites — Static Edition

A single-wedding invitation website for GitHub Pages. This edition intentionally excludes RSVP, admin login, Firebase, and all backend features.

## Included
- Responsive wedding invitation
- Deep green and antique gold theme
- English / Malayalam text toggle
- Countdown to 10 January 2027
- Nikkah time and venue details
- Google Maps search link
- Add to Calendar (.ics)
- Share / copy invitation
- Print / Save as PDF
- Optional background music button

## Wedding details shown
- Dr. Sumayya Salim & Muhsin S. R.
- Sunday, 10 January 2027
- Nikkah times printed on the card: 11:30 AM & 12:00 NOON (please confirm exact interpretation before publishing)
- Gago Convention Centre, Kadakkal, Kerala

Please verify names, venue spelling, and timings before publishing.

## Publish with GitHub Pages
1. Open your `Sumayya` repository.
2. Upload the contents of this ZIP to the repository root (upload the files, not the ZIP).
3. Commit the files to the `main` branch.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, choose **GitHub Actions** if using the included workflow, or choose **Deploy from a branch → main → /(root)**.
6. Save and wait for the deployment. Your site URL appears in Settings → Pages.

The included `.github/workflows/pages.yml` automatically deploys the root folder to GitHub Pages whenever you push to `main`.

## Optional music
Add an MP3 you have permission to use at `assets/wedding-music.mp3`. Browsers require a user tap before music can start.

## Customise
- Edit `index.html` for names, date, time, venue and text.
- Edit `styles.css` for visual design.
- Edit `script.js` for countdown, share and calendar behavior.

This is a static site. It does not collect guest replies and has no admin dashboard/login.
