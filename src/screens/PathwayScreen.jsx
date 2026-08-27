import { Fragment } from 'react'
import { Check, Lock, Star, Rocket, ClipboardList, Store, Dice5, Trophy } from 'lucide-react'
import { C } from '../tokens'
import { MODULES, isFirstUnitOfModule } from '../data/modules'
import { useZapfy } from '../context/ZapfyContext'
import Header from '../components/Header'
import XPBar from '../components/XPBar'
import ZappyWithSkin from '../components/ZappyWithSkin'
import ZappyCompanion from '../components/ZappyCompanion'
import ZappyWelcomeBack from '../components/ZappyWelcomeBack'
import { useHeartTimer } from '../hooks/useHeartTimer'
import { getCopy } from '../lib/copy'
import { getMissions } from '../lib/missions'
import { levelFromXp, xpPct, titleForLevel, rewardForLesson } from '../lib/economy'

const ZIGZAG = ['mr-auto ml-8', 'mx-auto', 'ml-auto mr-8', 'mx-auto']

// Atalho compacto da fila acima da trilha. Substitui os cards de largura
// total: mesma informação, uma fração da altura.
function Chip({ icon, label, value, badge, badgeColor, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        flexShrink: 0,
        display: 'flex', alignItems: 'center', gap: 8,
        height: 40, padding: '0 12px',
        background: C.card,
        border: `1.5px solid ${C.border}`,
        borderRadius: 14,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform .09s var(--ease-expo)',
      }}
      onTouchStart={e => { if (onClick) e.currentTarget.style.transform = 'scale(0.96)' }}
      onTouchEnd={e => { e.currentTarget.style.transform = '' }}
      onMouseDown={e => { if (onClick) e.currentTarget.style.transform = 'scale(0.96)' }}
      onMouseUp={e => { e.currentTarget.style.transform = '' }}
      onMouseLeave={e => { e.currentTarget.style.transform = '' }}
    >
      {icon}
      <span style={{ fontSize: 13, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap' }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 600, color: C.inkSoft, whiteSpace: 'nowrap' }}>{value}</span>
      {badge && (
        <span style={{
          fontSize: 12, fontWeight: 800, color: badgeColor,
          whiteSpace: 'nowrap',
        }}>
          {badge}
        </span>
      )}
    </button>
  )
}

function InfoCard({ icon, title, sub, badge, badgeColor, badgeBg, onClick }) {
  return (
    <button onClick={onClick}
      style={{
        margin: '0 16px 12px',
        width: 'calc(100% - 32px)',
        background: '#131D33',
        borderRadius: 18,
        padding: '11px 14px',
        display: 'flex', alignItems: 'center', gap: 12,
        textAlign: 'left',
        boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 4px 24px rgba(0,0,0,0.35)',
        border: '1.5px solid rgba(255,255,255,0.08)',
        transition: 'transform .09s var(--ease-expo)',
        cursor: onClick ? 'pointer' : 'default',
      }}
      onMouseDown={e => { if (onClick) e.currentTarget.style.transform = 'scale(0.97)' }}
      onMouseUp={e => { e.currentTarget.style.transform = '' }}
      onMouseLeave={e => { e.currentTarget.style.transform = '' }}
      onTouchStart={e => { if (onClick) e.currentTarget.style.transform = 'scale(0.97)' }}
      onTouchEnd={e => { e.currentTarget.style.transform = '' }}
    >
      <div style={{
        fontSize: 22, lineHeight: 1, flexShrink: 0,
        width: 44, height: 44, borderRadius: 13,
        background: 'rgba(255,255,255,0.05)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 13.5,
          color: C.ink, margin: 0, lineHeight: 1.2,
        }}>
          {title}
        </p>
        <p style={{ fontSize: 11.5, fontWeight: 600, color: C.inkSoft, margin: '3px 0 0' }}>
          {sub}
        </p>
      </div>
      {badge && (
        <span style={{
          background: badgeBg || C.primaryLt,
          color: badgeColor || C.primary,
          borderRadius: 9, padding: '4px 10px',
          fontSize: 11, fontWeight: 800, flexShrink: 0,
        }}>
          {badge}
        </span>
      )}
    </button>
  )
}

