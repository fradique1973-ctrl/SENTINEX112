# SENTINEX
**Plataforma digital integrada de protecção e vigilância territorial**  
Assinatura: **Ver antes. Agir a tempo.**

## Visão geral
O SENTINEX é uma plataforma digital composta por website e aplicação web instalável (PWA). A experiência organiza a informação por três perfis: Cidadão, Operacional e Comando.

## Arquitectura técnica
- HTML, CSS e JavaScript simples.
- Sem framework, servidor próprio ou base de dados.
- Dados inteiramente simulados.
- PWA com service worker e manifesto.
- Publicação através da Netlify.

A arquitectura existente deve ser preservada. Não migrar para uma framework sem decisão explícita.

## Estrutura do repositório
- `AGENTS.md`: instruções para Codex e outros agentes.
- `APP/`: aplicação e ficheiros de publicação.
- `DESIGN_SYSTEM/`: fundamentos visuais, componentes, padrões e recursos gráficos.
- `DOCS/`: documentação de produto, UX, arquitectura, decisões e testes.
- `REFERENCES/`: apresentação original, esquema de arquitectura e referências.

## Estrutura da aplicação
A implementação publicada está organizada em torno destes ficheiros:
- `site/index.html`: website, com CSS e JavaScript incluídos na página.
- `site/app/index.html`: aplicação instalável, com Início, Mapa e Reportar.
- `site/assets/sxmap.js`: mapa partilhado, zonas, previsão simulada de 48 horas, propagação demonstrativa e drone.
- `site/assets/sxmap.css`: estilos do mapa.
- `site/app/sw.js`: funcionamento offline e cache da PWA.
- `site/app/manifest.webmanifest`: nome, ícones e cores da aplicação instalada.
- `site/404.html`: página de erro.
- `site/_headers` e `netlify.toml`: cabeçalhos, cache, segurança e publicação.
- `site/assets/`: imagens, ícones e tipos de letra.

## Protótipos publicados
- Website: https://sentinex112.netlify.app/
- App: https://sentinex112.netlify.app/app/
- Mapa: https://sentinex112.netlify.app/assets/sxmap.js
- Estilos do mapa: https://sentinex112.netlify.app/assets/sxmap.css
- Service worker: https://sentinex112.netlify.app/app/sw.js

## Limite importante
As ligações públicas permitem consultar a versão publicada, mas não substituem a entrega dos ficheiros originais do projecto. O código-fonte completo ainda deve ser colocado em `APP/site/` para que esta estrutura seja autónoma e editável.

Todos os dados são simulados. O protótipo não deve ser utilizado para decisões operacionais ou como fonte de informação oficial.

## Princípios do produto
1. Informação ajustada ao perfil e à decisão a tomar.
2. Risco apresentado com cor e texto, nunca apenas através da cor.
3. Transparência da IA: factores e confiança devem ser visíveis.
4. A IA recomenda; a decisão operacional é humana.
5. Privacidade e permissões explícitas para acesso à localização.
6. Acessibilidade, foco visível, contraste AA e respeito pela preferência de movimento reduzido.

## Como trabalhar
1. Consultar `README.md` e `AGENTS.md`.
2. Consultar `DOCS/` antes de alterar requisitos ou fluxos.
3. Consultar `DESIGN_SYSTEM/` antes de alterar a interface.
4. Preservar a estrutura HTML/CSS/JavaScript existente.
5. Registar decisões relevantes em `DOCS/06_Decisions/`.

## Língua
Documentação e interface em português de Portugal, salvo indicação expressa em contrário.
