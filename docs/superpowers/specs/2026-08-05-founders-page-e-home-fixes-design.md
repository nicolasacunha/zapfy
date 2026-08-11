# Página /founders + correções na home — design

Data: 2026-08-05
Branch: `feat/founders-page-e-home-fixes`
Repo: `zapfyforkids` (site main de marketing do Zapfy)

> **📦 Documento arquivado — portado do `zapfyforkids` em 10/ago/2026.**
>
> Descreve a landing **antiga** (React 19 + TypeScript + shadcn, herança Lovable),
> que foi substituída pela landing em `landing/` deste repositório — a que está no
> ar em zapfy.app. O código descrito aqui **não foi portado e não deve ser**:
> `zapfyforkids/` é protótipo morto (ver CLAUDE.md do Zapfy).
>
> **O que sobrevive são as decisões de conteúdo**, confirmadas pelo dono em
> 05/ago/2026, e todas já estão aplicadas na landing viva (auditado em 10/ago):
> faixa etária pública 8–14 anos · freemium com 8 módulos (não 5) · o dado de 71%
> nunca aparece como pesquisa formal/verificada · "+500 famílias" e qualquer
> contagem de usuários é banida · nada de escassez fabricada, depoimento inventado
> ou valor em R$ publicado · "Zapfy Plus" é o nome do tier pago, para não colidir
> com a página /founders.
>
> Histórico git completo do `zapfyforkids` (16 commits que nunca foram para
> nenhum remoto) preservado em
> `02 - Produto/_arquivo/zapfyforkids-historico-completo-2026-08-05.bundle`.

## Contexto

Pedido original: usar `dinxapp.com` e `dinxapp.com/lista-exclusiva/` como inspiração
e "fazer o mesmo" para o Zapfy — uma home de produto + uma página de captação
pré-lançamento separada.

Descoberta durante o brainstorming: a home atual do `zapfyforkids` já segue uma
estrutura de seções muito próxima à do dinx (hero → como funciona → benefícios
pai → benefícios filho → demo → prova social → captação → footer) e já existe uma
página de captação (`/waitlist`). O trabalho real não é construir do zero, é:
(1) transformar `/waitlist` em `/founders` com o enquadramento certo, e
(2) corrigir um conjunto de violações de copy que se acumularam na home e que
contrariam guardrails já estabelecidos do produto (idade, contagem de módulos,
estatísticas banidas, prova social fabricada).

Dois problemas maiores foram encontrados fora do escopo desta spec e ficaram
como tarefas separadas (já disparadas pelo dono em sessões próprias):
- Preços reais publicados em `PricingSection.tsx`/`FaqSection.tsx` (task_55071a28).
- `SchoolSection.tsx` captando lead de escolas antes da hora no GTM (task_273e9dbd).

Fato confirmado pelo dono nesta sessão (05/ago/2026): faixa etária pública oficial
é **8 a 14 anos**, e o freemium é **8 módulos gratuitos** (não 5 — o código-fonte
do app em `modules.js` já tem 8 módulos; a landing estava desatualizada).

## Objetivo

1. Substituir `/waitlist` por `/founders`: mesma função (captar nome+email
   pré-lançamento), enquadramento de marca "founder" (a criança é fundadora),
   sem os elementos de escassez fabricada que a página atual tem.
2. Corrigir, seção por seção, as inconsistências de copy da home que já existiam
   antes deste pedido (idade, contagem de módulos, estatística sem qualificador,
   depoimento fabricado, valores inventados, colisão de nome com o tier pago).

Fora de escopo (não mexer): schema do Supabase, `SchoolSection.tsx`, qualquer
valor em R$ nos planos, reordenação estrutural das seções da home (a ordem atual
já é equivalente ao fluxo do dinx).

## Página /founders

- Renomeia `src/components/ZapfyWaitlist.tsx` → `src/components/ZapfyFounders.tsx`
  e `src/pages/Waitlist.tsx` → `src/pages/Founders.tsx`.
- Rota nova: `/founders`. Rota antiga `/waitlist` vira redirect (`<Navigate to="/founders" replace />`)
  em `App.tsx`, para não quebrar links já compartilhados.
- Form mantém-se simples: nome + e-mail, gravando na tabela `waitlist` do Supabase
  já existente (sem migração de schema).
- Remove o contador regressivo falso (45 dias, resetava a cada carregamento) —
  não é substituído por nenhuma contagem de tempo, real ou falsa.
- Remove o bloco social "+500 famílias já garantiram acesso antecipado" — o "+500"
  é uma estatística banida (invariante do dono) e não há número real disponível
  hoje para substituí-la. Não inventa outro número no lugar.
- Copy do hero da página já está correta ("8 a 14 anos") — mantém.
- Título/headline reforça o enquadramento founder, ex.: "Entre para a primeira
  turma de founders" (ajustar redação exata na implementação, mantendo o tom
  já estabelecido no handoff do Zappy — direto, sem vergonha, sem "jornada").
