# LEGACY REGISTER

Este arquivo deve ser atualizado sempre que uma área herdada for classificada.

## Current reality vs canonical direction

O checkout atual é a fonte factual do que existe. Este registro define como cada superfície deve ser tratada na convergência do produto.

Uma divergência entre código e direção canônica deve ser tratada como dívida/transição. Ela não autoriza remoção, migration ou refatoração automática.

Estados usados:
- `CORE`: núcleo canônico.
- `KEEP`: manter como capacidade útil, sem necessariamente expandir.
- `CONSOLIDATE`: existe e deve ser auditado/consolidado antes de evoluir.
- `TRANSITIONAL`: necessário por compatibilidade ou transição.
- `LEGACY`: não expandir; corrigir apenas compatibilidade até remover/isolar.
- `FUTURE`: conceito futuro, sem implementação autorizada agora.
- `PENDING`: evidência insuficiente ou decisão de produto pendente.

| Módulo | Estado | Direção |
|---|---|---|
| Platform Admin | LEGACY | legacy product surface; não expor/expandir como experiência SaaS; preservar dependências infra transicionais até análise específica |
| Multiempresa visível | LEGACY | manter internamente como conta default |
| Billing/assinaturas | LEGACY | esconder; remover gates depois |
| CompanyMember/equipe | TRANSITIONAL | manter estrutura, assignment, permissões, visitas, tarefas, disponibilidade e WhatsApp; esconder UX complexa |
| Project | LEGACY | ativo herdado; não expandir; substituir por `CrmProperty` com plano |
| Unit | LEGACY | ativo herdado; não expandir; manter compatibilidade |
| `/projeler` | LEGACY | ativo herdado; não expandir; candidato a substituição gradual por portal de `CrmProperty` |
| Partner Network (`/fabrika/partnerler`) | LEGACY | visível no JPP; não expandir sem decisão específica |
| Studio vídeo/imagem (`/fabrika/studyo`) | LEGACY | visível no JPP; remover/isolar ou podar depois de análise |
| Marketing avançado (`/fabrika/pazarlamaci`) | TRANSITIONAL | visível no JPP; consolidar apenas se apoiar publicação/conversão do núcleo |
| Website Factory (`/fabrika/yazilimci`, `WebsiteIntegration`, `DeveloperWorkspace`) | TRANSITIONAL | substituir por configuração simples de site; não expandir factory |
| Digital General Manager | TRANSITIONAL | reduzir papel; não centralizar o produto |
| DeveloperWorkspace | TRANSITIONAL | substituir gradualmente por PublicSiteConfig |
| CrmProperty | CORE | manter/evoluir |
| CrmContact | CORE | manter/evoluir |
| CrmDeal | CORE | manter/evoluir |
| CrmTask | CORE | manter/evoluir |
| CrmMatch | CORE | manter/evoluir |
| Document Center | CORE | manter/evoluir |
| Hunting v2 | CORE | manter/evoluir |
| WhatsApp outbox/inbound | CORE | manter; desacoplar quando possível |
| AuthorizedPool | PENDING | existe no JPP; classificar antes de expandir |
| DeedTrackingCase | KEEP | manter se apoiar documentos/fechamento; não virar cartório/ERP |
| Google Calendar | KEEP | integração útil para visitas/tarefas; deve ser substituível |
| WebsiteIntegration | TRANSITIONAL | existe como entrega/factory; convergir para portal/configuração simples |
| CompanySettings | KEEP | manter configurações operacionais; esconder complexidade de equipe quando solo-first |
| AppointmentRequest | CORE | visitas/appointments são núcleo operacional |
| ViewingWorkflow | CORE | workflow de visitas é núcleo operacional, mas automações devem seguir política de IA/automação |

## Gates herdados conhecidos

Remover ou esconder UI de billing/assinatura não elimina dependências operacionais herdadas. Antes de declarar billing removido, auditar pelo menos:

- `src/proxy.ts`: sessão, `workspaceEnabled`, `subscriptionStatus`, `subscriptionEndsAt` e gate `+hunter`;
- `src/lib/company-accounts.ts`: criação/autenticação de `CompanyAccount`, `subscriptionStatus`, `subscriptionPlan`, `workspaceEnabled` e `isHunterEnabled`;
- `src/lib/company-members.ts`: autenticação e bloqueios de membros por assinatura/workspace;
- `src/lib/digital-manager/company-guard.ts`: bloqueios operacionais por status, assinatura e workspace.

Esses gates são dívida herdada ativa. Não removê-los sem plano de auth/session/proxy e validação dos fluxos protegidos.

## Platform Admin: product surface vs infrastructure dependency

`Platform Admin` não é caminho canônico de produto e não deve ser exposto ou expandido como experiência SaaS.

Ao mesmo tempo, APIs, serviços ou infraestrutura relacionados podem continuar necessários durante a transição. Em especial, rotas e serviços consumidos por `WebsiteIntegration`, website delivery ou outros fluxos `CORE`/`TRANSITIONAL` devem ser preservados até existir:

- unidade específica de remoção/substituição;
- inventário de consumidores;
- plano de desacoplamento;
- evidência de que o fluxo dependente ficou desacoplado.

Marcar uma superfície como `LEGACY` não autoriza remoção física automática.

## Superfícies legadas ainda visíveis

- `/fabrika/studyo`
- `/fabrika/pazarlamaci`
- `/fabrika/yazilimci`
- `/fabrika/partnerler`
- `/platform-admin` e APIs `src/app/api/platform-admin/*`
- website factory e integrações relacionadas a `WebsiteIntegration`

Regra: não expandir essas superfícies enquanto não houver decisão específica.

## Regra

Módulos `LEGACY`:
- não recebem feature nova;
- só recebem correção necessária para compatibilidade;
- qualquer expansão exige justificativa explícita.
