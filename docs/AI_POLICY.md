# AI POLICY

## Princípio

IA é **copiloto**, não piloto automático.

Esta política se aplica a todas as superfícies de IA e automação do checkout atual, não apenas a chat.

Inclui, quando presentes:
- studio;
- marketing;
- general manager;
- assistant;
- hunting/analyze;
- WhatsApp routing;
- geração de documentos/conteúdo;
- filas, outbox, workers e outros fluxos automatizados.

## IA pode

- resumir histórico;
- preparar briefing de cliente/imóvel;
- sugerir próxima ação;
- priorizar follow-ups;
- sugerir matching;
- explicar matching;
- redigir mensagens;
- gerar descrição de imóvel;
- gerar versões de conteúdo por canal;
- extrair campos de documentos/anúncios/conversas;
- detectar intenção e objeções;
- classificar oportunidade;
- gerar perguntas para dados faltantes;
- sugerir tags;
- sugerir duplicidade.

## IA não deve

- inventar dados ausentes;
- preencher silêncio com inferência;
- alterar dados críticos sem confirmação;
- enviar mensagem externa irreversível sem política explícita;
- aprovar oportunidade sozinha;
- mudar pipeline silenciosamente;
- prometer condição comercial;
- decidir preço;
- substituir verificação documental.

## Fonte de verdade

> Saída de IA nunca é fonte de verdade até ser confirmada ou derivada de dado estruturado confiável.

Distinguir:

1. dado bruto;
2. dado confirmado;
3. inferência;
4. sugestão de IA.

## Ações externas

Padrão:
- IA sugere;
- humano confirma.

Automação automática só para ações:
- baixo risco;
- explicitamente autorizadas;
- auditáveis;
- reversíveis quando possível.

Fluxos automatizados existentes devem ser avaliados antes de expansão. A existência de um worker, rota ou prompt no JPP atual não autoriza aumentar autonomia sem nova regra explícita.

## Auditoria

Toda ação automática deve registrar:
- gatilho;
- regra/modelo usado;
- dados relevantes usados;
- ação executada;
- resultado;
- erro.

Não registrar chain-of-thought. Registrar fatos operacionais.

Registrar evidência operacional suficiente para auditoria: entrada usada, decisão tomada, ação criada/enfileirada, destino externo quando houver, resultado e erro.

## IA desligável

IA deve ser controlada por feature flag.

Se desligada:
- CRM funciona;
- imóveis funcionam;
- matching básico funciona;
- WhatsApp funciona;
- documentos funcionam;
- hunting funciona;
- portal funciona.

## Boas aplicações futuras

- briefing pré-visita;
- resumo de relacionamento;
- extração de matrícula/documentos;
- sugestão de descrição;
- detecção de intenção;
- priorização explicável;
- reativação de oportunidades;
- perguntas faltantes.
