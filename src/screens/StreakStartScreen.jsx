import { useState } from 'react'
import { Flame } from 'lucide-react'
import { C } from '../tokens'
import { useZapfy } from '../context/ZapfyContext'
import Zappy from '../components/Zappy'
import Btn from '../components/Btn'
import { hapticSuccess } from '../lib/haptic'
import { setStreakGoal, STREAK_GOALS } from '../lib/notifications'

// Contrato de ofensiva — aparece UMA vez, quando a primeira sequência nasce.
//
// Antes disso o streak existia só como número no topo da tela: ninguém dizia à
// criança o que ele custa nem pedia compromisso sobre ele. Aqui ele vira objeto
// visível no dia 1, com a consequência dita antes de sumir e uma meta escolhida
// por ela — não imposta.
//
// Voz do Zappy: a consequência é informação, nunca cobrança. "Ela zera" é fato;
// "você vai perder tudo" seria vergonha.

const WEEKDAYS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']

// Branco tintado na direção do âmbar da marca — branco puro sobre laranja
// vibra e endurece a leitura.
const ON_ACCENT = '#FFF6EE'

export default function StreakStartScreen({ onNav }) {
  const { state } = useZapfy()

  // Normalmente 1 — mas quem já vinha jogando antes desta tela existir chega
  // aqui com sequência maior, e mostrar "1" seria mentira na cara dela.
  const streak = Math.max(1, state.streak || 1)

  // Nunca abrir numa meta já batida: o compromisso tem que apontar pra frente.
  // Derivado em vez de estado inicial — se a tela montar antes do reducer
  // hidratar, um useState congelaria a sugestão num streak que ainda era zero.
  const [picked, setPicked] = useState(null)
  const suggested = (STREAK_GOALS.find(g => g.days > streak) || STREAK_GOALS[STREAK_GOALS.length - 1]).days
  const goal = picked ?? suggested
  const setGoal = setPicked

  // Segunda = 0, pra alinhar com WEEKDAYS acima.
  const todayIdx = (new Date().getDay() + 6) % 7
  const firstLit = Math.max(0, todayIdx - streak + 1)

  const confirm = () => {
    setStreakGoal(goal)
    hapticSuccess()
    onNav('reminderPriming')
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: C.bg }}>

      {/* Header full-bleed — o "chapter header" que o design system pede para
          momentos de módulo. O número encosta na margem esquerda em vez de
          ficar centrado: a tela ganha um eixo em vez de um espelho. */}
      <div
        className="px-6 pt-12 pb-14 flex items-center justify-between"
        style={{ background: `linear-gradient(150deg, ${C.accent} 0%, ${C.accentDk} 100%)` }}
      >
        <div className="flex flex-col">
          <span className="font-display font-extrabold leading-none" style={{ fontSize: 76, color: ON_ACCENT }}>
            {streak}
          </span>
          <span className="font-display font-extrabold mt-1" style={{ fontSize: 19, color: ON_ACCENT }}>
            {streak === 1 ? 'dia de sequência' : 'dias de sequência'}
          </span>
        </div>
        <div className="zappy-float">
          <Zappy mood="chama" size={116} />
        </div>
      </div>

      <div className="px-6 pb-8 flex flex-col flex-1">

        {/* A semana sobe por cima do header — dá profundidade e amarra o
            número ao calendário em vez de empilhar dois blocos soltos. */}
        <div
          className="rounded-3xl px-4 py-4 flex justify-between card-rise stagger"
          style={{
            marginTop: -32,
            background: C.card,
            border: `1px solid ${C.border}`,
            boxShadow: '0 12px 28px rgba(0,0,0,0.35)',
            '--i': 0,
          }}
        >
          {WEEKDAYS.map((d, i) => {
            const done = i >= firstLit && i <= todayIdx
            return (
              <div key={i} className="flex flex-col items-center gap-2">
                <span className="font-bold" style={{ fontSize: 13, color: done ? C.ink : C.inkSoft }}>{d}</span>
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: 34, height: 34,
                    background: done ? C.accentLt : 'transparent',
                    border: `2px solid ${done ? C.accent : C.locked}`,
                  }}
                >
                  <Flame
                    size={16}
                    fill={done ? C.accent : 'transparent'}
                    color={done ? C.accent : C.locked}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <p className="text-sm mt-6 card-rise stagger" style={{ color: C.inkSoft, '--i': 1 }}>
          Se você não voltar amanhã, ela zera e recomeça do 1.
        </p>

        {/* A meta é escolhida, não atribuída — é o que transforma em compromisso. */}
        <div className="mt-8 card-rise stagger" style={{ '--i': 2 }}>
          <p className="text-sm font-bold mb-3" style={{ color: C.ink }}>Até onde você vai levar?</p>
          <div className="flex flex-col gap-2">
            {STREAK_GOALS.map(g => {
              const on = goal === g.days
              return (
                <button
                  key={g.days}
                  onClick={() => setGoal(g.days)}
                  className="flex items-center justify-between px-4 rounded-2xl cursor-pointer select-none"
                  style={{
                    height: 56,
                    background: on ? C.primaryLt : C.card,
                    border: `2px solid ${on ? C.primary : C.border}`,
                  }}
                >
                  <span className="text-sm font-extrabold" style={{ color: C.ink }}>{g.days} dias</span>
                  <span className="font-semibold" style={{ fontSize: 13, color: on ? C.ink : C.inkSoft }}>{g.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-auto pt-8 card-rise stagger" style={{ '--i': 3 }}>
          <Btn onClick={confirm} variant="accent" size="lg" full>
            É isso que eu vou fazer
          </Btn>
        </div>
      </div>
    </div>
  )
}
