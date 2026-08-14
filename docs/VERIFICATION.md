# VERIFICATION / HARNESS

## Objetivo

Distinguir:
- erro pré-existente;
- regressão introduzida;
- falha de ambiente;
- falha de integração.

## Gates mínimos por tipo de mudança

### Docs-only / read-only
- verificar `git status`;
- revisar diff documental;
- não exigir build/test/lint de código quando nenhum código foi alterado, salvo pedido explícito ou razão técnica concreta;
- confirmar explicitamente que `CODE_CHANGED = NO` e `SCHEMA_CHANGED = NO` quando aplicável.

### UI-only
- `git diff --check`
- lint apenas dos arquivos alterados
- smoke manual do fluxo visual afetado

### Business logic
- gates de UI, se aplicável
- testes do serviço/regra afetada
- teste do happy path
- teste de uma falha relevante

### Integration
- teste de contrato/adaptador
- fila/inbox/outbox quando aplicável
- comportamento com integração indisponível

### Database/schema
- plano de impacto
- migration explícita
- compatibilidade de dados existentes
- teste em banco de desenvolvimento
- não usar reset destrutivo sem autorização explícita

### Auth/session/proxy
- plano antes da alteração
- lista de rotas impactadas
- smoke de login/sessão
- smoke de APIs protegidas
- validar logout/expiração quando aplicável

## Golden flows a proteger

1. criar/receber lead;
2. qualificar contato;
3. cadastrar imóvel;
4. criar match;
5. marcar visita;
6. registrar feedback;
7. criar/mover deal;
8. criar proposta;
9. publicar imóvel;
10. enfileirar/enviar WhatsApp;
11. hunting -> oportunidade -> conversão.

## Dívida atual observada

- lint global possui erros pré-existentes;
- não existe script `npm run typecheck`;
- validações devem evitar tratar dívida herdada como regressão.

## Recomendação futura

Criar:
- `npm run verify`
- `npm run verify:changed`
- `npm run verify:crm`
- `npm run verify:portal`
- `npm run verify:hunting`

Não implementar estes scripts sem antes inspecionar os scripts e ferramentas já existentes.
