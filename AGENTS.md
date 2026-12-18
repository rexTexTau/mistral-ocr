# AGENTS.md (mistral-ocr)

## Knowledge & Conventions

[SKILL.md](./SKILL.md) owns the client architecture, invocation, defaults, output format, and metadata/format semantics.

### Operating Principles

- `scripts/ocr.mjs` is canonical; `scripts/ocr.sh` (POSIX) and `scripts/ocr.bat` / `scripts/ocr.cmd` (Windows) are thin delegation wrappers.
- Keep stdout limited to recognized text/output only; diagnostics belong on stderr.
- Never print `MISTRAL_API_KEY` or request headers.
- Validate arguments and credentials before invoking the Mistral API.

### CLI Design

- Positional args: `file [lang] [model]`.
- Flags: `--meta/-M` (boolean), `--format/-F` (`txt|md`), `--file/-f`, `--lang/-l`, `--language`, `--model/-m`, `--help/-h`.
- Boolean flags do not consume the next arg.
- Default language is empty (auto-detect) unless a language hint is passed.

### Prompt Logic

- Default (`txt`, no meta): extract all text as-is, preserve structure, no markdown/commentary.
- `--meta`: prepend page metadata as `key: value` lines surrounded by `---`.
- `--format md`: render headings/lists/tables/blockquotes/emphasis as markdown.
- `--meta --format md`: metadata block on top, then markdown-formatted body text.

### Discovered Constraints

- Pixtral accepts `image_url` as a plain `data:<mime>;base64,...` string (not a nested object).
- Endpoint: `https://api.mistral.ai/v1/chat/completions`.
- Parse `choices[0].message.content` from the JSON response.
- Models: `pixtral-12b-latest` (default), `pixtral-12b-2409`, `pixtral-large-2411` (may require a paid plan).
