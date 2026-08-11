# Página /founders + correções na home — Implementation Plan

> **📦 Plano arquivado — portado do `zapfyforkids` em 10/ago/2026. NÃO EXECUTAR.**
>
> As tasks abaixo editam componentes `.tsx` da landing antiga (`zapfyforkids`),
> que não existem neste repositório e não devem ser recriados. O plano foi
> concluído lá em 05/ago/2026; está aqui como registro de por que a copy é o que é.
> Para o contexto e os guardrails que continuam valendo, ver
> `docs/superpowers/specs/2026-08-05-founders-page-e-home-fixes-design.md`.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir a página `/waitlist` por `/founders` (mesmo formulário, sem escassez fabricada) e corrigir idade/contagem de módulos/estatísticas/prova social fabricada espalhadas pela home do site `zapfyforkids`.

**Architecture:** Site estático React 19 + Vite + Tailwind + shadcn, sem backend próprio (Supabase só para inserir linhas de lead). Cada task edita um componente isolado; a única mudança estrutural é o rename `ZapfyWaitlist`/`Waitlist` → `ZapfyFounders`/`Founders` e a rota nova em `App.tsx`. Sem suíte de testes automatizados no projeto — a verificação de cada task é `npm run build` limpo (TypeScript + Vite) e checagem visual no dev server.

**Tech Stack:** React 19, TypeScript, Vite, React Router 6, Tailwind, shadcn/ui, Framer Motion, Supabase JS client.

## Global Constraints

- Branch `feat/founders-page-e-home-fixes` já criada a partir de `main` — `main` fica intocada até aprovação de merge/deploy. Nunca `git push` para produção sem autorização explícita.
- Commit ao final de cada task concluída. Nunca `git add -A` — sempre arquivos nomeados.
- Faixa etária pública oficial: **8 a 14 anos** (não 8-16).
- Contagem de módulos gratuitos oficial: **8 módulos** (não 5) — nomes exatos em Task 6.
- Estatística "71%..." só pode aparecer com o prefixo **"Em nossa pesquisa de campo inicial, "** — nunca "validado" ou "comprovado" perto dela.
- Estatística "+500" (qualquer variação de contagem de famílias/usuários) é **banida** — não reintroduzir em nenhuma task, mesmo como "melhoria".
- Nenhuma task deste plano mexe em valores em R$ (fora de escopo — task de pricing separada já em andamento em outra sessão).
- Nenhuma task deste plano mexe em `SchoolSection.tsx` (fora de escopo — task de GTM separada já em andamento em outra sessão).
- Depois de cada task, antes de seguir para a próxima, o dev server (`npm run dev`) deve estar rodando e a seção alterada deve ser conferida visualmente no navegador — regra da casa: redesign nunca big-bang, uma seção por vez.
- `npm run build` precisa terminar sem erro antes de qualquer task ser considerada concluída.

---

### Task 1: Renomear /waitlist para /founders

**Files:**
- Create: `src/components/ZapfyFounders.tsx` (conteúdo adaptado de `ZapfyWaitlist.tsx`)
- Create: `src/pages/Founders.tsx` (conteúdo adaptado de `Waitlist.tsx`)
- Delete: `src/components/ZapfyWaitlist.tsx`
- Delete: `src/pages/Waitlist.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: nada de tasks anteriores.
- Produces: rota `/founders` renderizando `Founders` (export default de `src/pages/Founders.tsx`, que renderiza `ZapfyFounders`, export default de `src/components/ZapfyFounders.tsx`). Rota `/waitlist` passa a redirecionar para `/founders`. Todas as tasks seguintes que hoje chamam `navigate('/waitlist')` devem trocar para `navigate('/founders')`.

- [ ] **Step 1: Criar `src/components/ZapfyFounders.tsx` a partir de `ZapfyWaitlist.tsx`**

Copie o conteúdo integral de `src/components/ZapfyWaitlist.tsx` para o novo arquivo `src/components/ZapfyFounders.tsx`, renomeando a função exportada de `ZapfyWaitlist` para `ZapfyFounders`, e aplique estas mudanças ao conteúdo copiado:

1. Remova o estado e o efeito do contador regressivo falso:

```tsx
// REMOVER este bloco de estado (dentro do componente, perto do topo):
const [timeLeft, setTimeLeft] = useState({
  days: 45,
  hours: 12,
  minutes: 30,
  seconds: 15,
});
```

```tsx
// REMOVER este useEffect inteiro (o "Countdown timer"):
useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft((prev) => {
      let { days, hours, minutes, seconds } = prev;

      if (seconds > 0) {
        seconds--;
      } else if (minutes > 0) {
        minutes--;
        seconds = 59;
      } else if (hours > 0) {
        hours--;
        minutes = 59;
        seconds = 59;
      } else if (days > 0) {
        days--;
        hours = 23;
        minutes = 59;
        seconds = 59;
      }

      return { days, hours, minutes, seconds };
    });
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

