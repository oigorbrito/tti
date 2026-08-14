# FEATURE LIFECYCLE

Todo módulo/feature deve ter um estado:

O estado deve refletir o checkout real e a direção canônica. Se houver divergência, tratar como transição ou dívida herdada ativa, não como autorização automática para refatorar.

## CORE
Essencial e canônico.

Pode receber:
- correções;
- melhorias;
- novas funcionalidades coerentes.

## EXPERIMENTAL
Pode mudar ou ser removido.

Deve:
- estar atrás de feature flag quando possível;
- ter escopo claro;
- não virar dependência obrigatória do CORE sem decisão explícita.

## TRANSITIONAL
Necessário temporariamente por compatibilidade.

Pode ser mantido, mas a direção é substituição/simplificação.

## KEEP
Capacidade existente útil para a operação atual.

Pode receber manutenção e consolidação, mas expansão exige alinhamento com o núcleo.

## CONSOLIDATE
Implementação existente ou parcial que deve ser auditada, reaproveitada, simplificada ou podada antes de receber feature nova.

## FUTURE
Conceito ou direção possível, sem autorização para model, rota, enum ou subsistema agora.

## PENDING
Evidência insuficiente ou decisão ainda não tomada.

Não expandir até classificar.

## LEGACY
Não deve receber feature nova.

Somente:
- correções mínimas;
- compatibilidade;
- remoção gradual.

## REMOVED
Não deve ser referenciado ou reintroduzido.

## Regra para agentes

Se um agente encontrar código `LEGACY` ou `TRANSITIONAL`, deve:
1. verificar o caminho canônico;
2. evitar expandir o legado;
3. reportar se a tarefa aparentemente exige crescer o legado.

Antes de criar algo novo, procurar implementação existente e decidir entre `KEEP`, `CONSOLIDATE`, `ADAPT`, `REPLACE` ou `REMOVE`.
