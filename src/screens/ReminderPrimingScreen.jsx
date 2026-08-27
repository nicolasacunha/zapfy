import { useState } from 'react'
import { C } from '../tokens'
import { useZapfy } from '../context/ZapfyContext'
import Zappy from '../components/Zappy'
import Btn from '../components/Btn'
import zappyFace from '../assets/zappy-face.png'
import {
  requestNotificationPermission,
  refreshReminders,
  getReminderHour,
  previewReminderBody,
} from '../lib/notifications'

// Priming do lembrete — o Zappy pede, o sistema confirma.
//
// O diálogo de notificação do iOS aparece UMA vez na vida do app. Pedir sem
// contexto (era o que o fim do onboarding fazia) gasta esse tiro único no
// momento em que a criança ainda não viu valor nenhum. Aqui ela acabou de
// fechar a primeira sequência, e vê o card exato que vai receber antes de
// decidir — o botão promete o benefício, não a permissão.

export default function ReminderPrimingScreen({ onNav, after }) {
  const { state } = useZapfy()
  const [busy, setBusy] = useState(false)

  // Retoma o caminho que o fim da lição seguiria — missão real, criação da
  // empresa ou a trilha. Estas duas telas se intercalam nele, não o substituem.
  const goOn = () => onNav(after?.screen || 'pathway', after?.ctx)

  const companyName = state.company?.name
  const hour = getReminderHour()

  const accept = async () => {
    if (busy) return
    setBusy(true)
    const granted = await requestNotificationPermission()
    if (granted) {
      await refreshReminders({
        companyName,
        streak: state.streak,
        practicedToday: true,
      })
    }
    goOn()
  }

  return (
    <div className="min-h-screen flex flex-col px-6 pt-12 pb-8" style={{ background: C.bg }}>

      {/* O bloco de decisão fica centrado no espaço livre — sem ele o card
          de preview grudava no topo e sobrava um vão morto até os botões. */}
      <div className="flex-1 flex flex-col justify-center">

      <div className="flex flex-col items-center card-rise stagger" style={{ '--i': 0 }}>
        <div className="zappy-float">
          <Zappy mood="acenando" size={104} />
        </div>
      </div>

      <h1
        className="font-display text-center text-2xl font-extrabold mt-6 card-rise stagger"
        style={{ color: C.ink, '--i': 1 }}
      >
        Quer que eu te chame amanhã?
      </h1>

      <p
        className="text-center text-sm mt-3 card-rise stagger"
        style={{ color: C.inkSoft, '--i': 2 }}
      >
        Um toque por dia, às {hour}h. Nada além disso.
      </p>

      {/* O card real que vai chegar — com o nome da empresa dela, não um exemplo.
          Material claro e translúcido de propósito: notificação no iOS não usa
          a superfície do app, e um card escuro aqui leria como mais um bloco da
          tela em vez do aviso que vai chegar na tela bloqueada. */}
      <div
        className="mt-8 rounded-2xl px-4 py-3 flex gap-3 items-start card-rise stagger"
        style={{
          background: 'rgba(255,255,255,0.16)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          '--i': 3,
        }}
      >
        <img
          src={zappyFace}
          alt=""
          style={{ width: 38, height: 38, borderRadius: 9, objectFit: 'cover', flexShrink: 0 }}
        />
        <div style={{ minWidth: 0 }}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm font-extrabold truncate" style={{ color: C.ink }}>
              {companyName || 'Zapfy'}
            </span>
            <span className="flex-shrink-0" style={{ fontSize: 13, color: 'rgba(230,237,255,0.6)' }}>agora</span>
          </div>
          <p className="text-sm mt-0.5" style={{ color: 'rgba(230,237,255,0.78)' }}>
            {previewReminderBody({ companyName, streak: state.streak })}
          </p>
        </div>
      </div>

      </div>

      <div className="pt-8 flex flex-col gap-3 card-rise stagger" style={{ '--i': 4 }}>
        <Btn onClick={accept} variant="accent" size="lg" full disabled={busy}>
          Pode me lembrar
        </Btn>
        <button
          onClick={goOn}
          className="h-11 text-sm font-bold cursor-pointer select-none"
          style={{ color: C.inkSoft }}
        >
          Agora não
        </button>
      </div>
    </div>
  )
}
