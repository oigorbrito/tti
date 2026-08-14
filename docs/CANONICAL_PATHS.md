# CANONICAL PATHS

Este arquivo define quais entidades e fluxos são canônicos. Agentes devem consultar este documento antes de criar novos modelos, rotas ou serviços.

## Current reality vs canonical direction

- O checkout atual do JPP é a fonte factual do que existe.
- Este documento define a direção canônica para convergência.
- Divergências devem ser registradas como dívida herdada ativa ou transição.
- Documentação não autoriza automaticamente remoção, migration ou refatoração.
- Antes de criar algo novo, procurar implementação existente e decidir entre `KEEP`, `CONSOLIDATE`, `ADAPT`, `REPLACE` ou `REMOVE`.

| Domínio | Caminho canônico | Observação |
|---|---|---|
| Imóveis | `CrmProperty` | Não expandir `Project/Unit` |
| Oferta comercial | direção futura `Listing` | Separação conceitual agora; não criar model/tabela/rota `Listing` sem nova decisão arquitetural |
| Clientes/contatos | `CrmContact` | Proprietário é papel de negócio do contato |
| Negócios | `CrmDeal` | Pipeline comercial |
| Tarefas | `CrmTask` | Próximas ações e follow-up |
| Matching | `CrmMatch` | Cliente x imóvel |
| Prospecção | Hunting v2 / `HuntedListing` | Oportunidade antes de Lead |
| Documentos | Document Center | PDF/DOCX/auditoria |
| WhatsApp | `company-whatsapp` + outbox + inbound | Canal, não domínio |
| Portal | publicação de `CrmProperty` | Não usar `Project/Unit` |
| Conta interna | `CompanyAccount` default | Representa uma única operação |
| Usuário principal | `OWNER` | Inicialmente único |
| Colaboradores futuros | `CompanyMember` | Preservar; esconder UX complexa hoje |

## Fluxos dourados

1. Lead entra -> `CrmContact`
2. Cliente qualificado -> preferências
3. Match -> `CrmMatch`
4. Visita -> tarefa/workflow
5. Proposta -> deal/documento
6. Imóvel publicado -> portal
7. Hunting -> oportunidade -> revisão -> CRM

## Regras de evolução

- Uma operação, potencialmente poucos usuários internos.
- Não transformar `CompanyAccount` em produto multiempresa visível.
- Não remover `CompanyMember` nesta fase.
- `Property != Listing` conceitualmente.
- Não forçar nem iniciar migração física para `Listing` antes de nova decisão arquitetural formal.
- Administração mensal de locação é possibilidade futura, não escopo atual.

## Legado que não deve receber novas features

- `Project`
- `Unit`
- `/projeler`
- platform admin
- billing/assinaturas
- partner network
- studio
- marketing avançado
- website factory

## Legado ativo conhecido

Estas superfícies existem no checkout atual e podem estar visíveis ou parcialmente funcionais. A existência delas não as torna canônicas.

| Superfície | Estado | Direção |
|---|---|---|
| `Project` | ativo herdado | sem expansão; substituir gradualmente por `CrmProperty` quando houver plano |
| `Unit` | ativo herdado | sem expansão; manter apenas compatibilidade |
| `/projeler` | ativo herdado | não expandir; migrar portal público para publicação de `CrmProperty` |
| `/fabrika/studyo` | legado visível | não expandir sem decisão específica |
| `/fabrika/pazarlamaci` | legado/transicional visível | não expandir marketing avançado sem decisão específica |
| `/fabrika/yazilimci` | website factory/developer workspace visível | não expandir sem decisão específica |
| `/fabrika/partnerler` | partner network visível | não expandir sem decisão específica |
| `platform-admin` | administração SaaS visível/interna | não tornar parte da experiência do corretor |