```tsx
// REMOVER o JSX do contador (bloco "flex items-center justify-center gap-6 text-center" com dias/horas/min/seg):
<motion.div
  className="flex items-center justify-center gap-6 text-center"
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.75, duration: 0.5 }}
>
  <div>
    <div className="text-2xl font-montserrat font-bold text-foreground">{timeLeft.days}</div>
    <div className="text-xs text-muted-foreground uppercase tracking-wide font-montserrat">dias</div>
  </div>
  <div className="text-muted-foreground">|</div>
  <div>
    <div className="text-2xl font-montserrat font-bold text-foreground">{timeLeft.hours}</div>
    <div className="text-xs text-muted-foreground uppercase tracking-wide font-montserrat">horas</div>
  </div>
  <div className="text-muted-foreground">|</div>
  <div>
    <div className="text-2xl font-montserrat font-bold text-foreground">{timeLeft.minutes}</div>
    <div className="text-xs text-muted-foreground uppercase tracking-wide font-montserrat">min</div>
  </div>
  <div className="text-muted-foreground">|</div>
  <div>
    <div className="text-2xl font-montserrat font-bold text-foreground">{timeLeft.seconds}</div>
    <div className="text-xs text-muted-foreground uppercase tracking-wide font-montserrat">seg</div>
  </div>
</motion.div>
```

2. Remova o bloco "+500 famílias" (o bloco com os três círculos de avatar M/A/J logo acima do contador removido):

```tsx
// REMOVER este bloco inteiro:
<motion.div
  className="flex items-center justify-center gap-3 mb-6"
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.7, duration: 0.5 }}
>
  <div className="flex -space-x-2">
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-background/20 flex items-center justify-center text-white text-xs font-medium">
      M
    </div>
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-accent border-2 border-background/20 flex items-center justify-center text-white text-xs font-medium">
      A
    </div>
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-primary border-2 border-background/20 flex items-center justify-center text-white text-xs font-medium">
      J
    </div>
  </div>
  <span className="text-muted-foreground text-sm font-montserrat">
    <span className="text-primary font-semibold">+500</span> famílias já garantiram acesso antecipado
  </span>
</motion.div>
```

3. Troque o rótulo e o título do card:

```tsx
// ANTES:
<Sparkles className="w-6 h-6 text-primary" />
<span className="text-sm font-montserrat font-semibold text-primary uppercase tracking-wide">
  Lista de Espera
</span>
</motion.div>
<motion.h1 
  className="text-4xl font-montserrat font-bold text-foreground mb-4 tracking-wide"
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.55, duration: 0.5 }}
>
  Entre na{' '}
  <span className="text-primary">
    Zapfy
  </span>
</motion.h1>

// DEPOIS:
<Sparkles className="w-6 h-6 text-primary" />
<span className="text-sm font-montserrat font-semibold text-primary uppercase tracking-wide">
  Primeira Turma de Founders
</span>
</motion.div>
<motion.h1 
  className="text-4xl font-montserrat font-bold text-foreground mb-4 tracking-wide"
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.55, duration: 0.5 }}
>
  Seu filho vai ser um{' '}
  <span className="text-primary">
    founder
  </span>
</motion.h1>
```

4. Troque o texto do botão de envio (mantém a lógica de submit igual, só o texto muda):

```tsx
// ANTES:
'Entrar na Lista'

// DEPOIS:
'Garantir Vaga de Founder'
```

5. Troque os rótulos das pills decorativas do topo:

