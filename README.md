# Click Solutions: AI-powered public portal

A clean, animated service portal with an **AI document guide** ("What documents do I need?").
Frontend: plain HTML/CSS/JS in `public/`. Backend: Node + Express in `server.js`, calling the Claude API.
The API key stays on the server and is never sent to the browser.

## Run it in VS Code

1. Install **Node.js 18.18+** (https://nodejs.org).
2. Open this folder in VS Code (`File > Open Folder`).
3. In the terminal (`Ctrl + ``):
   ```bash
   npm install
   cp .env.example .env      # Windows: copy .env.example .env
   ```
4. Open `.env` and paste your key from https://console.anthropic.com into `ANTHROPIC_API_KEY`.
5. Start it:
   ```bash
   npm run dev     # auto-restarts on save
   ```
6. Visit http://localhost:3000. (Or press F5 to use the included launch config.)

No key yet? The site still runs, and the **verified checklists** (PAN, Udyam, Passport, Birth and Income certificates) still work. Only the AI fallback is off.

## How the document guide answers

1. **Verified first.** `data/checklists.js` holds checklists you curate and control. They are instant, free and consistent.
2. **AI for everything else.** Unknown tasks go to Claude with a strict system prompt (no fees, no timelines, no guarantees, never asks for OTPs/IDs).
3. **Safe by design.** Input is length-limited and sanitised, the output is validated and trimmed, there is rate limiting (8 requests/min/IP), 24h caching, and security headers via Helmet.

## Project layout

```
server.js            Express server + /api/docs + /api/health
data/checklists.js   Verified checklists (edit these!)
public/index.html    Page markup
public/styles.css    Theme (light/dark, sticker style)
public/script.js     Interactions: palette, filters, sheets, AI guide
.env.example         Config template
```

## Customise

- Services, phone/WhatsApp number: top of `public/script.js` (`S` array, `NUM`) and the `tel:` links in `public/index.html`.
- Cheaper/faster AI: set `CLAUDE_MODEL=claude-haiku-5-5` in `.env`.
- Add a verified checklist: copy an entry in `data/checklists.js` and add keywords to `match`.

## Deploy

Any Node host works (Render, Railway, Fly.io, a VPS). Set the env vars from `.env.example`, build command `npm install`, start command `npm start`. Set `TRUST_PROXY=1` behind a proxy so rate limiting sees real client IPs.

## Before you launch (see your LAUNCH-CHECKLIST.md)

- Review every verified checklist against official sources. Requirements change and vary by state.
- Confirm your phone number, legal entity name, fees and partner approvals.
- Add a privacy policy and terms page. The enquiry text is sent to your WhatsApp, and the AI guide sends the typed task to Anthropic's API.
- Keep the "not a government website" notice and the "never share OTPs" warnings.
