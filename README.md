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
| Textos, projetos, experiência (português) | `src/content/pt.ts` (procure por `TODO`) |
| Os mesmos textos em inglês | `src/content/en.ts` |
| Nome, e-mail, redes sociais, skills, fotos | `src/content/shared.ts` (vale para os dois idiomas) |
| Cores (claro e escuro) | variáveis no topo de `src/app/globals.css` |
| Foto de perfil | coloque em `public/images/` e preencha `avatar` em `shared.ts` |
| Imagens de projetos e logos | `public/images/` + campos `image` / `logo` |
| Ordem das seções | `src/app/[lang]/page.tsx` |
| Favicon | `src/app/icon.svg` |

A seção **Artigos** só aparece quando a lista `articles` (em `pt.ts` e `en.ts`) tem itens.

## Idiomas

O site existe em português (`/pt`) e inglês (`/en`). Quem abre `/` é redirecionado
pelo `src/middleware.ts`, nesta ordem:

1. o idioma escolhido no seletor **PT | EN** do topo (fica salvo no cookie `NEXT_LOCALE`);
2. o idioma do navegador (`Accept-Language`) — português vai para `/pt`;
3. qualquer outro caso vai para `/en`.

Links que já têm o idioma na URL (ex.: `/en`) são sempre respeitados.
`pt.ts` e `en.ts` usam o mesmo tipo (`src/content/types.ts`), então o TypeScript
acusa qualquer texto que exista em um idioma e falte no outro.

> O middleware precisa de um servidor (Vercel, Netlify…): não use `output: "export"`.

## Estrutura

```
src/
  app/[lang]/   layout (fontes, SEO, tema, idioma) e página
  app/          estilos globais e favicon
  components/   Header, Hero, Projects, Experience, Articles, About, Contact, Footer, LanguageSwitcher
  content/      pt.ts, en.ts, shared.ts — todo o conteúdo
  i18n/         idiomas suportados e detecção pelo navegador
  middleware.ts redireciona "/" para o idioma certo
public/images/  fotos e capturas de tela
```

## Publicando

O jeito mais simples é a [Vercel](https://vercel.com): importe o repositório e pronto.
Netlify e Cloudflare Pages também funcionam.
