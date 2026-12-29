---
name: i18n-pt-br
description: Traduz interface, mensagens e fluxos do projeto Next.js para pt-BR por módulo, mantendo rotas, APIs e contratos intactos e cumprindo os gates de AGENTS.md e docs/VERIFICATION.md.
---

# i18n-pt-br — Localização para Português (Brasil)

## Objetivo
Traduzir textos visíveis de UI, mensagens de erro/validação e feedbacks de usuário (atualmente em turco ou inglês) para **pt-BR**, de forma incremental por módulo, sem quebrar rotas, APIs, schema Prisma ou testes existentes.

## Regras de Governança (`AGENTS.md`)
1. **Sem refatoração de rotas/middleware por padrão:** manter URLs (`/fabrika`, `/projeler`, `/iletisim`, etc.), nomes de símbolos, enums e chaves de API intactos, salvo decisão explícita.
2. **Não expandir módulos `LEGACY`, `TRANSITIONAL` ou `PENDING`** sem unidade de trabalho específica.
3. **Preservar WIP não relacionado** e usar **staging seletivo** (`git add <arquivos>`); nunca usar `git add .` ou `git add -A`.
4. **Se `next-intl` for adotado em módulos novos/isolados:** centralizar mensagens em `messages/pt-BR.json` e usar `useTranslations` / `getTranslations` sem alterar o roteamento existente.

## Fluxo por Módulo
1. **Inventariar** os arquivos do módulo alvo (ex.: Shell/Layout, `/fabrika`, Site Público).
2. **Traduzir para pt-BR natural**:
   - Labels, títulos, placeholders, tooltips, botões, estados vazios e mensagens de toast/erro.
   - Preservar interpolações (`{count}`, `${...}`), classes CSS, atributos `data-*` e `aria-*` (traduzindo apenas o texto legível de `aria-label`/`alt`).
   - Atualizar asserções de testes unitários apenas quando o teste verificar texto de UI traduzido.
3. **Validar os gates (`docs/VERIFICATION.md`)** antes de concluir o módulo:
   - `git diff --check`
   - `npx eslint <arquivos-alterados>`
   - `npx vitest run <testes-do-modulo>`
   - `npm run build` (quando houver mudança de componentes/rotas/tipos)
