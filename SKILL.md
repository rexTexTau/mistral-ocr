---
name: mistral-ocr
description: Recognize text in images using Pixtral on Mistral AI.
---

# Mistral OCR Skill

Standalone Node.js client for Mistral AI Pixtral vision model. The canonical client is `scripts/ocr.mjs`. `scripts/ocr.sh` (POSIX) and `scripts/ocr.bat` / `scripts/ocr.cmd` (Windows) are thin wrapper entrypoints. No curl, Python, or external dependencies beyond Node.js 18+.

## Usage

```bash
# Basic OCR
MISTRAL_API_KEY=xxx ./scripts/ocr.sh photo.jpg

# Markdown output with language hint
MISTRAL_API_KEY=xxx ./scripts/ocr.sh --file photo.jpg --lang ru --format md

# Extract page metadata above the recognized text
MISTRAL_API_KEY=xxx ./scripts/ocr.sh --file photo.jpg --meta --format txt
```

```bat
set MISTRAL_API_KEY=xxx && scripts\ocr.bat --file photo.jpg --format md
```

- Outputs recognized text to stdout; diagnostics/errors go to stderr.
- Fails fast when the image file or `MISTRAL_API_KEY` is missing.

## CLI Options

- `--file`, `-f` — image file path.
- `--lang`, `--language`, `-l` — optional language hint; omit for auto-detection.
- `--model`, `-m` — Mistral vision model (default: `pixtral-12b-latest`).
- `--meta`, `-M` — extract page metadata (page numbers, running titles, library stamps, handwritten notes) as `key: value` lines surrounded by `---` before the main text.
- `--format`, `-F` — output format: `txt` (default) or `md`.
- `--help`, `-h` — show usage.

Positional invocation: `ocr.sh <file> [lang] [model] [options]`.

## Output Modes

- `txt` (default): plain extracted text, preserving paragraph structure and line breaks.
- `md`: markdown structure (headings, lists, tables, blockquotes, emphasis) while preserving reading order.
- `--meta`: prepends extracted page metadata as a plain `key: value` block surrounded by `---`.

## Dependencies

- Node.js 18+ (built-in `fetch`).
- Internet access.
- `MISTRAL_API_KEY` environment variable.

## Notes

- Pixtral accepts `image_url` as a plain `data:<mime>;base64,...` string (not a nested object).
- API endpoint: `https://api.mistral.ai/v1/chat/completions`.
- Parse `choices[0].message.content` from the JSON response.
- Models: `pixtral-12b-latest` (default), `pixtral-12b-2409`, `pixtral-large-2411` (may require a paid plan).
