import { en } from "./i18n/en";
import { es } from "./i18n/es";
import { pt, type Dictionary } from "./i18n/pt";

export const site = "https://tsc-berea.com.br";
export const languages: Dictionary[] = [pt, en, es];

type PageName = keyof Dictionary["paths"];

export function Alternates({ page }: { page: PageName }) {
  return (
    <>
      {languages.map((l) => (
        <link key={l.lang} rel="alternate" hrefLang={l.lang} href={site + l.paths[page]} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={site + en.paths[page]} />
    </>
  );
}

export function LanguageLinks({ t, page }: { t: Dictionary; page: PageName }) {
  return (
    <nav className="languages" aria-label={t.languages}>
      {languages.map((l) => (
        <a key={l.lang} href={l.paths[page]} lang={l.lang} hrefLang={l.lang} aria-current={l.lang === t.lang ? "page" : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
