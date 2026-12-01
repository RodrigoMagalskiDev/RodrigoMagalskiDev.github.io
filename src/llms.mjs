// Gera o /llms.txt (https://llmstxt.org): um resumo em Markdown para ferramentas de IA
// (ChatGPT, Claude, Perplexity…) entenderem quem é você e o que oferece. Sai do mesmo conteúdo do site.
import { ui, experience, featured, otherProjects, stack, education, certifications } from './content.mjs';

export function llms(config) {
  const t = ui.pt;
  const e = ui.en;
  const L = (o) => (o && typeof o === 'object' && 'pt' in o ? o.pt : o);
  const list = (arr) => arr.map((x) => `- ${x}`).join('\n');

  return `# Rodrigo Magalski Rubin

> ${t.description}

${t.hero.lead} ${t.hero.sub}

- Localização: ${t.hero.location} — atende remotamente
- Idiomas do site: português (${config.siteUrl}/) e inglês (${config.siteUrl}/en/)
- Contato: ${config.email} · LinkedIn: ${config.linkedin} · GitHub: ${config.github}
- Disponível para: projetos sob medida (freelance/consultoria) e oportunidades como Software Engineer

## Sobre

${t.about.paragraphs.join('\n\n')}

## Serviços

${t.services.items.map((s) => `- **${s.title}**: ${s.text}`).join('\n')}

## Como usa IA no desenvolvimento

${t.services.process.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join('\n')}

### ${t.services.careTitle}

${list(t.services.care)}

## Projetos

${featured
  .map((p) => {
    const links = (p.links || []).map((l) => `[${L(l.label)}](${l.href})`).join(' · ');
    return `### ${p.name} — ${L(p.tagline)}

- Papel: ${L(p.role)}
- Problema: ${L(p.challenge)}
- Solução: ${L(p.solution)}${p.ai ? `\n- Uso de IA: ${L(p.ai)}` : ''}
- Destaques: ${L(p.highlights).join('; ')}
- Stack: ${p.stack.join(', ')}${links ? `\n- Links: ${links}` : ''}`;
  })
  .join('\n\n')}

### Outros projetos

${otherProjects.map((p) => `- **${p.name}**: ${L(p.text)} (${p.stack.join(', ')})${p.link ? ` — [${p.link.label}](${p.link.href})` : ''}`).join('\n')}

## Experiência

${experience
  .map((j) => `- **${L(j.role)} — ${j.company}** (${L(j.period)}${j.current ? ' – atual' : ''}): ${L(j.summary)}`)
  .join('\n')}

## Stack

${stack.map((g) => `- **${L(g.title)}**: ${g.items.join(', ')}`).join('\n')}

## Formação e certificações

${list(education.map((ed) => `${L(ed.degree)} — ${ed.school} (${L(ed.period)})`))}
${list(certifications)}

## Optional

- [Site em inglês](${config.siteUrl}/en/): ${e.description}
- [Currículo em PDF](${config.siteUrl}${config.resumePdf})
`;
}
