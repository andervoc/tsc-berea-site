#!/usr/bin/env python3
"""Gera privacidade/index.html de fonte/privacidade.md. Uso: build_privacidade.py [--stdout]"""
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

PAGE = """<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Política de privacidade | Berea</title>
<meta name="description" content="Como o Berea trata seus dados: não coletamos, não vendemos e não compartilhamos dados pessoais.">
<link rel="canonical" href="https://tsc-berea.com.br/privacidade/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/tokens.css">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<header class="site-header"><div class="wrap">
  <a href="/"><img src="/logo/berea-lockup-light.svg" alt="Berea" width="120" height="36"></a>
</div></header>
<main class="wrap">
{body}
</main>
<footer class="site-footer"><div class="wrap">
  <a href="/">Início</a> · Berea é um produto da Tudo Sob Controle Tecnologia Ltda
</div></footer>
</body>
</html>
"""


def inline(text):
    text = html.escape(text, quote=False)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"`(.+?)`", r"<code>\1</code>", text)
    return re.sub(r"([\w.+-]+@[\w-]+\.[\w.]+)", r'<a href="mailto:\1">\1</a>', text)


def body(md):
    md = re.sub(r"\A---\n.*?\n---\n", "", md, flags=re.S)
    out = []
    for block in re.split(r"\n\s*\n", md.strip()):
        lines = block.split("\n")
        if len(lines) == 1 and lines[0].startswith("## "):
            out.append(f"<h2>{inline(lines[0][3:])}</h2>")
        elif len(lines) == 1 and lines[0].startswith("# "):
            out.append(f"<h1>{inline(lines[0][2:])}</h1>")
        elif all(re.match(r"\d+\. ", ln) for ln in lines):
            items = "".join(f"<li>{inline(re.sub(r'^\d+\. ', '', ln))}</li>" for ln in lines)
            out.append(f"<ol>{items}</ol>")
        else:
            out.append("<p>" + "<br>\n".join(inline(ln) for ln in lines) + "</p>")
    return "\n".join(out)


def render():
    return PAGE.replace("{body}", body((ROOT / "fonte/privacidade.md").read_text(encoding="utf-8")))


if __name__ == "__main__":
    if "--stdout" in sys.argv:
        sys.stdout.write(render())
    else:
        (ROOT / "privacidade/index.html").write_text(render(), encoding="utf-8")
