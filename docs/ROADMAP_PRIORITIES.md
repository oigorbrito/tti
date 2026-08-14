# ROADMAP PRIORITIES

Este roadmap não é greenfield. O JPP atual já possui implementações reais ou parciais de CRM, imóveis, matching, WhatsApp, hunting, documentos, visitas, portal e várias superfícies legadas.

Prioridade significa: auditar, consolidar, validar, simplificar, reaproveitar, podar ou substituir gradualmente. Não reconstruir capacidade existente sem evidência e decisão explícita.

## Agora — fundação

- consolidar documentação;
- preparar reforço de `AGENTS.md` depois da revisão final;
- criar ou consolidar harness mínimo;
- manter `CompanyAccount` default escondido;
- esconder superfície SaaS;
- consolidar `CrmProperty` como caminho canônico;
- identificar entradas ativas para legado `Project/Unit` e `/projeler`;
- registrar dívida ativa sem iniciar refatoração automática.

## Fase 1 — núcleo operacional existente

- auditar e consolidar imóveis em `CrmProperty`;
- validar fotos/mídia existentes;
- consolidar status, `listingType` e publicação sem criar `Listing` físico;
- alinhar portal público ao caminho `CrmProperty -> publicação -> lead`;
- podar ou isolar `/projeler`, `Project` e `Unit`;
- validar busca/filtros existentes;
- consolidar captura pública de lead;
- validar WhatsApp outbox/inbound;
- validar contatos, tarefas e timeline/atividades.

## Fase 2 — CRM imobiliário

- consolidar proprietários como papel de negócio de `CrmContact`;
- validar preferências já existentes e lacunas;
- auditar `CrmMatch` e consolidar matching bidirecional/explicável;
- validar pipeline/deals existentes;
- consolidar visitas sobre `AppointmentRequest`/`ViewingWorkflow`;
- validar feedback pós-visita e outcomes;
- consolidar proposta/contraproposta em documentos/deals sem criar ERP;
- validar Document Center;
- mapear comissão simples sem contabilidade recorrente;
- registrar motivos de perda quando já houver suporte ou lacuna clara.

## Fase 3 — prospecção

- auditar Hunting v2 e `HuntedListing`;
- consolidar deduplicação;
- preservar qualificação humana antes de converter oportunidade externa em CRM;
- validar evidência/origem;
- consolidar conversão controlada para `CrmContact`/CRM;
- validar LGPD/opt-out e política de contato;
- revisar score explicável.

## Fase 4 — produtividade

- reaproveitar dados existentes para painel Hoje;
- consolidar listas inteligentes;
- validar radar de carteira;
- introduzir revisão semanal apenas depois dos fluxos base;
- consolidar centro de exceções para WhatsApp, documentos, hunting e portal;
- validar alertas de inconsistência;
- avaliar reativação de oportunidades;
- avaliar segmentos salvos.

## Fase 5 — IA assistiva

- auditar superfícies atuais de IA;
- manter IA desligável;
- consolidar resumo e context pack;
- validar briefing pré-visita;
- usar sugestão de próxima ação apenas com guardrails;
- validar extração de dados;
- consolidar descrição de imóvel sem inventar fatos;
- validar intenção/objeções e perguntas faltantes.

IA nunca deve ser fundação do sistema.

## Mais tarde

- comparáveis;
- mapa/raio;
- portal simples do proprietário;
- shortlist compartilhável;
- publicação multicanal;
- playbooks por tipo de operação;
- rural avançado;
- co-decisores;
- múltiplos proprietários;
- exclusividade/autorização;
- pós-negócio.

## Não construir agora

- SaaS multiempresa;
- billing;
- gestão de imobiliárias;
- ERP completo;
- marketplace;
- website factory;
- ad platform;
- estúdio;
- partner network;
- automação autônoma de alto risco.

Superfícies existentes como studio, marketing, partner network e website factory podem receber apenas correções de compatibilidade ou poda segura enquanto não houver decisão específica.

## Possibilidade futura — administração de locação

Não construir agora.

Se houver necessidade real no futuro, estudar módulo separado para:
- contratos recorrentes;
- cobrança;
- repasses;
- inadimplência;
- reajustes;
- manutenção;
- renovações;
- garantias.

A entrada desse módulo deve ocorrer sem contaminar o núcleo de intermediação com complexidade de ERP antes da hora.

Não criar cobrança, repasses, inadimplência, manutenção locatícia ou contabilidade recorrente dentro de `CrmDeal`, `CrmTask` ou outros modelos existentes nesta fase.
