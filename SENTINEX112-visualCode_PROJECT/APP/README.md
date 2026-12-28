# APP
Código publicado do SENTINEX recuperado do ZIP de deploy da Netlify.

## Estrutura
- `site/index.html`: website principal.
- `site/app/index.html`: aplicação instalável com Início, Mapa e Reportar.
- `site/assets/sxmap.js`: lógica do mapa partilhado, zonas, previsão simulada de 48 horas, propagação demonstrativa e drone.
- `site/assets/sxmap.css`: estilos do mapa.
- `site/app/sw.js`: service worker e suporte offline.
- `site/app/manifest.webmanifest`: metadados da PWA.
- `site/404.html`: página de erro.
- `site/_headers`: cabeçalhos e regras de segurança/cache.
- `site/assets/`: imagens, ícones e tipos de letra.
- `site/LEIA-ME.txt`: instruções incluídas no ZIP recebido.
- `site/RECOVERY-NOTES.md`: registo da recuperação e limitações.

## Stack confirmada
HTML, CSS e JavaScript nativos, sem framework, servidor próprio ou base de dados. Todos os dados são simulados.

## Configuração Netlify
O ZIP recebido não contém `netlify.toml`. Não foi inventado nem reconstruído. Se existir uma cópia no computador ou no repositório de origem, deve ser adicionada à raiz adequada após confirmação.

## Nota sobre a origem
Os ficheiros nesta pasta correspondem ao conteúdo do deploy descarregado da Netlify. Podem não ser idênticos à árvore de desenvolvimento original.
