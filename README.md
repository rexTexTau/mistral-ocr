![Mistral OCR Skill Logo](/logo/mistral-ocr_192.png)

# Mistral OCR Skill

> An independent AI agent skill for extracting text and document structure from images using Mistral's Pixtral vision API.

## Requirements

- Node.js 18+ (built-in `fetch`)
- `MISTRAL_API_KEY` environment variable
- Internet access

## Installation

This skill is designed to be agent-agnostic. It works with any AI coding assistant that supports local skill directories (OpenCode, Cursor, Claude Code, Cline, GitHub Copilot, etc.).

### Option 1: Universal Local Install (Recommended)

```bash
git clone https://github.com/rexTexTau/mistral-ocr.git ~/.agents/skills/mistral-ocr
```

Adjust `~/.agents/skills/` to match your agent's expected directory if different (for example `~/.cursor/skills/` or `~/.config/opencode/skills/`).

### Option 2: Agent-Native Commands (examples)

If your agent supports direct GitHub repository installation, use its native command (verify for your agent/version):

- **OpenCode**: `opencode skill add rexTexTau/mistral-ocr`
- **Claude Code**: `/plugin add rexTexTau/mistral-ocr`
- **Cursor / Cline**: copy or symlink this repo into `.cursor/skills/mistral-ocr` or `.cline/skills/mistral-ocr`

### Option 3: Use via [agensi](https://www.agensi.io/r/REXTEXTAU) platform

<a href="https://www.agensi.io/skills/mistral-ocr" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:9999px;background:#1f6feb;color:#fff;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px;text-decoration:none;line-height:1;border:1px solid #1a5fcc"><span style="font-weight:600">Mistral OCR</span><span style="opacity:.85">on Agensi</span></a>

## Usage

The script outputs recognized text to stdout. Diagnostics/errors go to stderr.

### POSIX (bash)

```bash
# Basic OCR
MISTRAL_API_KEY=xxx ./scripts/ocr.sh photo.jpg

# With language hint and markdown formatting
MISTRAL_API_KEY=xxx ./scripts/ocr.sh --file photo.jpg --lang ru --format md

# Extract page metadata (page number/stamps/notes) above the text
MISTRAL_API_KEY=xxx ./scripts/ocr.sh --file photo.jpg --meta --format md
```

### Windows (cmd / PowerShell)

```bat
set MISTRAL_API_KEY=xxx && scripts\ocr.bat --file photo.jpg --format md
```

```powershell
$env:MISTRAL_API_KEY="xxx"; node .\scripts\ocr.mjs --file photo.jpg --meta --format txt
```

## CLI Options

- `--file`, `-f` — image file path
- `--lang`, `--language`, `-l` — optional language hint; omit for auto-detection
- `--model`, `-m` — Mistral vision model (default: `pixtral-12b-latest`)
- `--meta`, `-M` — extract page metadata (page numbers, running titles, library stamps, handwritten notes) as `key: value` lines inside `---` separators before the main text
- `--format`, `-F` — output format: `txt` (default) or `md`
- `--help`, `-h` — show usage

Positional invocation: `ocr.sh <file> [lang] [model] [options]`.

## Output Modes

- `txt` (default): plain extracted text, preserving paragraph structure and line breaks.
- `md`: markdown structure (headings, lists, tables, blockquotes, emphasis) while preserving reading order.
- `--meta`: prepends extracted page metadata as a plain `key: value` block surrounded by `---`.

## Repository Structure

- `SKILL.md` / `AGENTS.md` — agent-facing skill contract and operating rules.
- `recipes/` — recipe template for agent runtimes that support skill recipes.
- `scripts/ocr.mjs` — canonical Node.js client.
- `scripts/ocr.sh` — POSIX wrapper.
- `scripts/ocr.bat` / `scripts/ocr.cmd` — Windows wrappers.

## Recipe

`recipes/ocr-mistral.json` is a template for runtimes that support skill recipes. It passes positional args/flags as:

```text
{skill_dir}/scripts/ocr.sh {file} {lang} {model} {--meta} {--format}
```

Defaults: empty language (auto-detect), `model=pixtral-12b-latest`, `format=txt`, `meta` off.

## Notes

- Pixtral accepts `image_url` as a plain `data:<mime>;base64,...` string.
- API endpoint: `https://api.mistral.ai/v1/chat/completions`.
- The script reads the response from `choices[0].message.content`.

## Sample

Real annotated printed book-page sample (not committed; download locally for testing):

- File: `samples/midsummer-nights-dream-page-41.png`
- Source: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rolfe_edition_of_%22A_Midsumer_Night%27s_Dream%22,_page_41.png)
- Source work: *A Midsummer Night's Dream*, Rolfe edition (1903), page 41
- Description: printed book page with running header, page number, and handwritten marginal notes/annotations.
- License: Public domain (U.S., published before 1931)
- License note: see the source page for details.

Download:

```powershell
New-Item -ItemType Directory -Force samples | Out-Null
curl.exe --ssl-no-revoke -L "https://upload.wikimedia.org/wikipedia/commons/4/4e/Rolfe_edition_of_%22A_Midsumer_Night%27s_Dream%22%2C_page_41.png" -o "samples/midsummer-nights-dream-page-41.png"
```

```bash
mkdir -p samples
curl -L "https://upload.wikimedia.org/wikipedia/commons/4/4e/Rolfe_edition_of_%22A_Midsumer_Night%27s_Dream%22%2C_page_41.png" -o "samples/midsummer-nights-dream-page-41.png"
```

Example run:

```bash
MISTRAL_API_KEY=xxx ./scripts/ocr.sh --file ./samples/midsummer-nights-dream-page-41.png --lang en --meta --format md
```

## Updating

To update the skill to the latest version, pull the latest changes:

```bash
git -C ~/.agents/skills/mistral-ocr pull
# Or for project-local:
git -C .agents/skills/mistral-ocr pull
```

## License

Copyright 2026 George Volsky.

Licensed under the Apache License, Version 2.0. See [`LICENSE`](./LICENSE) for the full text and [`NOTICE`](./NOTICE) for attribution information.

## Disclaimer

Mistral, Mistral AI, Pixtral, and any related names or marks are trademarks of their respective owners. This project is an independent, unofficial community skill and is not affiliated with, endorsed by, or sponsored by Mistral AI.

## P.S. 

"Metallized" (embossed gradient) logo made from SVG using [Vector Alchemist](https://codepen.io/editor/rextextau/pen/01a289da-49ee-71e0-b6a8-98c6fe7a4e26).
