import type { Dictionary } from "../i18n/pt";
import { Alternates, LanguageLinks, site } from "../languages";

export function Home({ t, email, whatsapp }: { t: Dictionary; email: string; whatsapp: string }) {
  const h = t.home;
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent(h.whatsappText)}`;
  const shots = [
    ["captura-1-leitor", h.shotReader],
    ["captura-4-estudo", h.shotEditor],
    ["captura-5-pulpito", h.shotPulpit],
  ];
  const url = site + t.paths.home;
  // cada idioma tem as suas capturas e a sua og.png, na pasta da própria rota
  const shotsPath = `/capturas${t.paths.home}`;
  const ogImage = `${url}og.png`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${site}/#empresa`, name: "Tudo Sob Controle Tecnologia Ltda", url: `${site}/`, logo: `${site}/logo/scrutia-symbol.svg`, email },
      { "@type": "WebSite", name: "Scrutia", url, inLanguage: t.lang },
      {
        "@type": "MobileApplication",
        name: "Scrutia",
        description: h.description,
        url,
        operatingSystem: "Android",
        applicationCategory: "ReferenceApplication",
        inLanguage: t.lang,
        offers: { "@type": "Offer", price: 0, priceCurrency: "BRL" },
        featureList: h.features.map(([, text]) => text),
        screenshot: shots.map(([file]) => `${site}${shotsPath}${file}.png`),
        publisher: { "@id": `${site}/#empresa` },
      },
    ],
  };
  return (
    <html lang={t.lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{h.title}</title>
        <meta name="description" content={h.description} />
        <link rel="canonical" href={url} />
        <Alternates page="home" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta property="og:title" content={h.ogTitle} />
        <meta property="og:description" content={h.ogDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:type" content="website" />
        <link rel="stylesheet" href="/tokens.css" />
        <link rel="stylesheet" href="/styles.css" />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content="Scrutia" />
        <meta property="og:locale" content={t.ogLocale} />
        <meta property="og:image:width" content="1024" />
        <meta property="og:image:height" content="500" />
        <meta property="og:image:alt" content={h.ogImageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        {/* dado estruturado, não JavaScript; "<" escapado para não fechar a tag */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap">
            <picture>
              <source srcSet="/logo/scrutia-lockup-dark.svg" media="(prefers-color-scheme: dark)" />
              <img src="/logo/scrutia-lockup-light.svg" alt="Scrutia" width="136" height="36" />
            </picture>
            <a className="btn" href="#testar">{h.wantTest}</a>
          </div>
        </header>
        <main className="wrap">
          <section className="hero">
            <div>
            <h1>{h.heading}</h1>
            <p className="lead">{h.lead}</p>
            <p><a className="btn" href="#testar">{h.wantTest}</a></p>
            <p>{h.offer} {h.waitlist}</p>
            </div>
            <img className="shot" src={`${shotsPath}captura-5-pulpito.png`} alt={h.shotPulpit} width="400" height="590" />
          </section>
          <section>
            <h2>{h.featuresHeading}</h2>
            <ul>
              {h.features.map(([name, text]) => (
                <li key={name}><strong>{name}</strong> {text}</li>
              ))}
            </ul>
            <div className="shots">
              {shots.slice(0, 2).map(([file, alt]) => (
                <img key={file} className="shot" src={`${shotsPath}${file}.png`} alt={alt} width="400" height="590" loading="lazy" />
              ))}
            </div>
          </section>
          <section>
            <h2>{h.dataHeading}</h2>
            <p>{h.dataBefore}<a href={t.paths.privacy}>{h.policyLink}</a>.</p>
          </section>
          <section className="faq">
            <h2>{h.faqHeading}</h2>
            {h.faq.map(([question, answer]) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </section>
          <section id="testar" className="card">
            <h2 style={{ marginTop: 0 }}>{h.testHeading}</h2>
            <p>{h.testIntro}</p>
            <p><a className="btn" href={wa}>{h.whatsappButton}</a></p>
            <p>{h.emailBefore}<a href={`mailto:${email}`}>{email}</a>.</p>
          </section>
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <p><a href={t.paths.privacy}>{h.footerPolicy}</a></p>
            <p>{h.footerCompany}</p>
            <p>{h.footerCredits}</p>
            <LanguageLinks t={t} page="home" />
          </div>
        </footer>
      </body>
    </html>
  );
}
