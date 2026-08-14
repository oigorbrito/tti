# PROJECT BIBLE — TTI

## 0. Current reality vs canonical direction

O checkout atual do JPP é a fonte factual do que existe hoje.

Esta documentação define a direção canônica para onde o produto deve convergir.

Quando código e documentação divergirem:
- registrar a divergência como dívida herdada ativa ou transição;
- não tratar a divergência como autorização automática para remover, migrar ou refatorar;
- antes de criar algo novo, procurar implementação existente e decidir entre `KEEP`, `CONSOLIDATE`, `ADAPT`, `REPLACE` ou `REMOVE`.

## 1. O que este projeto é

TTI é uma **plataforma de operação imobiliária pessoal, centrada em uma única operação**, inicialmente usada pelo corretor proprietário e preparada para, no futuro, receber poucos colaboradores internos.

Ela deve ajudar a operação a:

- captar oportunidades;
- organizar clientes e proprietários;
- organizar imóveis e anúncios;
- fazer follow-up;
- marcar visitas;
- combinar demanda com oferta;
- conduzir propostas e negócios;
- organizar documentos;
- operar WhatsApp;
- prospectar novas oportunidades;
- entender o que precisa de atenção hoje.

## 2. O que este projeto não é

TTI não deve evoluir para:

- SaaS multiempresa visível;
- plataforma para vender contas a várias imobiliárias;
- sistema de administração de imobiliárias;
- ERP imobiliário genérico;
- plataforma nacional;
- construtora;
- administradora de condomínios;
- marketplace imobiliário;
- website factory;
- sistema de billing/assinaturas;
- plataforma de marketing/agência;
- estúdio de vídeo/imagem;
- partner network;
- “gerente geral de IA” autônomo.

## 3. Modelo operacional

O produto representa **uma única operação imobiliária**.

No início:
- um usuário principal, `OWNER`.

No futuro:
- poucos colaboradores internos, como 1 ou 2 assistentes/corretores;
- todos trabalham dentro da mesma operação;
- clientes, imóveis, tarefas e negócios continuam pertencendo à mesma base operacional.

Papéis futuros podem ser simples:
- `OWNER`: acesso total;
- `AGENT`: corretor colaborador;
- `ASSISTANT`: apoio operacional com restrições adequadas.

`ASSISTANT` é um papel de negócio futuro, não um enum, model ou rota autorizado. Enquanto não houver decisão arquitetural específica, usar os papéis existentes no JPP (`OWNER`, `MANAGER`, `AGENT`, `VIEWER` no schema; `OWNER`/`EMPLOYEE` na sessão) quando for necessário representar usuários internos.

Não criar agora um sistema complexo de permissões.

## 4. Single-operation, não necessariamente single-user

O projeto herdado usa `CompanyAccount` como agregado raiz e tenant key.

Decisão atual:

- manter `CompanyAccount` internamente;
- usar uma conta operacional default;
- esconder multiempresa da experiência;
- operar inicialmente como `OWNER`;
- preservar `CompanyMember` como base futura para poucos colaboradores;
- não remover multitenancy do schema nesta fase;
- não expor billing, planos, tenancy ou gerenciamento corporativo no produto final.

`CompanyAccount` representa tecnicamente a operação, e não uma empresa SaaS comercializável.

`CompanyMember` deve ser preservado estruturalmente. A experiência inicial continua solo-first e não precisa expor UX complexa de equipe, mas tabelas, relações, assignment, permissões, visitas, tarefas, disponibilidade, WhatsApp e demais dependências internas não devem ser removidos sem análise específica.

## 5. Objetivo central

> Reduzir trabalho mental e operacional do corretor, melhorando captura, qualificação, conversão e operação.

Toda nova feature precisa melhorar pelo menos uma destas quatro áreas:

1. captura;
2. qualificação;
3. conversão;
4. operação.

Se não melhorar nenhuma delas, deve ir para backlog.

## 6. Modelo operacional desejado

O sistema deve responder, de forma simples:

- Quem eu preciso atender agora?
- Qual imóvel precisa de atenção?
- Qual negócio está mais perto de avançar?
- O que mudou desde a última vez?
- O que está parado, vencido ou inconsistente?

## 7. Entidades canônicas

### CrmProperty
Representa o imóvel canônico no back-office.

### Property x Listing

**Separação conceitual obrigatória; separação física pode ser adiada.**

`Property` representa o imóvel físico:
- endereço;
- área;
- quartos;
- banheiros;
- vagas;
- características;
- localização;
- dados físicos/documentais.

`Listing` representa a oferta comercial:
- venda ou locação;
- preço anunciado;
- período de publicação;
- status;
- canais;
- histórico de oferta.