```tsx
// ANTES:
const features = ["Educação", "Gamificação", "Beta", "Lançamento", "Updates"];

// DEPOIS:
const features = ["Empreendedorismo", "Missões", "Beta", "Lançamento", "Atualizações"];
```

6. O restante do arquivo (fundo Three.js, botão voltar, form de nome/email, submit para a tabela `waitlist` do Supabase, toast de sucesso) fica **idêntico** — não mude a lógica de submissão nem o nome da tabela Supabase.

- [ ] **Step 2: Criar `src/pages/Founders.tsx`**

```tsx
import { ZapfyFounders } from '@/components/ZapfyFounders';

const Founders = () => {
  return <ZapfyFounders />;
};

export default Founders;
```

- [ ] **Step 3: Apagar os arquivos antigos**

```bash
git rm src/components/ZapfyWaitlist.tsx src/pages/Waitlist.tsx
```

- [ ] **Step 4: Atualizar as rotas em `src/App.tsx`**

```tsx
// ANTES:
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Waitlist from "./pages/Waitlist";
import NotFound from "./pages/NotFound";

// ...

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/waitlist" element={<Waitlist />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>

// DEPOIS:
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Founders from "./pages/Founders";
import NotFound from "./pages/NotFound";

// ...

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/founders" element={<Founders />} />
          <Route path="/waitlist" element={<Navigate to="/founders" replace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
```

- [ ] **Step 5: Build e checagem visual**

Run: `npm run build`
Expected: build limpo, sem erros de TypeScript (o import de `ZapfyWaitlist`/`Waitlist` não pode mais existir em lugar nenhum além dos que ainda serão corrigidos nas próximas tasks).

Depois, com `npm run dev` rodando, abra `/founders` no navegador e confira: sem contador, sem "+500", título "Seu filho vai ser um founder", botão "Garantir Vaga de Founder". Abra `/waitlist` e confirme que redireciona para `/founders`.

- [ ] **Step 6: Commit**

```bash
git add src/components/ZapfyFounders.tsx src/pages/Founders.tsx src/App.tsx
git commit -m "feat(landing): renomeia /waitlist para /founders, remove escassez fabricada"
```

---

### Task 2: HeroSection.tsx

**Files:**
- Modify: `src/components/HeroSection.tsx:25,50,109,124,132`

**Interfaces:**
- Consumes: rota `/founders` (Task 1).
- Produces: nada consumido por outras tasks.

- [ ] **Step 1: Trocar o alvo de navegação**

```tsx
// src/components/HeroSection.tsx:25
// ANTES:
    navigate('/waitlist');
// DEPOIS:
    navigate('/founders');
```

- [ ] **Step 2: Corrigir a faixa etária no badge do hero**

```tsx
// src/components/HeroSection.tsx:50
// ANTES:
                    Empreendedorismo para crianças · 8 a 16 anos
// DEPOIS:
                    Empreendedorismo para crianças · 8 a 14 anos
```

- [ ] **Step 3: Corrigir a contagem de módulos no checklist**

```tsx
// src/components/HeroSection.tsx:109
// ANTES:
                  <span className="text-secondary">✓</span> 5 módulos gratuitos para sempre
// DEPOIS:
                  <span className="text-secondary">✓</span> 8 módulos gratuitos para sempre
```

- [ ] **Step 4: Qualificar a estatística de 71%**

```tsx
// src/components/HeroSection.tsx:124
// ANTES:
                  <span>71% dos filhos de founders chegaram aos 19 anos sem entender o negócio dos pais</span>
// DEPOIS:
                  <span>Em nossa pesquisa de campo inicial, 71% dos filhos de founders chegaram aos 19 anos sem entender o negócio dos pais</span>
```

- [ ] **Step 5: Corrigir a segunda menção a "5 módulos"**

```tsx
// src/components/HeroSection.tsx:132
// ANTES:
                  <span>Todos os 5 módulos gratuitos — sempre</span>
// DEPOIS:
                  <span>Todos os 8 módulos gratuitos — sempre</span>
```

- [ ] **Step 6: Build e checagem visual**

Run: `npm run build`
Expected: build limpo.

