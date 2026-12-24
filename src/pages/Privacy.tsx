import type { Dictionary } from "../i18n/pt";

export function Privacy({ t, body }: { t: Dictionary; body: string }) {
  const p = t.privacy;
  return (
    <html lang={t.lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{p.title}</title>
        <meta name="description" content={p.description} />
        <link rel="canonical" href="https://tsc-berea.com.br/privacidade/" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="stylesheet" href="/tokens.css" />
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap">
            <a href="/">
              <picture>
                <source srcSet="/logo/berea-lockup-dark.svg" media="(prefers-color-scheme: dark)" />
                <img src="/logo/berea-lockup-light.svg" alt="Berea" width="120" height="36" />
              </picture>
            </a>
          </div>
        </header>
        <main className="wrap" dangerouslySetInnerHTML={{ __html: body }} />
        <footer className="site-footer">
          <div className="wrap">
            <a href="/">{p.home}</a> · {p.company}
          </div>
        </footer>
      </body>
    </html>
  );
}
