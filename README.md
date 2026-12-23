# PSC Prep — Kerala PSC Exam Practice

A Malayalam-first practice site for Kerala PSC aspirants. It has 16,108 questions: 37 age problems from a previous year paper (Lakshya Kerala), 291 questions from three LDC 2017 papers (79/2017, Idukki / Alappuzha / Kasaragod; 50/2017, SR for SC/ST and differently abled - Various / LDC / Village Assistant - Land Revenue; 69/2017, Thiruvananthapuram), plus practice sets for Kerala GK (7 sets), the Indian Constitution (7 sets), Indian Geography (7 sets), Reasoning (263 sets), Current Affairs (1 set), Science (7 sets), Indian GK (7 sets), Computer Awareness (14 sets) and Maths (1002 sets). Every question has Malayalam and English text, options, an answer and a step-by-step explanation.

Live site: https://psc-prep-39np2g.freebuff.site

## What is in this repository

- `site/` — the working website (plain HTML, CSS and JavaScript; no build step).
  - `index.html`, `styles.css`, `app.js`
  - `sw.js` — service worker for offline use and automatic content updates
  - `manifest.webmanifest`, `icons/` — app icons (192, 512, maskable, Apple touch icon)
  - `data/questions.json` — the question bank (16,108 questions in 11 topics)
  - `data/papers.json` — previous question paper library: 282 paper links (2011–2026) from PSC Thriller, 184 with a direct PDF link. The site opens them in a new tab; it does not host the files.
  - `data/version.json` — content version stamp; change it when the bank changes so open apps refresh their data
  - `worker.js` — small fetch handler used for static hosting
- `files/age-questions-part2.csv` — the 37 age questions in the 25-column CSV import format
- `files/psc-platform-database-and-question-format.md` — database design and CSV format guide for the full Laravel + Livewire build
- `files/psc-exam-platform-brief.md` — short brief for the Laravel + Livewire build
- `deploy-manifest.json`, `psc-site-id.txt` — hosting settings for the live site

## Features

- Practice tests with instant answer and explanation
- Mock tests with a timer and −0.25 negative marking
- Result page with score, percentage, time and full answer review
- Test history saved in the browser
- Profile page: name, tests taken, questions answered, accuracy, time practiced, best score, day streak, progress by subject and recent activity
- Installable web app (PWA): works offline after the first visit, and fetches new files and new questions automatically when the internet is back. The questions, scores and profile stay on the device.
- Malayalam / English switch
- Questions page with search and CSV import (checks each row before saving). It is locked for students with an owner code; the code is stored only as a hash in `site/app.js`.
- Eleven topics: Age Problems (Part II), LDC 2017 Previous Papers (79/2017, 97 questions; 50/2017, 95 questions; 69/2017, 99 questions), Kerala GK (Sets 1–7), Indian Constitution (Sets 1–7), Indian Geography (Sets 1–7), Reasoning (Sets 1–263), Current Affairs (Set 1), Science (Sets 1–7), Indian GK (Sets 1–7), Computer Awareness (Sets 1–14), Maths (Sets 1–1002)

## Run locally

```bash
cd site
python3 -m http.server 3000
```

Then open http://localhost:3000.

Open `site/index.html` through a local web server, not as a file, so `data/questions.json` loads.

## Notes

- This demo has no login or shared server. Test history, the profile, scores and imported questions stay in each student's browser, also when offline. The site uses a service worker cache; bump `VERSION` in `site/sw.js` (and `data/version.json`) on every release so open apps update.
- The Questions page is owner-only. Open it from the Questions link after unlocking with the owner code. The lock keeps students out in normal use, but it is not a real server login: the site files are still public in this repository.
- Questions 13 to 37 of the age paper were restated from a scanned paper to match the printed answer key. Compare them with the original paper before using them as exam material.
- The LDC 2017 paper questions (79/2017, 50/2017 and 69/2017) are typed from the scanned question papers on PSC Thriller and follow their final answer keys (booklet code A). Questions 41, 82 and 83 of 79/2017, questions 4, 5, 9, 77 and 93 of 50/2017 and question 22 of 69/2017 were deleted by the Commission and are left out. The English text and explanations are added by this site.
- The Kerala GK, Indian Constitution, Indian Geography, Reasoning, Science, Indian GK, Computer Awareness and Maths sets are practice questions on commonly asked topics, written for this site. Sets 953–1002 of Maths and sets 230–263 of Reasoning were added in December 2026. The Current Affairs set uses news of 2026, checked in December 2026 against news reports and official sources. Check these sets with standard sources before using them as exam material.
- The full Laravel 11 + Livewire 3 + MySQL version should be built in Code mode using the brief and database guide in `files/`.

## Tests done on the live site

- Home page, practice test, instant feedback, submit, result and review
- English language switch
- Mock test timer
- CSV import: duplicate check and importing a new row
