# AGENT OPERATING RULES

Estas regras devem ser incorporadas ao `AGENTS.md` do repositório principal somente depois da revisão final de adoção canônica.

## Autoridade

Antes de implementar:
1. ler `AGENTS.md`;
2. ler `docs/PROJECT_BIBLE.md`;
3. ler `docs/CANONICAL_PATHS.md`;
4. verificar `docs/LEGACY_REGISTER.md`.

Se a tarefa conflitar com estes documentos, parar e reportar.

Enquanto `AGENTS.md` ainda não apontar para estes documentos, eles representam uma proposta de governança documental, não autoridade operacional oficial.

## Current reality vs canonical direction

- O checkout atual é a fonte factual do que existe.
- Os documentos canônicos definem a direção de convergência.
- Divergência entre código e documentação deve ser registrada como dívida/transição.
- Documentação não autoriza automaticamente remoção, migration ou refatoração.
- Antes de criar algo novo, procurar implementação existente e decidir entre `KEEP`, `CONSOLIDATE`, `ADAPT`, `REPLACE` ou `REMOVE`.

## Regra 1 — antes de criar, procurar

Antes de criar:
- arquivo;
- função;
- entidade;
- rota;
- componente;
- serviço;

procurar implementação existente ou parcial.

Se matching, WhatsApp, hunting, documentos, visitas ou CRM já tiverem implementação parcial, avaliar/consolidar antes de reconstruir.

## Regra 2 — menor diff

Preferir:
- editar sobre reescrever;
- reutilizar sobre duplicar;
- esconder sobre remover estruturalmente, quando em fase de transição;
- mudança localizada sobre refatoração ampla.

## Regra 2.1 — isolamento de unidade e WIP protegido

Unrelated WIP is protected state, not cleanup scope.

Antes de qualquer alteração, inspecionar `git status` e identificar arquivos já modificados ou não rastreados.

Agentes devem:
- preservar modificações não relacionadas já existentes no worktree;
- não reverter, formatar, editar ou limpar WIP fora da unidade autorizada;
- não assumir que working tree sujo significa autorização para normalizar o repositório;
- parar/fail-closed se a unidade atual conflitar com WIP existente, em vez de sobrescrever trabalho;
- fazer staging seletivo apenas dos arquivos pertencentes à unidade autorizada;
- nunca usar `git add .`, `git add -A` ou equivalente amplo quando houver WIP não relacionado;
- não incluir arquivos incidentais no commit;
- não fazer commit sem autorização explícita da unidade de trabalho.

## Regra 3 — não criar fonte paralela

Nunca criar segundo modelo equivalente a:
- imóvel;
- contato;
- deal;
- tarefa;
- match.

Sem justificativa arquitetural explícita.

## Regra 4 — legado

Não expandir:
- `Project/Unit`;
- `/projeler`;
- platform admin;
- partner network;
- studio;
- marketing avançado;
- website factory;
- billing.

## Regra 5 — mudanças de alto risco

Antes de alterar:
- schema;
- auth;
- sessão;
- proxy;
- publicação;
- WhatsApp;
- hunting;
- documentos;

entregar:
- plano;
- arquivos impactados;
- riscos;
- testes.

## Regra 6 — complexity budget

Se uma mudança aparentemente simples exigir:
- muitos arquivos;
- novo serviço;
- nova entidade;
- nova camada;

parar e explicar antes de implementar.

## Regra 7 — referências externas

`references/` é somente consulta.

Nunca:
- implementar diretamente em `references/`;
- tratar referência como arquitetura canônica;
- copiar arquitetura inteira;
- fundir projetos cegamente.

Em conflito:
`docs/` vence `references/`.

## Regra 8 — erros

Separar sempre:
- regressão da mudança;
- erro pré-existente;
- erro de ambiente;
- erro de serviço externo.

## Regra 9 — IA

IA não pode criar fato.
IA pode sugerir; dado crítico precisa de confirmação.

## Regra 10 — automação

Toda ação automática deve ser auditável.

## Regra 11 — sem satélite

Se uma feature não melhora captura, qualificação, conversão ou operação, não construir sem justificativa explícita.
