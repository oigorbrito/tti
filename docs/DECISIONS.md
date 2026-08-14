# DECISIONS — atualização de produto

## 2026-08-13 — Current reality vs canonical direction
Decidido que o JPP atual é a realidade factual e a documentação canônica é a direção de convergência.

Consequências:
- divergências entre código e documentação devem ser registradas como dívida herdada ativa ou transição;
- documentação não autoriza automaticamente remoção, migration ou refatoração;
- antes de criar algo novo, procurar implementação existente e decidir entre `KEEP`, `CONSOLIDATE`, `ADAPT`, `REPLACE` ou `REMOVE`;
- módulos existentes como matching, WhatsApp, hunting, documentos e visitas devem ser avaliados, consolidados, reaproveitados ou podados antes de qualquer reconstrução.

## 2026-08-13 — Operação única com poucos usuários futuros
Decidido que o produto será centrado em uma única operação imobiliária, inicialmente usada pelo OWNER, mas preparada para poucos colaboradores internos no futuro.

Consequências:
- preservar `CompanyMember`;
- esconder multiempresa, billing e equipe complexa;
- não remover `CompanyAccount` agora;
- não transformar o produto em SaaS.
- preservar dependências internas de `CompanyMember` relacionadas a assignment, permissões, visitas, tarefas, disponibilidade e WhatsApp até análise específica.

## 2026-08-13 — Property x Listing
Decidida a separação conceitual entre imóvel físico e oferta comercial.

Consequências:
- `CrmProperty` permanece canônico na fase atual;
- nenhuma migração ampla de schema será feita agora apenas por esta separação;
- código novo deve preservar a possibilidade de criar `Listing` fisicamente no futuro;
- não criar model, tabela, rota ou domínio físico `Listing` sem nova decisão arquitetural formal.

## 2026-08-13 — Locação
Intermediação de locação faz parte do produto atual.

Administração recorrente de locação não faz parte do escopo atual, mas a arquitetura deve permitir um módulo futuro separado.

Consequências:
- usar primeiro o modelo existente para intermediação de locação;
- não criar agora cobrança, repasses, inadimplência, manutenção locatícia ou contabilidade recorrente dentro de `CrmDeal`, `CrmTask` ou outros modelos existentes.
