# BriefReady

Turn a vague client request into a clear brief. Paste a request and get:

- **Confirmed requirements** (quoted from the client), **unclear wording**, and **missing decisions**
- The **original text with highlights** (green = confirmed, amber = unclear)
- An **editable draft brief**, a **deliverables checklist** and **prioritised client questions** (High / Medium / Low)
- Copy buttons, **Copy everything**, **Download as .txt**, light/dark theme, mobile friendly

**Rule:** the brief is built only from confirmed, quoted phrases. Anything else says "To be confirmed".

## Tech

HTML, CSS and vanilla JavaScript in one file (`index.html`). Rule-based analysis (regular expressions + vocabularies). Runs fully in the browser; nothing is sent anywhere.

## Run locally

Open `index.html` in a browser.

## Deploy on GitHub Pages

1. Push `index.html` and `README.md` to the repo root.
2. Repo → **Settings → Pages → Source:** `main` branch, `/ (root)` → **Save**.
3. Open the link in an incognito window to check it loads without sign-in.

## Customize

The analysis lives at the top of the script in `index.html`:

- `VAGUE`: vague words, the clarifying question for each, and its priority
- `CATS`: the areas a brief should cover (goal, scope, budget, timeline, audience, platform, content, approvals, hosting) and their patterns

## Author

Palak Sharma – Team Palak, TryHackingMe Hackathon
[github.com/Palaksharma-gif](https://github.com/Palaksharma-gif)
