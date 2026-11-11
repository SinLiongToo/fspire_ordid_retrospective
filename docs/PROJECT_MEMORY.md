# Project memory (shared by Claude Code, Google Antigravity and other AI tools)

Durable facts, decisions and gotchas. Rules live in `AGENTS.md` (= `rule.md`).

## Gotchas
- 2026-11-11 — The compass script in `index.html` is wrapped in an IIFE `(function(){ ... })();`.
  Inline `onclick="fn()"` cannot see functions inside it (caused `openMindfulModal is not defined`).
  Bind with `addEventListener`, or expose on `window` like `window.MandalaStudio`.
- 2026-11-11 — `speechSynthesis.cancel()` fires the old utterance's `onerror`; the original auto-play
  treated that as "finished" and skipped an extra quote on Next/Prev/Jump. Fixed with run/speak tokens.
- 2026-11-11 — `mindful_quotes_data.js` contains 21 groups of exact-duplicate `quote_en`
  (e.g. mq-022 = mq-401, mq-043 = mq-393 = mq-781). Not yet replaced.

## Decisions
- 2026-11-11 — Made the site a PWA modelled on `project_claude_FINTECH` (network-first `sw.js`,
  manifest, icons, LINE → external browser). Auto-play holds a Screen Wake Lock so the phone screen
  does not lock and cut off speech; sleep timer releases it.
- 2026-11-11 — Removed the 700 KB inline copy of the quotes data from `mindful_quotes.html`
  (it was identical to `mindful_quotes_data.js`); the service worker caches the data file offline.