Um mesmo imóvel pode, ao longo do tempo:
- ser anunciado por preços diferentes;
- sair e voltar ao mercado;
- ter oferta de venda e locação;
- mudar canais de publicação.

Decisão para a fase atual:
- `CrmProperty` continua sendo o modelo canônico;
- `listingType` e mecanismos existentes podem continuar temporariamente;
- não fazer grande refatoração de schema só para separar `Property` e `Listing` agora;
- não criar model, tabela, rota ou domínio físico `Listing` sem nova decisão arquitetural formal;
- qualquer código novo deve evitar tornar essa separação futura impossível;
- a separação física será avaliada quando houver necessidade real de múltiplas ofertas, histórico de anúncio ou publicação multicanal.

### CrmContact
Representa pessoas do relacionamento comercial:
- comprador;
- locatário;
- proprietário;
- investidor;
- contato comercial.

### CrmDeal
Representa a oportunidade comercial em andamento.

### CrmTask
Representa follow-up, ligação, reunião, visita, documento e outras próximas ações.

### CrmMatch
Relaciona cliente e imóvel.

### HuntedListing / Opportunity
Representa oportunidade externa de prospecção.

**Opportunity != Lead.**

Uma oportunidade externa só deve virar Lead/CrmContact depois de revisão/qualificação humana.

## 8. Proprietários e múltiplas relações

Proprietário é um papel de negócio de `CrmContact`.

A arquitetura futura deve permitir:
- um proprietário ligado a vários imóveis;
- um imóvel com mais de um proprietário;
- procurador/representante;
- casal/sócios/co-decisores.

Não é necessário implementar toda essa flexibilidade imediatamente, mas não bloquear o modelo futuro.

## 9. Locação

### Escopo atual
TTI cobre **intermediação de locação**:
- captação;
- divulgação;
- atendimento;
- qualificação;
- visitas;
- proposta;
- documentos;
- fechamento.

Este escopo deve usar primeiro o modelo existente, como `CrmProperty`, `listingType`, `CrmDeal`, `CrmTask`, visitas/workflows e documentos, sem criar administração recorrente por dentro do núcleo.

### Fora do escopo atual
Administração recorrente de locação não deve ser construída agora.

Isso inclui, por exemplo:
- cobrança mensal;
- repasse ao proprietário;
- inadimplência;
- reajustes recorrentes;
- manutenção;
- gestão financeira mensal.

Não criar agora cobrança, repasses, inadimplência, manutenção locatícia, contabilidade recorrente ou rotinas financeiras mensais dentro de `CrmDeal`, `CrmTask` ou outros modelos existentes.

### Direção futura
A arquitetura não deve impedir que um módulo de administração de locação seja adicionado futuramente.

Caso isso aconteça, ele deve ser tratado como módulo posterior, separado do núcleo de intermediação, para evitar transformar o produto atual em ERP prematuramente.

## 10. Portal público

O portal público deve convergir para:

`CrmProperty -> publicação -> portal -> lead CRM -> WhatsApp/visita -> deal -> proposta/documento`

Não deve existir um segundo modelo paralelo de imóvel.

O JPP atual ainda possui superfícies herdadas baseadas em `Project`/`Unit` e `/projeler`. Elas são realidade factual ativa, mas não são caminho canônico e não devem receber expansão sem decisão específica.

## 11. Princípio de simplicidade

Não automatizar processo que ainda não está padronizado.

Ordem:

1. tornar o fluxo claro;
2. torná-lo repetível;
3. automatizar;
4. só depois adicionar IA.

## 12. Regra de arquitetura

> Nenhuma nova feature pode criar uma segunda fonte de verdade para cliente, imóvel ou negócio.

> Toda entrada externa deve virar registro/evento interno antes de disparar ação.

> Integrações externas devem ser substituíveis sem reescrever o domínio.

## 13. IA

IA é camada opcional e assistiva.

Se a IA for desligada, CRM, imóveis, visitas, WhatsApp, documentos, prospecção e portal devem continuar funcionando.

A IA pode:
- resumir;
- classificar;
- sugerir;
- redigir;
- extrair dados;
- detectar intenção/objeções;
- gerar perguntas faltantes.

A IA não deve ser fonte de verdade e não deve agir externamente sem guardrails.

## 14. Filosofia de evolução

O objetivo não é “limpar o JPP” de uma vez.

O objetivo é **domesticar o JPP**:

1. esconder superfície SaaS;
2. preservar núcleo funcional;
3. consolidar caminhos canônicos;
4. remover legado isolado;
5. simplificar dependências;
6. só então mexer em schema estrutural.
