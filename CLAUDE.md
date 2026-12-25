# CLAUDE.md

Site estático de scrutia.com.br (vitrine do Scrutia Estudos e política de privacidade). HTML gerado no build por React (`npm ci && npm run build`) e commitado; sem JavaScript no navegador. Edite `src/` e `fonte/`, nunca os `index.html` gerados (raiz, `privacidade/`, `en/`, `es/`). `en`/`es` só vão para a `main` depois da etapa 4 da i18n (ver a referência).

- Teste: `python3 check.py` (também roda no `pre-push`; ative com `git config core.hooksPath .githooks`).
- Nenhum recurso externo: sem fontes do Google, analytics ou JavaScript (JSON-LD é dado e é permitido). Links de saída só `mailto:` (o de `contato.txt`) e `wa.me` (ver `check.py`).
- Cores e fontes: `tokens.css` é cópia de `../brand/tokens.css` (marca "Cotejo", gerada por `../brand/build.py`); mude lá e copie.
- Peça autorização antes de cada commit e de cada publicação. Repo público (Pages gratuito): só conteúdo já público.
- Spec e plano: `../docs/superpowers/specs/2026-12-16-site-tsc-berea-design.md` e `../docs/superpowers/plans/2026-12-16-site-tsc-berea.md`.
- Referência: `docs/arquitetura/site.md` (publicação, política, botão, testes, o que falta).
