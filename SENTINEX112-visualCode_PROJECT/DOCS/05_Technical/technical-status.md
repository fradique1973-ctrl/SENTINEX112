# Estado técnico do SENTINEX

## Arquitectura confirmada
- HTML, CSS e JavaScript simples.
- Sem framework, servidor próprio ou base de dados.
- Dados inteiramente simulados.
- PWA com service worker e manifesto.
- Publicação através da Netlify.

## Ficheiros recuperados
O ZIP de deploy fornecido contém:
- `site/index.html`
- `site/app/index.html`
- `site/assets/sxmap.js`
- `site/assets/sxmap.css`
- `site/app/sw.js`
- `site/app/manifest.webmanifest`
- `site/404.html`
- `site/_headers`
- recursos em `site/assets/`, incluindo imagens, ícones e tipos de letra
- `site/LEIA-ME.txt`

Os ficheiros foram extraídos para `APP/site/` sem edição. Ver `APP/site/RECOVERY-NOTES.md`.

## Ficheiro em falta
`netlify.toml` não está incluído no ZIP recebido. Não foi criado um substituto.

## Limites do protótipo
- Todos os dados são simulados.
- O modelo de propagação é demonstrativo e não foi validado com dados reais.
- O reporte é demonstrativo e não envia ocorrências reais.
- Não há integração operacional real documentada.

## Próxima verificação
Comparar, quando disponível, este conteúdo publicado com a pasta de desenvolvimento original. Confirmar também se existe `netlify.toml` noutro local.
