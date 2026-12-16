# Hub criativo · Diego Bonadiman

Landing page estática (HTML, CSS e JS puros) que reúne o site profissional (ParARCHmetric Data), o Substack e o Behance.

## Estrutura
```
index.html            página única e autossuficiente (CSS e JS embutidos)
assets/favicon.svg
assets/previews/      <chave>.jpg (screenshot real) ou <chave>.svg (placeholder)
tools/capture-previews.mjs   gera os screenshots
.github/workflows/pages.yml  deploy automático
.nojekyll
```

## Publicar no GitHub Pages
1. Crie um repositório (para `https://diegobonadiman.github.io/` use o nome `diegobonadiman.github.io`).
2. Suba estes arquivos na branch `main`.
3. Em Settings → Pages, em Source escolha "GitHub Actions" (usa o workflow incluído) ou "Deploy from a branch" → `main` / root.

## Previews reais
No desktop, ao passar o mouse num card, a prévia do site aparece dentro do painel do card e rola sozinha. Behance e Substack bloqueiam iframes, então a prévia usa imagens (a página tenta `.webp`, depois `.jpg`, depois o placeholder `.svg`). Rode `node tools/capture-previews.mjs` (instruções no topo do arquivo) ou salve prints de 1440 px de largura como `assets/previews/pararchmetric.webp` (ou `.jpg`), `substack.*` e `behance.*`. Enquanto não existirem, aparecem os placeholders `.svg`.

## Editar
Tudo fica em `index.html`: links e estrutura dos cards no HTML, cores nas variáveis `:root` do bloco `<style>`, textos PT/EN e URLs exibidas no objeto `I18N`/`SITES` do bloco `<script>`.

## Se a prévia não aparecer no GitHub Pages
- Suba também a pasta `assets/` inteira (incluindo `assets/previews/`) e o arquivo `.nojekyll`.
- No GitHub os nomes de arquivo diferenciam maiúsculas de minúsculas: use `pararchmetric`, `substack` e `behance` em minúsculas (`.webp`, `.jpg` ou `.png`). A página também aceita `assets/architecture.*`, `assets/writing.*` e `assets/illustration.*`.
- O card do ParARCHmetric Data mostra o site ao vivo (iframe do `github.io`) e usa a imagem só como reserva. Substack e Behance bloqueiam iframes, por isso dependem das imagens.
- Depois de subir, faça um recarregamento forçado (Ctrl+Shift+R) para limpar o cache.
- A prévia só aparece em telas com mouse e largura de 900 px ou mais.