Com o dev server rodando, abra `/` e confira o Hero: "8 a 14 anos", "8 módulos gratuitos para sempre", a linha do 71% com o prefixo "Em nossa pesquisa de campo inicial,", "Todos os 8 módulos gratuitos — sempre", e clique no botão principal — deve ir para `/founders`.

- [ ] **Step 7: Commit**

```bash
git add src/components/HeroSection.tsx
git commit -m "fix(landing): corrige idade, módulos e qualifica estatística no Hero"
```

---

### Task 3: BenefitsForParents.tsx

**Files:**
- Modify: `src/components/BenefitsForParents.tsx:42,57-89,71`

**Interfaces:**
- Consumes: rota `/founders` (Task 1).
- Produces: nada consumido por outras tasks.

- [ ] **Step 1: Qualificar a estatística de 71%**

```tsx
// src/components/BenefitsForParents.tsx:42
// ANTES:
                <strong>71% dos filhos de pais empreendedores</strong> cresceram sem entender o negócio dos pais — mesmo convivendo com ele todo dia.
// DEPOIS:
                Em nossa pesquisa de campo inicial, <strong>71% dos filhos de pais empreendedores</strong> cresceram sem entender o negócio dos pais — mesmo convivendo com ele todo dia.
```

- [ ] **Step 2: Remover o depoimento fabricado e a alegação de piloto não verificada**

```tsx
// src/components/BenefitsForParents.tsx — bloco "mt-16 space-y-8" (linhas ~57-89)
// ANTES:
          <div className="mt-16 space-y-8">
            <ScrollAnimation animation="fadeUp" delay={0.2}>
              <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-6 border border-accent/20 max-w-2xl mx-auto">
                <p className="text-base text-muted-foreground italic mb-3">
                  "Minha filha de 12 anos ficou duas horas pesquisando preços de fornecedores para o 'negócio' dela. Eu só fiz a missão com ela — o resto ela quis sozinha."
                </p>
                <p className="text-sm font-montserrat font-semibold text-primary">
                  — Ana, mãe da Beatriz (12 anos) · após 2 semanas
                </p>
              </div>
            </ScrollAnimation>
            
            <ScrollAnimation animation="fadeUp" delay={0.3}>
              <div className="text-center">
                <button onClick={() => navigate('/waitlist')} className="btn-hero group flex items-center justify-center mx-auto">
                  Experimentar Ensinar Junto
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </ScrollAnimation>
            
            <ScrollAnimation animation="scale" delay={0.4}>
              <div className="flex flex-col items-center gap-1 text-center">
                <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground px-6 py-3 rounded-full">
                  <span className="font-montserrat font-semibold">
                    Pais do piloto notaram iniciativa maior nos filhos em 3 semanas
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Piloto Zapfy · Link School · 2026
                </p>
              </div>
            </ScrollAnimation>
          </div>

// DEPOIS:
          <div className="mt-16 space-y-8">
            <ScrollAnimation animation="fadeUp" delay={0.2}>
              <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-6 border border-accent/20 max-w-2xl mx-auto text-center">
                <p className="text-base text-muted-foreground leading-relaxed">
                  Cada missão vem com uma dica só para você: como fazer uma pergunta em vez de dar a resposta,
                  como deixar seu filho errar sem consertar por ele. Você entra, participa 5 minutos, e volta pra sua vida.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="fadeUp" delay={0.3}>
              <div className="text-center">
                <button onClick={() => navigate('/founders')} className="btn-hero group flex items-center justify-center mx-auto">
                  Experimentar Ensinar Junto
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </ScrollAnimation>
          </div>
```

Note que o `onClick` do botão já muda de `/waitlist` para `/founders` dentro desta mesma edição.

- [ ] **Step 3: Build e checagem visual**

Run: `npm run build`
Expected: build limpo.

Com o dev server rodando, abra `/` e role até "Benefits for Parents": confira que não há mais aspas de depoimento nem o pill "Pais do piloto notaram...", que a frase 71% tem o prefixo, e que o botão "Experimentar Ensinar Junto" vai para `/founders`.

- [ ] **Step 4: Commit**

```bash
git add src/components/BenefitsForParents.tsx
git commit -m "fix(landing): remove depoimento fabricado e qualifica estatística em BenefitsForParents"
```

---

### Task 4: BenefitsForKids.tsx

