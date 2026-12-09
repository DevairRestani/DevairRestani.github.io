# devairrestani.github.io

Portfólio pessoal — Devair Restani, Full Stack Developer (Vue.js · C#/.NET · Python · Azure).

Um único `index.html`, sem framework e sem build. O rodapé mostra o tempo real de carregamento da
página, lido da Performance API do navegador.

| Arquivo | Para quê |
|---|---|
| `index.html` | a página em português (é a fonte: edite aqui) |
| `en/index.html` | versão em inglês, **gerada** a partir do `index.html` |
| `_build/` | tradução (`en.json`) e gerador da versão em inglês; não é publicado |
| `foto.jpg`, `favicon.png` | foto do topo e ícone redondo da aba |
| `og.png` | imagem 1200×630 do card ao compartilhar no LinkedIn, WhatsApp etc. |
| `llms.txt` | resumo em Markdown de todo o conteúdo, para agentes de IA |
| `robots.txt`, `sitemap.xml` | liberam buscadores e crawlers de IA e apontam a página principal |

## Publicar no GitHub Pages

1. Crie um repositório público chamado **`DevairRestani.github.io`** (o nome precisa ser exatamente
   `<seu-usuario>.github.io`).
2. Suba os arquivos:

   ```bash
   git init
   git add .
   git commit -m "Portfólio"
   git branch -M main
   git remote add origin https://github.com/DevairRestani/DevairRestani.github.io.git
   git push -u origin main
   ```

3. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, pasta `/ (root)`. Em 1–2 minutos o site fica em
   **https://devairrestani.github.io**.

## Aparecer no Google

1. Abra o [Google Search Console](https://search.google.com/search-console), adicione a propriedade
   **Prefixo do URL** `https://devairrestani.github.io/` e verifique pelo método **Tag HTML**: cole a
   `<meta name="google-site-verification" ...>` que ele gerar no `<head>` do `index.html` e publique.
2. Em **Sitemaps**, envie `sitemap.xml`. Em **Inspeção de URL**, peça a indexação da página.
3. Antes de divulgar, teste o card de compartilhamento no
   [Post Inspector do LinkedIn](https://www.linkedin.com/post-inspector/) (ele também limpa o cache
   da imagem antiga) e os dados estruturados no
   [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results).

Quando mudar o conteúdo, atualize também o `llms.txt` e a data `lastmod` do `sitemap.xml`.

## Colocar no LinkedIn

- **Perfil → Editar introdução → Site**: cole `https://devairrestani.github.io`.
- **Seção Destaques → Adicionar link**: o mesmo endereço aparece como um card no perfil.

## Editar o conteúdo

Os textos em português estão direto no `index.html`; as traduções ficam em `_build/en.json`, com as
mesmas chaves `data-i18n`. Depois de qualquer mudança, gere de novo a versão em inglês:

```bash
node _build/build-en.mjs
```

O gerador para com um erro se algum texto ficar sem tradução. As duas versões se apontam com
`hreflang`, então o Google mostra a em português para quem busca em português e a em inglês para o
resto. A trajetória (gráfico waterfall) está no array `CAREER`; ela também está pré-renderizada no HTML,
para buscadores e agentes que não executam JavaScript. Se mudar o array, mude o HTML do `#wf` junto.
