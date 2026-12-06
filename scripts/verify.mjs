import { readFile, readdir } from "node:fs/promises";
import vm from "node:vm";
import { Buffer } from "node:buffer";
import process from "node:process";
import assert from "node:assert/strict";
import { URL } from "node:url";
import { projects } from "../src/content.mjs";

const root = new URL("../dist/", import.meta.url);
const chunks = new URL("_next/static/chunks/", root);
for (const file of await readdir(chunks)) {
  if (file.endsWith(".js"))
    new vm.Script(await readFile(new URL(file, chunks), "utf8"), { filename: file });
}
for (const name of ["index", ...projects.map((project) => `pages/${project.id}`)]) {
  const bytes = await readFile(new URL(`${name}.rsc`, root));
  let cursor = 0;
  while (cursor < bytes.length) {
    const colon = bytes.indexOf(58, cursor);
    assert(colon >= cursor, `Invalid Flight record in ${name}`);
    if (bytes[colon + 1] === 84) {
      const comma = bytes.indexOf(44, colon);
      const size = parseInt(bytes.subarray(colon + 2, comma).toString(), 16);
      assert(Number.isInteger(size) && size >= 0);
      cursor = comma + 1 + size;
      assert(cursor <= bytes.length, `Truncated Flight string in ${name}`);
    } else {
      const end = bytes.indexOf(10, colon);
      assert(end >= 0, `Unterminated Flight record in ${name}`);
      const value = bytes.subarray(colon + 1, end).toString();
      if (value.startsWith("[") || value.startsWith("{")) JSON.parse(value);
      cursor = end + 1;
    }
  }
  assert(!bytes.includes(Buffer.from("/mockups/")), `Unadapted media in ${name}`);
}
process.stdout.write("Production JavaScript and all eight Flight streams verified.\n");
