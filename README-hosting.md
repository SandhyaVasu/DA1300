# DA1300 holiday practice: how to add it to the website

All files are static HTML/CSS/JS, so they work on GitHub Pages or any web host.

1. Copy everything in this folder into the same folder as the site's existing `index.html`
   (practice.html, quiz.html, problems.html, euler.html, practice.css, theme.js, tracker.js,
   quizzes.js, problems.js, euler.js, linuxwords.txt), and replace index.html with this one.
   The new index.html is your current index plus the "Holiday Practice" card and the light/dark switch.
2. To record who is practising, follow ../instructor/SETUP-tracking.md and paste your
   Google Apps Script URL into tracker.js. Without it everything works, and nothing is recorded.
3. Commit and push. Pages: practice.html, quiz.html#bash | #git | #pybasic | #pyadv, problems.html, euler.html.

Light/dark mode: any page that includes `<script src="theme.js"></script>` in its <head> gets the
toggle button (light by default; the choice is remembered). The existing visualization pages
don't include it yet, so they stay dark.

Editing content: quizzes.js (question types: mcq, match, fill, order), problems.js, euler.js
(an Euler answer is stored as a hash: h = FNV-1a of the answer string).
