# Apps Script + Gemini — AI Email Assistant for Gmail

This project is part of the **Apps Script + Gemini Mastery** series (Issue #5).

It adds an **AI Email Assistant** sidebar to Gmail using a Gmail Add-on built with
Google Apps Script and Gemini.

The assistant can:
- Summarize the current email
- Draft a professional reply
- Extract tasks, deadlines, and follow-ups

## Setup

1. Create a new Apps Script project.
2. Copy `appsscript.json` and everything in `src/` into the project.
3. In `src/Config.gs`, replace `GEMINI_API_KEY` with your own key.
4. Deploy as a Gmail Add-on and install it on your account.
