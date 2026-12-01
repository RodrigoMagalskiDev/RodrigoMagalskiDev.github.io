# Portfólio — Rodrigo Magalski Rubin

Site estático, bilíngue (PT em `/`, EN em `/en/`), tema escuro por padrão com tema claro opcional.
Sem frameworks e sem dependências: HTML gerado por um script Node, CSS embutido na página e ~4 KB de JavaScript.

## Estrutura

| Arquivo | O que é |
| --- | --- |
| `site.config.mjs` | Domínio, chave do formulário, código de analytics, links |
| `src/content.mjs` | **Todo o texto do site** (PT e EN), experiências, projetos, stack, formação |
| `src/render.mjs` | Template HTML |
| `src/styles.css` | Estilos (cores em `:root`) |
| `src/main.js` | Tema, menu mobile, galeria, formulário |
| `src/assets/` | Foto, capturas de tela, currículo em PDF |
| `build.mjs` | Gera `dist/` |

## Rodar localmente

```bash
node build.mjs
python3 -m http.server 4321 --directory dist
```

Abra http://localhost:4321.

## Antes de publicar

1. **Domínio** — ajuste `siteUrl` em `site.config.mjs` (o build gera o `CNAME`, o sitemap e as tags de SEO a partir dele).
2. **Formulário de contato** — crie uma chave gratuita em https://web3forms.com e coloque em `web3formsKey`.
   Sem chave, o botão abre o app de e-mail do visitante.
3. **Visitas** — crie uma conta gratuita em https://www.goatcounter.com e coloque o código em `goatcounterCode`.
   Não usa cookies, então não precisa de banner de consentimento. Também registra os eventos
   `resume-download` e `contact-sent`.

## Publicar no GitHub Pages

1. Suba esta pasta para um repositório (ex.: `RodrigoMagalskiDev/portfolio`).
2. O workflow em `.github/workflows/deploy.yml` faz o build a cada push na `main` e publica `dist/` na branch `gh-pages`.
   Em **Settings → Pages**, escolha **Source: Deploy from a branch** → `gh-pages` / `(root)`.
3. Em **Settings → Pages → Custom domain**, informe o domínio e, no seu provedor de DNS, crie:
   - domínio raiz: registros `A` para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`: `CNAME` para `RodrigoMagalskiDev.github.io`
4. Marque **Enforce HTTPS** quando ficar disponível.

## Editar conteúdo

- Textos: `src/content.mjs`. Cada texto tem `{ pt, en }`.
- Novo projeto em destaque: adicione um item em `featured` e coloque as imagens (JPEG) em `src/assets/img/projects/`.
  Capturas de celular com ~420 px de largura e de desktop com ~1200 px mantêm o site leve.
- Currículo: substitua `src/assets/files/Rodrigo_Magalski_Rubin.pdf`.
