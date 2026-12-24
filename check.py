#!/usr/bin/env python3
"""Confere o site estático. Sai com 1 e lista os erros; sai com 0 e imprime ok."""
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SITE = "https://tsc-berea.com.br"
# idioma -> (início, política)
LANGS = {"pt-BR": ("/", "/privacidade/"), "en": ("/en/", "/en/privacy/"), "es": ("/es/", "/es/privacidad/")}
PAGES = {f"{path[1:]}index.html": lang for lang, paths in LANGS.items() for path in paths} | {"404.html": "pt-BR"}
CONTATO = ROOT / "contato.txt"
EMAIL = CONTATO.read_text().strip() if CONTATO.exists() else ""
WHATSAPP = re.compile(r"^https://wa\.me/55\d{10,11}\?text=")


def external_ok(ref):
    """Únicos links de saída permitidos (nenhum recurso externo, nunca)."""
    return bool(WHATSAPP.match(ref)) or (EMAIL != "" and ref == f"mailto:{EMAIL}")


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.resources, self.ids = [], [], set()
        self.alternates = {}
        self.h1 = 0
        self.title = ""
        self.description = ""
        self.lang = ""
        self.img_without_alt = 0
        self._in_title = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "html":
            self.lang = a.get("lang", "")
        elif tag == "h1":
            self.h1 += 1
        elif tag == "title":
            self._in_title = True
        elif tag == "meta" and a.get("name") == "description":
            self.description = a.get("content", "")
        elif tag == "a" and "href" in a:
            self.links.append(a["href"])
        elif tag == "link" and a.get("rel") == "alternate":
            self.alternates[a.get("hreflang")] = a.get("href")
        elif tag == "link" and "href" in a and a.get("rel") != "canonical":
            self.resources.append(a["href"])
        elif tag in ("img", "script", "source") and "src" in a:
            self.resources.append(a["src"])
            if tag == "img" and not a.get("alt"):
                self.img_without_alt += 1

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data


def local_target(ref, page):
    """Arquivo a que um caminho local aponta."""
    ref = ref.split("#")[0].split("?")[0]
    if not ref:
        return ROOT / page
    path = ROOT / ref.lstrip("/") if ref.startswith("/") else (ROOT / page).parent / ref
    return path / "index.html" if path.is_dir() or ref.endswith("/") else path


def check_page(name):
    errors = []
    path = ROOT / name
    if not path.exists():
        return [f"{name}: arquivo não existe"]
    p = Page()
    p.feed(path.read_text(encoding="utf-8"))
    lang = PAGES[name]
    if p.lang != lang:
        errors.append(f"{name}: <html lang> deve ser {lang}")
    if name != "404.html":
        kind = 0 if f"/{name.removesuffix('index.html')}" == LANGS[lang][0] else 1
        expected = {code: SITE + paths[kind] for code, paths in LANGS.items()}
        expected["x-default"] = expected["en"]
        if p.alternates != expected:
            errors.append(f"{name}: hreflang incompleto ou errado")
    if not p.title.strip():
        errors.append(f"{name}: sem <title>")
    if not p.description.strip():
        errors.append(f"{name}: sem meta description")
    if p.h1 != 1:
        errors.append(f"{name}: precisa de exatamente um h1 (tem {p.h1})")
    if p.img_without_alt:
        errors.append(f"{name}: {p.img_without_alt} imagem(ns) sem alt")
    for ref in p.resources:
        if re.match(r"^(https?:)?//", ref):
            errors.append(f"{name}: recurso externo proibido: {ref}")
        elif not local_target(ref, name).exists():
            errors.append(f"{name}: recurso não existe: {ref}")
    for ref in p.links:
        if ref.startswith("#"):
            if ref[1:] not in p.ids:
                errors.append(f"{name}: âncora sem destino: {ref}")
        elif re.match(r"^[a-z]+:", ref):
            if not external_ok(ref):
                errors.append(f"{name}: link externo não permitido: {ref}")
        elif not local_target(ref, name).exists():
            errors.append(f"{name}: link quebrado: {ref}")
    return errors


def check_drift():
    errors = []
    if not re.fullmatch(r"[\w.+-]+@[\w-]+\.[\w.]+", EMAIL):
        errors.append("contato.txt deve ter o e-mail de contato (uma linha)")
    out = subprocess.run(["npm", "run", "--silent", "check"], cwd=ROOT, capture_output=True, text=True)
    if out.returncode != 0:
        errors.append("html: " + (out.stderr.strip() or "npm run check falhou"))
    brand = ROOT.parent / "brand/tokens.css"
    tokens = ROOT / "tokens.css"
    if brand.exists() and (not tokens.exists() or tokens.read_text() != brand.read_text()):
        errors.append("tokens.css difere de ../brand/tokens.css")
    sitemap = ROOT / "sitemap.xml"
    for url in (SITE + path for paths in LANGS.values() for path in paths):
        if not sitemap.exists() or f"<loc>{url}</loc>" not in sitemap.read_text():
            errors.append(f"sitemap.xml sem {url}")
    cname = ROOT / "CNAME"
    if not cname.exists() or cname.read_text().strip() != "tsc-berea.com.br":
        errors.append("CNAME deve conter tsc-berea.com.br")
    for path, _ in LANGS.values():
        name = f"{path[1:]}index.html"
        if not (ROOT / name).exists():
            continue  # check_page já acusa
        home = (ROOT / name).read_text(encoding="utf-8")
        if 'id="testar"' not in home:
            errors.append(f'{name}: falta a seção id="testar"')
        if len(re.findall(r"https://wa\.me/", home)) != 1:
            errors.append(f"{name}: deve haver exatamente um link de WhatsApp")
        if f"mailto:{EMAIL}" not in home:
            errors.append(f"{name}: falta o e-mail de contato")
        if "Bíblia Livre" not in home:
            errors.append(f"{name}: falta o crédito da Bíblia Livre (CC BY 3.0 Brasil)")
    return errors


def main():
    errors = [e for name in PAGES for e in check_page(name)] + check_drift()
    for e in errors:
        print(e)
    print("ok" if not errors else f"{len(errors)} erro(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
