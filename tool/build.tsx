import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { pt } from "../src/i18n/pt";
import { llms } from "../src/llms";
import { markdown } from "../src/markdown";
import { Home } from "../src/pages/Home";
import { Privacy } from "../src/pages/Privacy";

const path = (name: string) => fileURLToPath(new URL(`../${name}`, import.meta.url));
const read = (name: string) => readFileSync(path(name), "utf8");
const page = (node: ReactElement) => `<!doctype html>\n${renderToStaticMarkup(node)}\n`;

const pages: Record<string, string> = {
  "llms.txt": llms(pt, read("contato.txt").trim()),
  "index.html": page(<Home t={pt} email={read("contato.txt").trim()} whatsapp={read("whatsapp.txt").trim()} />),
  "privacidade/index.html": page(<Privacy t={pt} body={markdown(read("fonte/privacidade.md"))} />),
};

let stale = false;
for (const [name, html] of Object.entries(pages)) {
  if (!process.argv.includes("--check")) writeFileSync(path(name), html);
  else if (read(name) !== html) {
    console.error(`${name} difere do gerador: rode npm run build`);
    stale = true;
  }
}
process.exit(stale ? 1 : 0);