**Files:**
- Modify: `src/components/BenefitsForKids.tsx:64-72,108-117`

**Interfaces:**
- Consumes: nada.
- Produces: nada consumido por outras tasks.

- [ ] **Step 1: Corrigir a duração no bloco mobile**

```tsx
// src/components/BenefitsForKids.tsx (layout mobile, dentro de "lg:hidden")
// ANTES:
                  <span className="text-sm font-montserrat font-semibold text-primary">
                    Crianças ficam 15 minutos por dia no Zapfy
                  </span>
                </div>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p className="font-medium">Compare:</p>
                  <p>TikTok = 52 minutos/dia de entretenimento</p>
                  <p><strong>Zapfy = 15 minutos/dia de aprendizado real</strong></p>

// DEPOIS:
                  <span className="text-sm font-montserrat font-semibold text-primary">
                    Crianças ficam 5 minutos por dia no Zapfy
                  </span>
                </div>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p className="font-medium">Compare:</p>
                  <p>TikTok = 52 minutos/dia de entretenimento</p>
                  <p><strong>Zapfy = 5 minutos/dia de aprendizado real</strong></p>
```

- [ ] **Step 2: Corrigir a duração no bloco desktop (mesmo texto, dentro de "hidden lg:grid")**

```tsx
// src/components/BenefitsForKids.tsx (layout desktop)
// ANTES:
                    <span className="text-sm font-montserrat font-semibold text-primary">
                      Crianças ficam 15 minutos por dia no Zapfy
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-2">
                    <p className="font-medium">Compare:</p>
                    <p>TikTok = 52 minutos/dia de entretenimento</p>
                    <p><strong>Zapfy = 15 minutos/dia de aprendizado real</strong></p>

// DEPOIS:
                    <span className="text-sm font-montserrat font-semibold text-primary">
                      Crianças ficam 5 minutos por dia no Zapfy
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-2">
                    <p className="font-medium">Compare:</p>
                    <p>TikTok = 52 minutos/dia de entretenimento</p>
                    <p><strong>Zapfy = 5 minutos/dia de aprendizado real</strong></p>
```

- [ ] **Step 3: Build e checagem visual**

Run: `npm run build`
Expected: build limpo.

Com o dev server rodando, abra `/` em viewport mobile (~390px) e desktop e confira os dois blocos "Crianças ficam 5 minutos por dia no Zapfy" / "Zapfy = 5 minutos/dia de aprendizado real".

- [ ] **Step 4: Commit**

```bash
git add src/components/BenefitsForKids.tsx
git commit -m "fix(landing): corrige duração inconsistente (15min -> 5min) em BenefitsForKids"
```

---

### Task 5: DemoSection.tsx

**Files:**
- Modify: `src/components/DemoSection.tsx:103`

**Interfaces:**
- Consumes: rota `/founders` (Task 1).
- Produces: nada consumido por outras tasks.

- [ ] **Step 1: Trocar o alvo de navegação**

```tsx
// src/components/DemoSection.tsx:103
// ANTES:
              <button 
                onClick={() => navigate('/waitlist')} 
                className="btn-hero group w-full sm:w-auto flex items-center justify-center"
              >
// DEPOIS:
              <button 
                onClick={() => navigate('/founders')} 
                className="btn-hero group w-full sm:w-auto flex items-center justify-center"
              >
```

- [ ] **Step 2: Build e checagem visual**

Run: `npm run build`
Expected: build limpo.

Com o dev server rodando, abra `/`, role até "Demo Section" e clique em "Quero Ver Meu Filho Usando" — deve ir para `/founders`.

- [ ] **Step 3: Commit**

```bash
git add src/components/DemoSection.tsx
git commit -m "fix(landing): atualiza link de acesso em DemoSection para /founders"
```

---

### Task 6: PricingSection.tsx

**Files:**
- Modify: `src/components/PricingSection.tsx:5-14,37,68,107-136,130`

**Interfaces:**
- Consumes: rota `/founders` (Task 1).
- Produces: nada consumido por outras tasks.

- [ ] **Step 1: Atualizar `FREE_FEATURES` para os 8 módulos reais**

