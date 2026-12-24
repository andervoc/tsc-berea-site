import type { Dictionary } from "../i18n/pt";

export function Home({ t, email, whatsapp }: { t: Dictionary; email: string; whatsapp: string }) {
  const h = t.home;
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent(h.whatsappText)}`;
  const shots = [
    ["captura-1-leitor", h.shotReader],
    ["captura-4-estudo", h.shotEditor],
    ["captura-5-pulpito", h.shotPulpit],
  ];
  return (
    <html lang={t.lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{h.title}</title>
        <meta name="description" content={h.description} />
        <link rel="canonical" href="https://tsc-berea.com.br/" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta property="og:title" content={h.ogTitle} />
        <meta property="og:description" content={h.ogDescription} />
        <meta property="og:image" content="https://tsc-berea.com.br/og.png" />
        <meta property="og:type" content="website" />
        <link rel="stylesheet" href="/tokens.css" />
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap">
            <picture>
              <source srcSet="/logo/berea-lockup-dark.svg" media="(prefers-color-scheme: dark)" />
              <img src="/logo/berea-lockup-light.svg" alt="Berea" width="120" height="36" />
            </picture>
            <a className="btn" href="#testar">{h.wantTest}</a>
          </div>
        </header>
        <main className="wrap">
          <section className="hero">
            <h1>{h.heading}</h1>
            <p className="lead">{h.lead}</p>
            <p><a className="btn" href="#testar">{h.wantTest}</a></p>
          </section>
          <section>
            <h2>{h.featuresHeading}</h2>
            <ul>
              {h.features.map(([name, text]) => (
                <li key={name}><strong>{name}</strong> {text}</li>
              ))}
            </ul>
            <div className="shots">
              {shots.map(([file, alt]) => (
                <img key={file} className="shot" src={`/capturas/${file}.png`} alt={alt} width="400" height="590" loading="lazy" />
              ))}
            </div>
          </section>
          <section>
            <h2>{h.dataHeading}</h2>
            <p>{h.dataBefore}<a href="/privacidade/">{h.policyLink}</a>.</p>
          </section>
          <section id="testar" className="card">
            <h2 style={{ marginTop: 0 }}>{h.wantTest}</h2>
            <p>{h.testIntro}</p>
            <p><a className="btn" href={wa}>{h.whatsappButton}</a></p>
            <p>{h.emailBefore}<a href={`mailto:${email}`}>{email}</a>.</p>
          </section>
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <p><a href="/privacidade/">{h.footerPolicy}</a></p>
            <p>{h.footerCompany}</p>
            <p>{h.footerCredits}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
