# PRODUCT PRINCIPLES

Este documento é referência de produto. Ele não é autoridade suficiente, isoladamente, para criar arquitetura, model, rota, serviço ou implementação.

Capacidades desejadas não significam capacidades ausentes. Antes de criar algo novo, o agente deve procurar implementação existente. Quando houver implementação existente, a preferência é auditar, consolidar, adaptar ou substituir mediante decisão explícita.

Em matérias arquiteturais, legado e governança de agentes, este documento é subordinado a:
- `DECISIONS.md`;
- `PROJECT_BIBLE.md`;
- `CANONICAL_PATHS.md`;
- `LEGACY_REGISTER.md`;
- `AGENT_OPERATING_RULES.md`.

Nenhuma capacidade descrita aqui autoriza greenfield por si só.

## Prioridades de produto

### 1. Painel "Hoje"
Deve priorizar:
- leads sem retorno;
- visitas próximas;
- propostas abertas;
- proprietários sem atualização;
- oportunidades novas;
- tarefas vencidas;
- imóveis com pendências;
- integrações com erro.

### 2. Timeline única
Cliente e imóvel devem ter histórico unificado de:
- mensagens;
- tarefas;
- visitas;
- documentos;
- propostas;
- mudanças de status;
- observações;
- origem.

### 3. Qualidade de cadastro
O sistema deve identificar:
- imóvel sem fotos;
- preço ausente;
- localização incompleta;
- proprietário sem vínculo;
- documentação faltante;
- contato sem telefone;
- preferência incompleta.

### 4. Matching bidirecional e explicável
- cliente novo -> imóveis compatíveis;
- imóvel novo -> clientes compatíveis;
- sempre mostrar motivo do match;
- respeitar rejeições e “não mostrar novamente”.

### 5. Captação como fluxo
Sugestão de etapas:
`oportunidade -> contato -> interesse -> visita ao imóvel -> autorização -> documentação -> publicação`

### 6. Proposta e contraproposta
Registrar:
- valor;
- condições;
- validade;
- contraproposta;
- status;
- histórico.

### 7. Comissão simples
Registrar:
- comissão prevista;
- comissão realizada;
- parceiro/co-corretor, quando houver;
- data/status de recebimento.

Sem virar ERP financeiro.

### 8. Feedback pós-visita
Estruturar:
- gostou/não gostou;
- preço;
- localização;
- planta;
- conservação;
- objeções;
- interesse;
- próximo passo.

### 9. Busca global
Uma caixa deve localizar:
- pessoa;
- telefone;
- endereço;
- código do imóvel;
- proprietário;
- negócio;
- documento.

### 10. Mobile-first
Ações críticas devem funcionar muito bem no celular:
- registrar nota;
- criar tarefa;
- marcar visita;
- tirar/anexar fotos;
- abrir WhatsApp;
- alterar status.

## Recomendações de evolução

### Radar de carteira
Mostrar:
- imóveis frios;
- imóveis com aumento de interesse;
- imóveis sem atualização;
- imóveis com preço possivelmente desalinhado;
- captações que precisam de ação.

### Segmentos/listas inteligentes
Exemplos:
- leads sem contato há 7 dias;
- clientes com match novo;
- proprietários sem retorno;
- imóveis sem atividade;
- negócios sem próxima ação.

### Caixa de revisão
Centralizar:
- sugestões de IA;
- duplicatas;
- conflitos;
- oportunidades externas;
- dados incompletos;
- inconsistências.

### Revisão semanal
Mostrar:
- leads esquecidos;
- deals sem próxima ação;
- imóveis parados;
- documentos vencendo;
- oportunidades reativáveis.

### Centro de exceções
Mostrar:
- WhatsApp falhou;
- webhook falhou;
- documento não gerou;
- integração expirou;
- duplicata suspeita;
- cadastro crítico incompleto.

### Controle de tempo de resposta
Acompanhar:
- lead novo sem resposta;
- mensagem importante sem retorno;
- proposta perto de vencer.

### Context pack
Ao abrir cliente/imóvel:
- resumo curto;
- últimas interações;
- preferências;
- pendências;
- riscos;
- próximos passos.

### Comparáveis
Sem “AVM mágico”.
Usar:
- preço/m²;
- imóveis semelhantes;
- histórico de preço;
- comparáveis manuais.

### Geolocalização
Incluir:
- mapa;
- raio de busca;
- áreas de interesse;
- proximidade;
- coordenadas;
- rural com polígono/perímetro quando necessário.

### Trilha por tipo de operação
Venda, locação, comercial, terreno e rural podem ter:
- etapas;
- campos;
- checklists;
- documentos;
- automações específicas.

## UX

Ações principais em no máximo 2 cliques sempre que possível.

Ao abrir cliente:
- WhatsApp;
- tarefa;
- sugerir imóvel;
- marcar visita;
- feedback.

Ao abrir imóvel:
- interessados;
- publicar;
- ficha;
- proposta;
- falar com proprietário.