```tsx
// src/components/PricingSection.tsx:5-14
// ANTES:
const FREE_FEATURES = [
  'Módulo 1 — Mentalidade',
  'Módulo 2 — Cria sua empresa',
  'Módulo 3 — Primeiro cliente',
  'Módulo 4 — Preço e valor',
  'Módulo 5 — Primeira venda',
  'Missões práticas no mundo real',
  'Dashboard do pai',
  'Para sempre — sem trial',
];

// DEPOIS:
const FREE_FEATURES = [
  'Módulo 1 — O que é empreendedorismo',
  'Módulo 2 — Cria sua empresa',
  'Módulo 3 — Seu primeiro cliente',
  'Módulo 4 — Criando e entregando valor',
  'Módulo 5 — Sua primeira venda',
  'Módulo 6 — Marketing e divulgação',
  'Módulo 7 — Finanças do negócio',
  'Módulo 8 — Crescimento',
  'Missões práticas no mundo real',
  'Dashboard do pai',
  'Para sempre — sem trial',
];
```

- [ ] **Step 2: Corrigir a contagem de módulos no texto de abertura**

```tsx
// src/components/PricingSection.tsx:37
// ANTES:
              Todos os 5 módulos, todas as missões práticas, do zero à primeira venda — sem cartão, sem trial, sem limite de tempo.
// DEPOIS:
              Todos os 8 módulos, todas as missões práticas, do zero à primeira venda — sem cartão, sem trial, sem limite de tempo.
```

- [ ] **Step 3: Trocar os dois alvos de navegação**

```tsx
// src/components/PricingSection.tsx:68 (botão do card Free)
// ANTES:
                onClick={() => navigate('/waitlist')}
// DEPOIS:
                onClick={() => navigate('/founders')}
```

```tsx
// src/components/PricingSection.tsx:130 (botão do card Founder)
// ANTES:
                onClick={() => navigate('/waitlist')}
// DEPOIS:
                onClick={() => navigate('/founders')}
```

- [ ] **Step 4: Renomear o rótulo do tier pago para evitar colisão com a página /founders**

```tsx
// src/components/PricingSection.tsx (card do tier pago, dentro de "border border-border rounded-3xl" com o ícone Crown)
// ANTES:
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="w-4 h-4 text-orange-400" />
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Zapfy Founder</p>
                </div>

// DEPOIS:
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="w-4 h-4 text-orange-400" />
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Zapfy Plus</p>
                </div>
```

Não altere o valor `R$19,90`, os `FOUNDER_FEATURES`, nem qualquer outro texto de preço neste arquivo — isso é escopo da task de pricing separada.

- [ ] **Step 5: Build e checagem visual**

Run: `npm run build`
Expected: build limpo.

Com o dev server rodando, abra `/`, role até "Pricing": confira os 8 módulos listados no card grátis, "Todos os 8 módulos..." no texto de abertura, o card pago rotulado "Zapfy Plus" (preço R$19,90 inalterado), e que os dois botões vão para `/founders`.

- [ ] **Step 6: Commit**

```bash
git add src/components/PricingSection.tsx
git commit -m "fix(landing): corrige módulos e renomeia tier pago para evitar colisão com /founders"
```

---

### Task 7: FaqSection.tsx

**Files:**
- Modify: `src/components/FaqSection.tsx:24,28`

**Interfaces:**
- Consumes: nada.
- Produces: nada consumido por outras tasks.

- [ ] **Step 1: Corrigir a contagem de módulos na resposta sobre o conteúdo**

```tsx
// src/components/FaqSection.tsx:24
// ANTES:
    a: 'O MVP tem 5 módulos completos — da mentalidade empreendedora até a primeira venda. São 22 missões, cada uma planejada e testada. Novos módulos são adicionados trimestralmente. Quem está na lista de acesso antecipado recebe os novos módulos sem custo extra.'
// DEPOIS:
    a: 'O MVP tem 8 módulos completos — da mentalidade empreendedora até a primeira venda. São 22 missões, cada uma planejada e testada. Novos módulos são adicionados trimestralmente. Quem está na lista de acesso antecipado recebe os novos módulos sem custo extra.'
```

- [ ] **Step 2: Corrigir a contagem de módulos na resposta sobre gratuidade (sem tocar no preço)**

