# BriefReady

Turn a vague client request into a clear brief. Paste a request and get:

- Confirmed requirements (quoted from the client), unclear wording, and missing decisions
- Original text with highlights
- An editable draft brief, deliverables checklist and prioritised client questions
- Meaning-aware analysis: negation (Excluded), hedged figures (Unclear), references like "like Nike's website" (Design), vague counts, larger vague-phrase list
- Re-review: paste the client's answers and see what was resolved and what is still open; the brief is rebuilt from request + answers
- Project-type templates (website, app, design, writing) with their own checks and questions
- Export: Copy, Download as .txt, .md and .pdf. Your work is saved in the browser and survives a refresh
- Save and load a backup (.json); more date, budget and count formats; hedges checked on every number
- Responsive design with light/dark theme

**Rule:** the brief is built only from confirmed, quoted phrases. Anything else says "To be confirmed".

## Tech
HTML, CSS and vanilla JavaScript in one file (`index.html`). Rule-based analysis (regular expressions + vocabularies). Runs fully in the browser; nothing is sent anywhere.

## Run locally
Open `index.html` in a browser.

## Deploy on GitHub Pages
Repo → Settings → Pages → Source: `main` branch, `/ (root)` → Save. Open the link in an incognito window to check it loads without sign-in.

## Author
Palak Sharma – Team Palak, TryHackingMe Hackathon

## Tests
`node tests/run-tests.js` runs 48 sample requests (tests/cases.js) against the analysis engine in index.html and checks Confirmed, Unclear, Missing and Excluded labels (negation, hedges, references, vague counts).
