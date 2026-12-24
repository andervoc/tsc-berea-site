# Site tsc-berea.com.br

Referência do repo. Spec: `../../../docs/superpowers/specs/2026-12-16-site-tsc-berea-design.md`.

- **Publicação:** GitHub Pages, branch `main`, raiz; domínio por `CNAME`; DNS: A/AAAA do apex para os IPs do Pages e CNAME de `www`. HTTPS forçado (certificado emitido em 16/12/2026 depois de remover e recolocar o domínio no Pages).
- **Build:** `npm run build` (`tool/build.tsx`) renderiza `src/pages/*.tsx` com `renderToStaticMarkup` e grava `index.html` e `privacidade/index.html`, commitados; textos em `src/i18n/pt.ts`; sem JavaScript no navegador. O clone precisa de `npm ci` antes do `pre-push`. `404.html` é à mão.
- **Política:** `fonte/privacidade.md` (convertido por `src/markdown.ts`) → `privacidade/index.html`. O app aponta para `https://tsc-berea.com.br/privacidade/`; a URL antiga (`andervoc.github.io/berea-biblias/privacidade/`) redireciona por meta refresh.
- **Página inicial:** `src/pages/Home.tsx` (hero com a captura do púlpito, "Da leitura ao púlpito", dados, FAQ, `#testar`). O texto é de conversão (pede a entrada no teste fechado); os fatos vêm da ficha da loja (`tsc-berea-android/docs/play-store/ficha-da-loja.md`): mudou o app, mude os dois. Nada de depoimento ou número sem prova. O logo escuro vem por `<picture>` e `prefers-color-scheme`.
- **Botão:** cobre (decisão do dono, fecha o #31 do Android): `--accent` com texto areia no claro (5,26:1) e cobre claro com texto musgo escuro no escuro (4,91:1), em `styles.css`; `tokens.css` não muda.
- **Busca e LLMs:** título, descrição, Open Graph e JSON-LD (`Organization`, `WebSite`, `MobileApplication`) em `src/pages/Home.tsx`; `llms.txt` gerado por `src/llms.ts` dos mesmos textos (o efeito dele não é comprovado); `robots.txt` libera todos os robôs. Fora do repo: Search Console e Bing Webmaster Tools. Publicado na Play Store: atualizar a FAQ e o `offer`.
- **Teste:** `python3 check.py` (pre-push): metadados, links locais, nenhum recurso externo, deriva do HTML (`npm run check`), sitemap, CNAME, contato, seção `#testar`, um só link de WhatsApp, crédito da Bíblia Livre. Lighthouse local (16/12): 100 em desempenho, acessibilidade e boas práticas; SEO 100 depois de tirar do `robots.txt` uma cerca de código que sobrou.
- **Contato:** botão de WhatsApp (um só link) e e-mail de `contato.txt`; sem formulário, sem cookies, sem análise. O número vem de `whatsapp.txt`, como o e-mail de `contato.txt` (decisão do dono em 24/12; já é público no HTML).
- **Fora de escopo:** blog, conta, desktop, analytics; sem Sonar (não cobre HTML estático; deliberado).
- **Falta (S4, #5):** trocar `#testar` por "Baixar na Play Store" quando a produção for aprovada; acrescentar o link da loja a `external_ok` em `check.py`.