```tsx
// src/components/FaqSection.tsx:28
// ANTES:
    a: 'Todos os 5 módulos são gratuitos — sem cartão, sem trial, sem limite de tempo. Do zero à primeira venda, sem pagar nada. O Zapfy monetiza via cosméticos opcionais (skins do mascote Zappy por R$7,90) e uma assinatura "Founder" opcional por R$19,90/mês para quem quer streak freeze ilimitado, missões bônus e relatório PDF para os pais. Mas o conteúdo educacional inteiro é sempre grátis.'
// DEPOIS:
    a: 'Todos os 8 módulos são gratuitos — sem cartão, sem trial, sem limite de tempo. Do zero à primeira venda, sem pagar nada. O Zapfy monetiza via cosméticos opcionais (skins do mascote Zappy por R$7,90) e uma assinatura "Founder" opcional por R$19,90/mês para quem quer streak freeze ilimitado, missões bônus e relatório PDF para os pais. Mas o conteúdo educacional inteiro é sempre grátis.'
```

Note: os valores em R$ e o texto "assinatura Founder" nesta resposta ficam intocados — é escopo da task de pricing separada, não desta task.

- [ ] **Step 3: Build e checagem visual**

Run: `npm run build`
Expected: build limpo.

Com o dev server rodando, abra `/`, role até "Perguntas Frequentes", abra as perguntas "O conteúdo do app é completo ou vai faltar coisa?" e "O app é realmente gratuito?" e confirme "8 módulos" nas duas respostas.

- [ ] **Step 4: Commit**

```bash
git add src/components/FaqSection.tsx
git commit -m "fix(landing): corrige contagem de módulos na FAQ"
```

---

### Task 8: CtaSection.tsx

**Files:**
- Modify: `src/components/CtaSection.tsx:13,16,93-111`

**Interfaces:**
- Consumes: rota `/founders` (Task 1).
- Produces: nada consumido por outras tasks.

- [ ] **Step 1: Trocar o alvo de navegação**

```tsx
// src/components/CtaSection.tsx:13
// ANTES:
    navigate('/waitlist');
// DEPOIS:
    navigate('/founders');
```

- [ ] **Step 2: Corrigir a contagem de módulos na lista de benefícios**

```tsx
// src/components/CtaSection.tsx:16
// ANTES:
  const benefits = ['5 módulos de empreendedorismo real', 'Missões de 5 minutos por dia', 'Dashboard exclusivo para pais', 'Cancele quando quiser'];
// DEPOIS:
  const benefits = ['8 módulos de empreendedorismo real', 'Missões de 5 minutos por dia', 'Dashboard exclusivo para pais', 'Cancele quando quiser'];
```

- [ ] **Step 3: Remover o bloco de bônus com valor fabricado**

```tsx
// src/components/CtaSection.tsx — bloco final antes de <AccessFormModal>
// REMOVER este bloco inteiro:
          <ScrollAnimation animation="blur" delay={0.4}>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{
                      animationDelay: `${i * 0.3}s`
                    }} />
                  ))}
                </div>
                <span className="font-montserrat font-semibold text-white">
                  Bônus de lançamento — primeiras 100 famílias
                </span>
              </div>
              <p className="text-sm text-white/90">
                Acesso vitalício ao conteúdo premium + sessão de orientação com especialista em empreendedorismo infantil (valor R$ 297)
              </p>
            </div>
          </ScrollAnimation>
```

A seção passa a terminar no bloco anterior ("Sem cartão de crédito" / "Primeira missão em 2 minutos"), seguido direto do `<AccessFormModal ... />`.

- [ ] **Step 4: Build e checagem visual**

Run: `npm run build`
Expected: build limpo.

Com o dev server rodando, abra `/`, role até a seção final (fundo roxo, "Seu filho pode aprender a empreender antes dos 14"): confirme "8 módulos de empreendedorismo real" na lista, que o bloco "Bônus de lançamento" não existe mais, e que o botão "Começar Agora Gratuitamente" vai para `/founders`.

- [ ] **Step 5: Commit**

```bash
git add src/components/CtaSection.tsx
git commit -m "fix(landing): corrige módulos e remove bônus com valor fabricado em CtaSection"
```

---

### Task 9: Footer.tsx

**Files:**
- Modify: `src/components/Footer.tsx:97,102,155`