- Pills de navegação decorativas no topo da página atual ("Educação, Gamificação,
  Beta, Lançamento, Updates") trocam "Educação"/"Gamificação" por termos
  consistentes com o posicionamento de empreendedorismo (ex.: "Empreendedorismo",
  "Missões") — evita ecoar "gamificação educacional", termo banido.
- Todos os `navigate('/waitlist')` e `onClick`/`href` que hoje apontam para
  `/waitlist` em `HeroSection.tsx`, `CtaSection.tsx`, `DemoSection.tsx`,
  `BenefitsForParents.tsx`, `PricingSection.tsx` passam a apontar para `/founders`.

## Home — correções por seção

Sem mudança de ordem das seções em `Index.tsx`. Cada seção abaixo é uma unidade
de trabalho separada, revisada no navegador antes de passar pra próxima
(regra da casa: redesign nunca big-bang).

**HeroSection.tsx**
- "8 a 16 anos" → "8 a 14 anos".
- "5 módulos gratuitos para sempre" / "Todos os 5 módulos gratuitos — sempre" → "8 módulos".
- "71% dos filhos de founders chegaram aos 19 anos sem entender o negócio dos pais"
  ganha o prefixo "Em nossa pesquisa de campo inicial, " — indica que é dado
  [CAMPO] de simulação pré-entrevistas, não fato fechado (nunca usar "validado"
  ou "comprovado" perto desse número, conforme a skill zapfy-contexto-e-guardrails).

**BenefitsForParents.tsx**
- "71% dos filhos de pais empreendedores cresceram..." — mesmo prefixo
  "Em nossa pesquisa de campo inicial, " do Hero.
- Bloco de depoimento fabricado ("Ana, mãe da Beatriz") + claim "Pais do piloto
  notaram iniciativa maior nos filhos em 3 semanas" — **remove** (confirmado como
  placeholder, não dado real). Substitui por uma frase de valor direta sobre o
  benefício da seção, sem nome, citação ou métrica inventada.

**BenefitsForKids.tsx**
- "Crianças ficam 15 minutos por dia no Zapfy" → "5 minutos por dia" (elimina
  contradição com o resto do site, que usa consistentemente 5 minutos).
- Comparação com TikTok (52 min) mantém-se — é referência genérica de contexto,
  não claim própria da Zapfy, só ajusta o número do lado Zapfy.

**DemoSection.tsx** — sem mudanças (já cobre "como funciona"; só atualizar o
`navigate('/waitlist')` → `/founders`).

**SchoolSection.tsx** — sem mudanças (fora de escopo, task_273e9dbd).

**DownloadGuideSection.tsx / FaqSection.tsx**
- FAQ: "O MVP tem 5 módulos completos" → 8 módulos; "Todos os 5 módulos são
  gratuitos" → 8 módulos. O trecho de preço (R$7,90 cosméticos, R$19,90/mês
  Founder) permanece intocado — é escopo da task_55071a28.

**PricingSection.tsx**
- Renomeia o rótulo do tier pago de **"Zapfy Founder"** para **"Zapfy Plus"**
  (evita colisão de nome com a página `/founders`). Não altera o valor R$19,90
  nem os benefícios listados — isso é decisão de pricing, fora de escopo.
  "Todos os 5 módulos" → "8 módulos" na descrição do plano grátis.
- `FREE_FEATURES` lista "Módulo 1" a "Módulo 5" — atualizar para refletir os
  8 módulos reais de `modules.js` (nomes conforme a skill zapfy-contexto-e-guardrails:
  O que é empreendedorismo, Cria sua empresa, Seu primeiro cliente, Criando e
  entregando valor, Sua primeira venda, Marketing e Divulgação, Finanças do
  Negócio, Crescimento).

**CtaSection.tsx**
- "5 módulos de empreendedorismo real" → "8 módulos".
- Remove o bloco "Bônus de lançamento — primeiras 100 famílias" e o
  "valor R$ 297" fabricado — nenhum dos dois é um número real hoje.
- `navigate('/waitlist')` → `/founders`.

**Footer.tsx**
- "71% dos filhos de pais empreendedores crescem..." — mesmo prefixo
  "Em nossa pesquisa de campo inicial, " do Hero.
- "5 módulos de empreendedorismo para 8-14 anos" → "8 módulos".
- "© 2024 Zapfy" → "© 2026 Zapfy".

## Execução

- Branch `feat/founders-page-e-home-fixes` (já criada), `main` intocada.
- Commit ao final de cada seção concluída (regra da casa), nunca `git add -A`.
- Cada seção visual é aberta no navegador (dev server local) para aprovação antes
  de seguir para a próxima — não aplicar tudo de uma vez.
- Ao final, `npm run build` limpo antes de considerar a tarefa pronta.
- Nada disso é deploy em produção — fica em branch/preview até aprovação
  explícita para dar deploy (regra da casa).

## Fora de escopo (confirmado)

- Qualquer valor em R$ (task_55071a28, sessão separada já rodando).
- `SchoolSection.tsx` / captação de leads de escola (task_273e9dbd, sessão
  separada já rodando).
- Schema do Supabase / tabela `waitlist`.
- Reordenação estrutural das seções da home.
