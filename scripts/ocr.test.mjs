import test from "node:test";
import assert from "node:assert/strict";

import { buildOcrPrompt, guessMimeType, parseArgs } from "./ocr.mjs";

test("parseArgs applies defaults", () => {
  const options = parseArgs(["photo.jpg"]);

  assert.deepEqual(options, {
    file: "photo.jpg",
    language: "",
    model: "pixtral-12b-latest",
    meta: false,
    format: "txt",
    help: false,
  });
});

test("parseArgs supports flags and positional args", () => {
  const options = parseArgs([
    "--file",
    "page.png",
    "--lang",
    "ru",
    "--model",
    "pixtral-large-2411",
    "--meta",
    "--format",
    "md",
  ]);

  assert.equal(options.file, "page.png");
  assert.equal(options.language, "ru");
  assert.equal(options.model, "pixtral-large-2411");
  assert.equal(options.meta, true);
  assert.equal(options.format, "md");
});

test("parseArgs supports positional args and empty language", () => {
  const options = parseArgs(["page.png", "", "pixtral-12b-2409"]);

  assert.equal(options.file, "page.png");
  assert.equal(options.language, "");
  assert.equal(options.model, "pixtral-12b-2409");
});

test("parseArgs allows explicit empty language flag", () => {
  const options = parseArgs(["--file", "page.png", "--lang", ""]);

  assert.equal(options.file, "page.png");
  assert.equal(options.language, "");
});

test("parseArgs rejects unknown options and missing values", () => {
  assert.throws(() => parseArgs(["--wat"]), /Unknown option: --wat/);
  assert.throws(() => parseArgs(["--file"]), /Missing value for --file/);
  assert.throws(() => parseArgs(["--format"]), /Missing value for --format/);
});

test("parseArgs rejects invalid format", () => {
  assert.throws(() => parseArgs(["photo.jpg", "--format", "pdf"]), /Invalid format: pdf/);
});

test("buildOcrPrompt default txt has no markdown instructions", () => {
  const prompt = buildOcrPrompt({ language: "", meta: false, format: "txt" });

  assert.match(prompt, /Extract ALL text from this image/);
  assert.match(prompt, /No commentary, no markdown formatting\./);
  assert.doesNotMatch(prompt, /markdown pipe tables/);
  assert.doesNotMatch(prompt, /page metadata/);
});

test("buildOcrPrompt includes language hint and metadata block", () => {
  const prompt = buildOcrPrompt({ language: "ru", meta: true, format: "txt" });

  assert.match(prompt, /^The text is primarily in ru\. /);
  assert.match(prompt, /page metadata/);
  assert.match(prompt, /surrounded by "---" separators/);
  assert.match(prompt, /No commentary, no markdown, no explanations\./);
});

test("buildOcrPrompt supports markdown and markdown+meta modes", () => {
  const md = buildOcrPrompt({ language: "", meta: false, format: "md" });
  const mdMeta = buildOcrPrompt({ language: "en", meta: true, format: "md" });

  assert.match(md, /Format the output as structured markdown:/);
  assert.match(md, /Tables as markdown pipe tables/);
  assert.doesNotMatch(md, /page metadata/);

  assert.match(mdMeta, /^The text is primarily in en\. /);
  assert.match(mdMeta, /page metadata/);
  assert.match(mdMeta, /Format headings as markdown headings/);
});

test("guessMimeType detects common image types", () => {
  assert.equal(guessMimeType("a.png"), "image/png");
  assert.equal(guessMimeType("a.webp"), "image/webp");
  assert.equal(guessMimeType("a.gif"), "image/gif");
  assert.equal(guessMimeType("a.bmp"), "image/bmp");
  assert.equal(guessMimeType("a.tiff"), "image/tiff");
  assert.equal(guessMimeType("a.jpg"), "image/jpeg");
  assert.equal(guessMimeType("a.unknown"), "image/jpeg");
});
