# DOMAIN GLOSSARY — Brasil

## Imóvel
Bem físico cadastrado no sistema.

Entidade canônica atual: `CrmProperty`.

## Anúncio / Listing
Oferta comercial de um imóvel.

Deve ser conceitualmente separado do imóvel físico.

No JPP atual, `Listing` é distinção conceitual futura. Não criar model, tabela, rota ou domínio físico `Listing` sem nova decisão arquitetural formal.

## Contato
Pessoa relacionada à operação.

Entidade: `CrmContact`.

## Lead
Contato comercial qualificado o suficiente para entrar no CRM.

Não confundir com oportunidade externa de hunting.

## Opportunity
Oportunidade externa ainda não convertida em lead.

## Proprietário
Papel de negócio de um contato associado a um ou mais imóveis.

## Captação
Processo de conquistar autorização/condições para comercializar um imóvel.

## Deal / Negócio
Oportunidade comercial ativa entre contato e imóvel.

## Match
Compatibilidade entre contato e imóvel.

## Follow-up
Próxima ação para manter/avançar relacionamento.

## Visita
Encontro/appointment relacionado a um imóvel.

No JPP atual, visitas podem envolver `AppointmentRequest`, `ViewingWorkflow`, tarefas, WhatsApp e calendário. Consolidar antes de recriar.

## Proposta
Oferta formal ou semi-formal com valor, condições e validade.

## Contraproposta
Resposta negociada a uma proposta.

## Exclusividade
Condição contratual de comercialização exclusiva por período determinado.

## Autorização de anúncio
Permissão para divulgar/comercializar o imóvel.

## Comissão
Remuneração prevista/realizada pelo negócio.

## Matrícula
Registro imobiliário; tratar como documento/evidência, não simples texto.

## Rural
Imóveis rurais devem usar extensão própria quando necessário:
- hectares;
- perímetro;
- coordenadas;
- acesso;
- água;
- energia;
- benfeitorias;
- produção;
- georreferenciamento;
- documentação.

## Fonte
Origem do dado:
- manual;
- proprietário;
- portal;
- hunting;
- documento;
- formulário;
- WhatsApp;
- IA (somente sugestão, nunca fonte de verdade isolada).

## Assistente
Papel de negócio futuro para apoio operacional.

Não é enum/model autorizado. Enquanto não houver decisão específica, representar usuários internos usando os papéis existentes no JPP.

## Administração recorrente de locação
Módulo futuro possível, separado da intermediação.

Não criar agora cobrança, repasses, inadimplência, manutenção locatícia ou contabilidade recorrente dentro do núcleo atual.

## Dado bruto
Informação coletada ainda não confirmada.

## Dado confirmado
Informação validada por pessoa, documento ou regra confiável.

## Inferência
Conclusão provável, mas não confirmada.

## Não contatar
Estado operacional que deve impedir cadências/outreach não autorizado.