**Interfaces:**
- Consumes: nada.
- Produces: nada consumido por outras tasks.

- [ ] **Step 1: Qualificar a estatística de 71%**

```tsx
// src/components/Footer.tsx:97
// ANTES:
              <p>
                Criamos o Zapfy porque 71% dos filhos de pais empreendedores crescem sem entender o negócio dos pais. O app resolve isso em 5 minutos por dia.
              </p>
// DEPOIS:
              <p>
                Em nossa pesquisa de campo inicial, 71% dos filhos de pais empreendedores cresciam sem entender o negócio dos pais. O app resolve isso em 5 minutos por dia.
              </p>
```

- [ ] **Step 2: Corrigir a contagem de módulos**

```tsx
// src/components/Footer.tsx:102
// ANTES:
                  <li>• 5 módulos de empreendedorismo para 8-14 anos</li>
// DEPOIS:
                  <li>• 8 módulos de empreendedorismo para 8-14 anos</li>
```

- [ ] **Step 3: Corrigir o ano do copyright**

```tsx
// src/components/Footer.tsx:155
// ANTES:
              © 2024 Zapfy. Todos os direitos reservados.
// DEPOIS:
              © 2026 Zapfy. Todos os direitos reservados.
```

- [ ] **Step 4: Build e checagem visual**

Run: `npm run build`
Expected: build limpo.

Com o dev server rodando, abra `/`, role até o footer e confirme os três textos corrigidos.

- [ ] **Step 5: Commit**

```bash
git add src/components/Footer.tsx
git commit -m "fix(landing): corrige módulos, qualifica estatística e atualiza ano no Footer"
```

---

### Task 10: Verificação final de todo o site

**Files:**
- Nenhum arquivo novo — só verificação.

**Interfaces:**
- Consumes: todas as tasks anteriores concluídas.
- Produces: nada.

- [ ] **Step 1: Sweep de grep confirmando que nenhum resíduo ficou para trás**

Run, a partir de `zapfyforkids/src`:

```bash
grep -rn "8 a 16\|5 módulos\|5 modulos" . ; echo "exit: $?"
grep -rn "+500" . ; echo "exit: $?"
grep -rn "navigate('/waitlist')\|navigate(\"/waitlist\")" . ; echo "exit: $?"
grep -rn "© 2024" . ; echo "exit: $?"
grep -rln "ZapfyWaitlist\|pages/Waitlist" . ; echo "exit: $?"
```

Expected: todos os `grep` acima devem retornar **exit code 1** (nenhuma ocorrência). Se algum retornar ocorrências, volte à task correspondente e corrija antes de prosseguir.

- [ ] **Step 2: Build final**

Run: `npm run build`
Expected: build limpo, sem warnings de import quebrado.

- [ ] **Step 3: Checagem visual completa no navegador**

Com `npm run dev` rodando:
1. Abra `/` e role a página inteira, do Hero ao Footer — confirme visualmente que nenhuma seção quebrou (nenhum texto cortado, nenhum bloco vazio onde o depoimento/bônus foram removidos).
2. Confirme que todo botão de CTA na home ("Garantir Acesso Antecipado", "Experimentar Ensinar Junto", "Quero Ver Meu Filho Usando", "Começar grátis agora", "Começar grátis · upgrade depois", "Começar Agora Gratuitamente") leva para `/founders`.
3. Abra `/founders` diretamente e complete o formulário com um nome e e-mail de teste — confirme que o toast de sucesso aparece e que a tela de "Você está na lista! 🎉" é exibida.
4. Abra `/waitlist` diretamente e confirme o redirect automático para `/founders`.
5. Redimensione para viewport mobile (~390px) e repita a checagem do Hero, BenefitsForKids e `/founders`.

- [ ] **Step 4: Commit final (se sobrou algo solto)**

Se o Step 1 ou o Step 3 revelarem qualquer ajuste pendente, aplique, rode `npm run build` de novo, e:

```bash
git add <arquivos-ajustados>
git commit -m "fix(landing): ajustes finais da verificação de /founders + home"
```

Se nada sobrou, esta task não gera commit — só confirma que a branch está pronta para revisão final antes de qualquer merge/deploy (que segue precisando de aprovação explícita separada).