export default function PathwayScreen({ onNav }) {
  const { state, dispatch } = useZapfy()
  const { nextRegenIn } = useHeartTimer()

  const getModuleStatus = (mod) => {
    if (state.completedModules.includes(mod.id)) return 'done'
    return 'active'
  }

  // A primeira unidade não concluída da trilha inteira é a "próxima" — só ela
  // ganha destaque. Antes toda unidade pendente era 'active', então a tela
  // enchia de balões "COMECE!" competindo entre si e nenhum passo era o próximo.
  // As demais seguem abertas (o Zapfy não tranca conteúdo), só sem destaque.
  const nextUnitId = MODULES
    .flatMap(m => m.units)
    .find(u => !state.completedUnits.includes(u.id))?.id

  const getUnitStatus = (unit) => {
    if (state.completedUnits.includes(unit.id)) return 'done'
    if (unit.id === nextUnitId) return 'active'
    return 'open'
  }

  const pct        = xpPct(state.xp)
  const level      = levelFromXp(state.xp)
  const title      = titleForLevel(level)
  const missions   = getMissions(state.streak)
  const wager      = state.streakWager
  const doneMissions = missions.filter(m => m.done).length
  const allDone    = doneMissions === missions.length
  const pendingXP  = missions.filter(m => !m.done).reduce((s, m) => s + m.reward.xp, 0)
  const lessonXP   = rewardForLesson({ xp2xActive: state.xp2xActive }).xp

  return (
    <div style={{
      minHeight: '100vh', paddingBottom: 96,
      backgroundColor: C.bg,
      backgroundImage: `
        radial-gradient(ellipse at 18% 0%, rgba(77,127,255,0.22) 0%, transparent 48%),
        radial-gradient(ellipse at 85% 5%, rgba(165,125,255,0.16) 0%, transparent 42%),
        radial-gradient(circle at 1.5px 1.5px, rgba(255,255,255,0.045) 1.5px, transparent 0)
      `,
      backgroundSize: 'auto, auto, 30px 30px',
      backgroundRepeat: 'no-repeat, no-repeat, repeat',
    }}>
      <Header state={state} nextRegenIn={nextRegenIn} />

      {/* Nível + XP numa linha só. O greeting saiu daqui: ele repetia o que o
          Zappy já diz logo abaixo, e cada bloco acima da trilha empurra a
          próxima lição para fora da primeira tela. */}
      <div style={{ padding: '10px 16px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: C.inkSoft }}>
            Nível {level} ·{' '}
            <span style={{ color: C.primary, fontFamily: 'var(--font-display)' }}>{title}</span>
          </span>
          <span style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft }}>{state.xp} XP</span>
        </div>
        <XPBar pct={pct} />
      </div>

      {/* Abraço de boas-vindas no retorno (1x por sessão) */}
      <ZappyWelcomeBack />

      {/* Companheiro vivo — humor do Zappy + reação ao toque */}
      <ZappyCompanion />

      {/* Atalhos em fila rolável. Antes eram três cards empilhados que sozinhos
          comiam ~200px e jogavam a primeira lição para fora da tela inicial —
          no Duolingo você abre o app e a próxima lição está ali. */}
      <div style={{
        display: 'flex', gap: 8, overflowX: 'auto', padding: '2px 16px 12px',
        scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch',
      }}>
        <Chip
          icon={allDone ? <Check size={15} strokeWidth={3} color={C.success} /> : <ClipboardList size={15} color={C.warning} />}
          label="Missões"
          value={allDone ? 'feitas' : `${doneMissions}/${missions.length}`}
          badge={allDone ? null : `+${pendingXP} XP`}
          badgeColor={C.warning}
          onClick={() => onNav('missions')}
        />

        {state.company && (
          <Chip
            icon={<Store size={15} color={C.primary} />}
            label={state.company.name}
            value={state.company.isFounder ? 'founder' : 'ativa'}
            onClick={() => onNav('companyRevenue')}
          />
        )}

        {wager && !wager.completed && (
          <Chip
            icon={<Dice5 size={15} color={C.purple} />}
            label="Aposta"
            value={`${7 - (state.streak - wager.startStreak)} dias`}
            badge={`+${wager.betAmount * 2}`}
            badgeColor={C.purple}
          />
        )}

        {wager?.won && (
          <Chip
            icon={<Trophy size={15} color={C.success} />}
            label="Aposta vencida"
            value={`+${wager.betAmount * 2}`}
            badge="Coletar"
            badgeColor={C.success}
            onClick={() => dispatch({ type: 'COLLECT_WAGER' })}
          />
        )}
      </div>

      {/* Module sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '4px 12px 8px' }}>
        {MODULES.map((mod, modIdx) => {
          const status = getModuleStatus(mod)
          const locked = status === 'locked'
          const done   = status === 'done'
          const completedCount = mod.units.filter(u => state.completedUnits.includes(u.id)).length
          const headerBg = locked ? '#94A3B8' : done ? C.success : mod.color

          return (
            <div key={mod.id} className="card-rise stagger"
              style={{ '--i': modIdx }}>

              {/* Banner do módulo — padrão Duolingo: rótulo pequeno em caixa alta,
                  título grande, e o progresso separado por um divisor à direita.
                  Gruda no topo enquanto a trilha rola, então a criança nunca
                  perde de vista em que módulo está. */}
              <div style={{
                position: 'sticky', top: 0, zIndex: 20,
                background: headerBg,
                margin: '0 16px',
                borderRadius: 16,
                padding: '12px 16px',
                display: 'flex', alignItems: 'center', gap: 14,
                marginBottom: 4,
                boxShadow: `0 4px 0 ${done ? C.successDk : locked ? '#6B7A8F' : mod.colorDk || 'rgba(0,0,0,0.25)'}`,
              }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <p style={{
                    fontSize: 11, fontWeight: 800, letterSpacing: '0.08em',
                    color: 'rgba(255,255,255,0.78)', margin: 0, textTransform: 'uppercase',
                  }}>
                    Módulo {mod.id} · {mod.tag}
                  </p>
                  <p style={{
                    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 19,
                    color: 'white', margin: '2px 0 0', lineHeight: 1.15,
                    textShadow: '0 1px 3px rgba(0,0,0,0.18)',
                  }}>
                    {mod.name}
                  </p>
                </div>

                {/* Progresso na direita, atrás de um divisor — é o lugar onde o
                    Duolingo põe o guia da unidade. */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0,
                  borderLeft: '1px solid rgba(255,255,255,0.28)', paddingLeft: 14,
                  alignSelf: 'stretch',
                }}>
                  {done
                    ? <Check size={20} strokeWidth={3} color="white" />
                    : locked
                      ? <Lock size={17} color="rgba(255,255,255,0.85)" />
                      : mod.isCompanyCreation
                        ? <Rocket size={19} color="white" />
                        : (
                          <span style={{
                            fontFamily: 'var(--font-display)', fontWeight: 800,
                            fontSize: 15, color: 'white', whiteSpace: 'nowrap',
                          }}>
                            {completedCount}/{mod.units.length}
                          </span>
                        )}
                </div>
              </div>

              {/* Company creation CTA */}
              {mod.isCompanyCreation && (
                <div style={{
                  padding: '16px 16px 20px',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                }}>
                  {!locked && !state.company ? (
                    <>
                      <p style={{ fontSize: 13, textAlign: 'center', fontWeight: 600, color: C.inkSoft, margin: 0 }}>
                        Hora de criar sua empresa e virar empreendedor de verdade!
                      </p>
                      <button onClick={() => onNav('companyCreation')}
                        className="btn-accent"
                        style={{
                          padding: '0 28px', height: 44, borderRadius: 14,
                          fontFamily: 'var(--font-display)', fontWeight: 800,
                          fontSize: 13, color: 'white', border: 'none', cursor: 'pointer',
                        }}>
                        Criar minha empresa →
                      </button>
                    </>
                  ) : state.company ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Check size={18} color={C.success} strokeWidth={3} />
                      <span style={{ fontSize: 13, fontWeight: 700, color: C.success }}>
                        {state.company.name} — fundada!
                      </span>
                    </div>
                  ) : (
                    <p style={{ fontSize: 13, textAlign: 'center', fontWeight: 600, color: C.inkSoft, margin: 0 }}>
                      Complete o Módulo 1 primeiro 🔒
                    </p>
                  )}
                </div>
              )}

              {/* Unit nodes — zigzag path */}
              {mod.units.length > 0 && (
                <div style={{
                  padding: '16px 0 24px',
                  display: 'flex', flexDirection: 'column', alignItems: 'stretch',
                  opacity: locked ? 0.45 : 1,
                }}>
                  {mod.units.map((unit, idx) => {
                    const uStatus  = locked ? 'locked' : getUnitStatus(unit)
                    const isDone   = uStatus === 'done'
                    const isActive = uStatus === 'active'
                    const isLocked = uStatus === 'locked'
                    const isLast   = idx === mod.units.length - 1
                    const pos      = ZIGZAG[idx % 4]
                    const size     = isActive ? 78 : 64

                    const open = () => {
                      const firstMod = isFirstUnitOfModule(unit.id)
                      const introSeen = firstMod && state.seenModuleIntros?.includes(firstMod.id)
                      if (firstMod && !introSeen) {
                        onNav('moduleVideo', { moduleId: firstMod.id, unitId: unit.id, lessonId: unit.lessonId })
                      } else {
                        onNav('lesson', { unitId: unit.id, lessonId: unit.lessonId })
                      }
                    }

                    // Seta do card aponta para onde o nó está no zigzag.
                    const arrowPos = idx % 4 === 0 ? { left: 54 }
                      : idx % 4 === 2 ? { right: 54 }
                      : { left: '50%', marginLeft: -9 }

                    return (
                      <Fragment key={unit.id}>

                        <div
                          className={`flex flex-col items-center ${pos}`}
                          style={{ width: 92 }}>

                          <div style={{ position: 'relative' }}>
                            <button
                              onClick={isLocked ? undefined : open}
                              disabled={isLocked}
                              className={isActive ? 'node-active' : ''}
                              style={{
                                width: size, height: size, borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: `4px solid ${isDone ? C.successDk : isActive ? mod.color : C.locked}`,
                                background: isDone ? C.success : isActive ? mod.color : '#1E2D45',
                                boxShadow: isActive
                                  ? `0 6px 0 ${mod.color}CC, 0 8px 24px ${mod.color}70`
                                  : isDone
                                    ? `0 5px 0 ${C.successDk}, 0 6px 16px ${C.success}40`
                                    : '0 5px 0 #16202F',
                                cursor: isLocked ? 'default' : 'pointer',
                                transition: 'transform .09s var(--ease-expo)',
                              }}
                              onMouseDown={e => { if (!isLocked) e.currentTarget.style.transform = 'translateY(4px) scale(0.97)' }}
                              onMouseUp={e => { e.currentTarget.style.transform = '' }}
                              onMouseLeave={e => { e.currentTarget.style.transform = '' }}
                              onTouchStart={e => { if (!isLocked) e.currentTarget.style.transform = 'translateY(4px) scale(0.97)' }}
                              onTouchEnd={e => { e.currentTarget.style.transform = '' }}
                            >
                              {isDone
                                ? <Check size={26} color="white" strokeWidth={3} />
                                : isLocked
                                  ? <Lock size={17} color="rgba(255,255,255,0.5)" />
                                  : <Star size={isActive ? 24 : 20} fill="white" color="white"
                                      style={{ opacity: isActive ? 1 : 0.5 }} />}
                            </button>

                            {isActive && (
                              <div className="zappy-float pointer-events-none"
                                style={{ position: 'absolute', right: -40, top: -4 }}>
                                <ZappyWithSkin mood="happy" size={42} />
                              </div>
                            )}
                          </div>

                          {/* O nó ativo não repete o título: o card logo abaixo
                              já diz qual é a lição. */}
                          {!isActive && (
                            <p style={{
                              fontSize: 13, fontWeight: 700, textAlign: 'center',
                              lineHeight: 1.25, marginTop: 8,
                              color: isLocked ? C.locked : C.inkSoft,
                              maxWidth: 92,
                            }}>
                              {unit.title}
                            </p>
                          )}

                          {!isLast && !isActive && (
                            <div style={{
                              width: 0, height: 26, marginTop: 6,
                              borderLeft: `2.5px ${isDone ? 'solid' : 'dashed'} ${isDone ? mod.color : C.border}`,
                            }} />
                          )}
                        </div>

                        {/* Card do próximo passo, ancorado no nó acima — é o
                            "START +20 XP" do Duolingo. Diz o que é a lição e
                            quanto ela paga antes de a criança tocar em nada,
                            no lugar do antigo badge "COMECE!". */}
                        {isActive && (
                          <div className="pop-in" style={{
                            position: 'relative',
                            margin: '14px 4px 20px', padding: 14, borderRadius: 18,
                            background: mod.color,
                            boxShadow: `0 5px 0 ${mod.colorDk || 'rgba(0,0,0,0.3)'}, 0 10px 28px ${mod.color}55`,
                          }}>
                            <div style={{
                              position: 'absolute', top: -9, width: 18, height: 18,
                              background: mod.color, transform: 'rotate(45deg)',
                              borderRadius: 3, ...arrowPos,
                            }} />
                            <p style={{
                              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16,
                              color: 'white', margin: 0, lineHeight: 1.2, position: 'relative',
                            }}>
                              {unit.title}
                            </p>
                            <button
                              onClick={open}
                              style={{
                                marginTop: 12, width: '100%', height: 46, borderRadius: 14,
                                background: 'white', border: 'none', cursor: 'pointer',
                                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14,
                                letterSpacing: '0.04em', textTransform: 'uppercase',
                                color: mod.color, boxShadow: '0 3px 0 rgba(0,0,0,0.18)',
                                transition: 'transform .09s var(--ease-expo)',
                                position: 'relative',
                              }}
                              onMouseDown={e => { e.currentTarget.style.transform = 'translateY(3px)' }}
                              onMouseUp={e => { e.currentTarget.style.transform = '' }}
                              onMouseLeave={e => { e.currentTarget.style.transform = '' }}
                              onTouchStart={e => { e.currentTarget.style.transform = 'translateY(3px)' }}
                              onTouchEnd={e => { e.currentTarget.style.transform = '' }}
                            >
                              Começar +{lessonXP} XP
                            </button>
                          </div>
                        )}
                      </Fragment>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
