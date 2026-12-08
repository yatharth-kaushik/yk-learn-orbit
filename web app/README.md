# YK JEE Learning Space

## Run locally

From the project root, install the Python dependencies and start the server:

```powershell
python -m pip install -r requirements.txt
python "web app/app_server.py"
```

Open <http://127.0.0.1:8000>.

## Add the Groq API key

The key belongs in the **project-root `.env` file**, beside `requirements.txt`, not in `web app/static/app.js` or any browser code:

```text
GROQ_API_KEY=your_real_groq_key
```

The root `.gitignore` excludes `.env`. Keep it local and restart the server after saving it. `.env.example` is a safe, blank template.

## What Groq does

The server sends question text, readable PDF text, or uploaded page images to Groq. Pasted text uses `openai/gpt-oss-120b`; image/PDF requests use the vision-capable `qwen/qwen3.8-27b`. Each request calls only one model. Optional `GROQ_TEXT_MODEL` and `GROQ_VISION_MODEL` environment variables can override these defaults; the legacy `GROQ_MODEL` variable overrides both. Groq only extracts the language, likely chapter/topic, explicitly given quantities and units, and the requested quantity. The server validates the extracted variable names against the selected chapter's existing Python solver and passes numeric values to that solver. Groq is instructed not to solve, derive, or choose formulas. If a value, chapter, requested quantity, or unit conversion is unclear, the app asks for clarification instead of sending guessed values to the solver.

Text PDFs are read with `pypdf`. Scanned PDFs are rendered with PyMuPDF and sent as page images (up to three pages). All image/PDF requests use Qwen with JSON output. Units & Measurements currently has no matching solver class in the project, so its extraction can be shown but a Python result is not available for that chapter yet.

## Deploy and keep the key private

Deploy this Python server, not a static-only copy of `web app/static`. On the hosting provider, set the build command to `python -m pip install -r requirements.txt` and the start command to `python "web app/app_server.py"`. Add `GROQ_API_KEY` in the provider's **Environment Variables / Secrets** settings; do not upload `.env`, put the key in a frontend file, or include it in a Git commit. The server reads the provider's environment variable, and listens on its `PORT` value.

If a real key has ever been committed or exposed in a screenshot/log, revoke it in Groq Console and create a new one.
