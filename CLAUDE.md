# CLAUDE.md

Site estático de tsc-berea.com.br (vitrine do Berea Estudos e política de privacidade). Sem build: HTML e CSS à mão; só `tool/build_privacidade.py` gera `privacidade/index.html` a partir de `fonte/privacidade.md` (edite a fonte, nunca o HTML).

- Teste: `python3 check.py` (também roda no `pre-push`; ative com `git config core.hooksPath .githooks`).
- Nenhum recurso externo: sem fontes do Google, analytics ou scripts. Links de saída só `mailto:` (o de `contato.txt`) e `wa.me` (ver `check.py`).
- Cores e fontes: `tokens.css` é cópia de `../brand/tokens.css`; mude lá e copie.
- Peça autorização antes de cada commit e de cada publicação. Repo público (Pages gratuito): só conteúdo já público.
- Spec e plano: `../docs/superpowers/specs/2026-12-16-site-tsc-berea-design.md` e `../docs/superpowers/plans/2026-12-16-site-tsc-berea.md`.
- Referência: `docs/arquitetura/site.md` (publicação, política, botão, testes, o que falta).
