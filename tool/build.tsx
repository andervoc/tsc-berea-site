import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { pt } from "../src/i18n/pt";
import { languages } from "../src/languages";
import { llms } from "../src/llms";
import { markdown } from "../src/markdown";
import { Home } from "../src/pages/Home";
import { Privacy } from "../src/pages/Privacy";

const path = (name: string) => fileURLToPath(new URL(`../${name}`, import.meta.url));
const read = (name: string) => readFileSync(path(name), "utf8");
const page = (node: ReactElement) => `<!doctype html>\n${renderToStaticMarkup(node)}\n`;

const pages: Record<string, string> = {
  "llms.txt": llms(pt, read("contato.txt").trim()),
};
for (const t of languages) {
  const source = t.lang === "pt-BR" ? "fonte/privacidade.md" : `fonte/privacidade.${t.lang}.md`;
  pages[`${t.paths.home.slice(1)}index.html`] = page(<Home t={t} email={read("contato.txt").trim()} whatsapp={read("whatsapp.txt").trim()} />);
  pages[`${t.paths.privacy.slice(1)}index.html`] = page(<Privacy t={t} body={markdown(read(source))} />);
}

let stale = false;
for (const [name, html] of Object.entries(pages)) {
  if (!process.argv.includes("--check")) {
    mkdirSync(dirname(path(name)), { recursive: true });
    writeFileSync(path(name), html);
  } else if (!existsSync(path(name)) || read(name) !== html) {
    console.error(`${name} difere do gerador: rode npm run build`);
    stale = true;
  }
}
process.exit(stale ? 1 : 0);
