# Site pessoal

Portfólio de página única feito com **Next.js 15**, **React 19** e **Tailwind CSS 4**.

## Rodando

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção (gera páginas estáticas)
npm start        # serve o build
```

> Requer Node 18.18+. As versões estão fixadas para funcionar no Node 18
> (Next 16 e Tailwind 4.3+ exigem Node 20). Ao migrar para o Node 20+, dá para atualizar.

## Onde editar

| O quê | Onde |
| --- | --- |
| Textos, links, projetos, experiência, skills | `src/content/site.ts` (procure por `TODO`) |
| Cores (claro e escuro) | variáveis no topo de `src/app/globals.css` |
| Foto de perfil | coloque em `public/images/` e preencha `avatar` em `site.ts` |
| Imagens de projetos e logos | `public/images/` + campos `image` / `logo` |
| Ordem das seções | `src/app/page.tsx` |
| Favicon | `src/app/icon.svg` |

A seção **Artigos** só aparece quando a lista `articles` em `site.ts` tem itens.

## Estrutura

```
src/
  app/          layout (fontes, SEO, tema), página e estilos globais
  components/   Header, Hero, Projects, Experience, Articles, About, Contact, Footer
  content/      site.ts — todo o conteúdo
public/images/  fotos e capturas de tela
```

## Publicando

O jeito mais simples é a [Vercel](https://vercel.com): importe o repositório e pronto.
Netlify e Cloudflare Pages também funcionam.
