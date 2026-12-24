import type { Dictionary } from "./i18n/pt";

export function llms({ home: h }: Dictionary, email: string): string {
  return `# Berea

> ${h.description}

${h.lead} ${h.offer}

## ${h.featuresHeading}

${h.features.map(([name, text]) => `- ${name} ${text}`).join("\n")}

## ${h.faqHeading}

${h.faq.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}

## Links

- [Página inicial](https://tsc-berea.com.br/)
- [Política de privacidade](https://tsc-berea.com.br/privacidade/)
- Contato: ${email}
`;
}
