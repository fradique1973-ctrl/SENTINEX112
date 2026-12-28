# AGENTS.md | SENTINEX

Instruções para Codex e outros agentes de IA que trabalhem neste projecto.

## 1. Contexto
SENTINEX é uma plataforma digital de protecção e vigilância territorial, composta por website e aplicação web instalável (PWA), organizada para os perfis Cidadão, Operacional e Comando.

## 2. Arquitectura técnica confirmada
- HTML, CSS e JavaScript simples, sem framework.
- Sem servidor próprio e sem base de dados.
- Todos os dados são simulados.
- Publicação e alojamento através da Netlify.
- A aplicação utiliza um service worker e um manifesto PWA.
- O mapa de risco é partilhado entre as experiências e está implementado em `site/assets/sxmap.js` e `site/assets/sxmap.css`.

Não introduzir frameworks, serviços backend, bases de dados ou dependências sem pedido e aprovação explícitos.

## 3. Regras obrigatórias
- Antes de agir, ler `README.md` e os README da área em que vais trabalhar.
- Não inventar requisitos, dados, integrações, tecnologias, endpoints ou comportamentos.
- Distinguir factos documentados, hipóteses e decisões por tomar.
- Não substituir nem apagar materiais de origem. Criar cópias de trabalho ou versões derivadas identificadas.
- Preservar a identidade visual e as regras do `DESIGN_SYSTEM/`.
- Usar português de Portugal nos textos de interface e documentação.
- Manter consistência entre website e aplicação móvel, respeitando as necessidades de cada perfil.

## 4. Segurança e limites do protótipo
- Todos os dados são simulados.
- O modelo de propagação é demonstrativo e não foi validado com dados reais.
- Nunca apresentar previsões simuladas como informação oficial ou operacional.
- A IA recomenda; o comando decide.
- Não afirmar que existe ligação real a sensores, drones, autoridades, sistemas de emergência ou dados em tempo real sem prova técnica.
- O reporte de ocorrências é demonstrativo e não envia reportes reais.
- Não simular chamadas ou contactos reais sem implementação validada.

## 5. UX e conteúdo
- Respeitar os perfis Cidadão, Operacional e Comando.
- Aplicar a regra de conteúdo `Facto → Impacto → Acção`.
- Usar linguagem clara, precisa, vigilante, determinada e tranquilizadora, sem alarmismo.
- Uma acção principal por ecrã.
- O risco deve ser indicado por cor e texto.
- A localização só pode ser obtida após permissão explícita do utilizador.

## 6. Design System
- Cor de marca: Ember Orange `#FF6A00`.
- Fundos: Void Black `#080A0B`; cartões: Charcoal `#15191B`.
- Apoio: Steel `#30383B`; texto: branco quente `#F4F1EE`.
- Cores de risco: Baixo `#35C28B`; Moderado `#F2D14B`; Elevado `#FF9A1F`; Extremo `#F0384B`.
- Tipografia: Space Grotesk para títulos e IBM Plex Sans para interface, dados e texto.
- Space GPT é exclusiva do logótipo.
- Não distorcer nem alterar as versões oficiais do logótipo.
- Respeitar contraste AA, foco visível e preferência por movimento reduzido.

## 7. Código e qualidade
- Manter HTML, CSS e JavaScript nativos.
- Não adicionar bibliotecas ou dependências sem justificação e aprovação.
- Separar código, estilos e dados quando isso melhorar a manutenção sem alterar o comportamento existente.
- Preservar compatibilidade entre website, app instalável e service worker.
- Ao alterar ficheiros da PWA, verificar o manifesto, os caminhos dos recursos e a estratégia de cache.
- Não incluir chaves, credenciais, tokens ou dados pessoais.
- Não afirmar que algo foi testado, publicado ou está funcional sem o verificar.

## 8. Organização
- `APP/site/`: raiz publicável do site e da app.
- `APP/site/app/`: aplicação instalável, service worker e manifesto.
- `APP/site/assets/`: recursos partilhados, mapa, estilos, imagens, ícones e tipos de letra.
- `APP/config/`: configurações de publicação e ambiente, quando aplicável.
- `DESIGN_SYSTEM/`: fundamentos, componentes, padrões e recursos visuais.
- `DOCS/`: especificações, pesquisa, arquitectura, decisões e testes.
- `REFERENCES/`: materiais de origem e fontes externas.

## 9. Registo de decisões
Decisões que alterem arquitectura, tecnologia, fluxos, dados ou identidade visual devem ser registadas em `DOCS/06_Decisions/`, com data, contexto, opções consideradas e decisão aprovada.
