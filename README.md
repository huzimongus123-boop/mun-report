# MUN Delegation Report Builder

A static, backend-free page that generates a sourced Model UN delegation report: stance, related events, strengths, weaknesses, POIs with defenses, a 1:30 draft speech, and a reference list.

## Files
- `index.html`: the form, report view, and export (copy, Print/PDF, Word .doc).
- `gen.js`: the report engine and curated UN/official source library.
- `live.js`: optional live news from the GDELT DOC 2.0 API (keyless, browser-side).
- `app.py`: a tiny Flask server for local preview (`python3 app.py`, then open port 8000). The page also works opened directly as a file.

## Notes
- GDELT allows one request every 5 seconds per client. The page queues and caches requests; if the service is busy, it shows a friendly message.
- Verify all figures and links against live documents before citing them in committee.
