import { useState } from 'react'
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

export default function StreakStartScreen({ onNav }) {
  const { state } = useZapfy()

  // Normalmente 1 — mas quem já vinha jogando antes desta tela existir chega
  // aqui com sequência maior, e mostrar "1" seria mentira na cara dela.
  const streak = Math.max(1, state.streak || 1)

  // Nunca abrir numa meta já batida: o compromisso tem que apontar pra frente.
  const [goal, setGoal] = useState(
    (STREAK_GOALS.find(g => g.days > streak) || STREAK_GOALS[STREAK_GOALS.length - 1]).days
  )

  // Segunda = 0, pra alinhar com WEEKDAYS acima.
  const todayIdx = (new Date().getDay() + 6) % 7
  const firstLit = Math.max(0, todayIdx - streak + 1)

  const confirm = () => {
    setStreakGoal(goal)
    hapticSuccess()
    onNav('reminderPriming')
  }

  return (
    <div className="min-h-screen flex flex-col px-6 pt-10 pb-8" style={{ background: C.bg }}>

      <div className="flex flex-col items-center card-rise stagger" style={{ '--i': 0 }}>
        <div className="zappy-float">
          <Zappy mood="chama" size={104} />
        </div>
      </div>

      {/* O número é o protagonista — não o texto em volta dele. */}
      <div className="flex flex-col items-center mt-4 card-rise stagger" style={{ '--i': 1 }}>
        <span className="font-display font-extrabold leading-none" style={{ fontSize: 72, color: C.accent }}>{streak}</span>
        <span className="text-base font-bold mt-2" style={{ color: C.ink }}>
          {streak === 1 ? 'dia de sequência' : 'dias de sequência'}
        </span>
      </div>

      {/* Semana visível: o que já acendeu e o que ainda está apagado. */}
      <div className="flex justify-between mt-8 card-rise stagger" style={{ '--i': 2 }}>
        {WEEKDAYS.map((d, i) => {
          const done = i >= firstLit && i <= todayIdx
          return (
            <div key={i} className="flex flex-col items-center gap-2" style={{ width: 40 }}>
              <span className="font-bold" style={{ fontSize: 13, color: done ? C.ink : C.inkSoft }}>{d}</span>
              <div
                className="flex items-center justify-center rounded-full"
                style={{
                  width: 36, height: 36,
                  background: done ? C.accentLt : C.card,
                  border: `2px solid ${done ? C.accent : C.border}`,
                }}
              >
                {done && <span style={{ fontSize: 16 }}>🔥</span>}
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-center text-sm mt-6 card-rise stagger" style={{ color: C.inkSoft, '--i': 3 }}>
        Se você não voltar amanhã, ela zera e recomeça do 1.
      </p>

      {/* A meta é escolhida, não atribuída — é o que transforma em compromisso. */}
      <div className="mt-8 card-rise stagger" style={{ '--i': 4 }}>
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

      <div className="mt-auto pt-8 card-rise stagger" style={{ '--i': 5 }}>
        <Btn onClick={confirm} variant="accent" size="lg" full>
          É isso que eu vou fazer
        </Btn>
      </div>
    </div>
  )
}
