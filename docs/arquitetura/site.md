# Site tsc-berea.com.br

Referência do repo. Spec: `../../../docs/superpowers/specs/2026-12-16-site-tsc-berea-design.md`.

- **Publicação:** GitHub Pages, branch `main`, raiz; domínio por `CNAME`; DNS: A/AAAA do apex para os IPs do Pages e CNAME de `www`. HTTPS forçado (certificado emitido em 16/12/2026 depois de remover e recolocar o domínio no Pages).
- **Política:** `fonte/privacidade.md` → `python3 tool/build_privacidade.py` → `privacidade/index.html`. O app aponta para `https://tsc-berea.com.br/privacidade/`; a URL antiga (`andervoc.github.io/berea-biblias/privacidade/`) redireciona por meta refresh.
- **Página inicial:** `index.html` (hero, "Leia, estude e acompanhe", dados, `#testar`). O texto segue a descrição longa da ficha da loja (`tsc-berea-android/docs/play-store/ficha-da-loja.md`): mudou o app, mude os dois. O logo escuro vem por `<picture>` e `prefers-color-scheme`.
- **Botão:** cobre (decisão do dono, fecha o #31 do Android): `--accent` com texto areia no claro (5,26:1) e cobre claro com texto musgo escuro no escuro (4,91:1), em `styles.css`; `tokens.css` não muda.
- **Teste:** `python3 check.py` (pre-push): metadados, links locais, nenhum recurso externo, deriva da política, sitemap, CNAME, contato, seção `#testar`, um só link de WhatsApp, crédito da Bíblia Livre. Lighthouse local (16/12): 100 em desempenho, acessibilidade e boas práticas; SEO 100 depois de tirar do `robots.txt` uma cerca de código que sobrou.
- **Contato:** botão de WhatsApp (um só link) e e-mail de `contato.txt`; sem formulário, sem cookies, sem análise. O número entra no HTML por substituição (variável de ambiente), nunca em arquivo-fonte.
- **Fora de escopo:** blog, conta, desktop, analytics; sem Sonar (não cobre HTML estático; deliberado).
- **Falta (S4, #5):** trocar `#testar` por "Baixar na Play Store" quando a produção for aprovada; acrescentar o link da loja a `external_ok` em `check.py`.
