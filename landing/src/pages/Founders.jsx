import { useState } from 'react'
import { ArrowLeft, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Footer from '../sections/Footer.jsx'
import { enviarParaListaDeEspera } from '../lib/waitlist.js'

/**
 * PÁGINA — /founders
 * Página dedicada de acesso antecipado, para links externos (campanha,
 * canal alumni, anúncios) — separada da home de apresentação do produto.
 * Mesmo destino de dado (tabela `waitlist`) e mesmo design system da home;
 * sem seções de apresentação, só a promessa de founder + o formulário.
 */
export default function Founders() {
  const [estado, setEstado] = useState('idle') // idle | enviando | enviado | erro
  const [email, setEmail] = useState('')

  async function aoEnviar(evento) {
    evento.preventDefault()
    const emailLimpo = email.trim()
    setEmail(emailLimpo)
    setEstado('enviando')
    try {
      await enviarParaListaDeEspera(emailLimpo)
      setEstado('enviado')
    } catch {
      setEstado('erro')
    }
  }

  function trocarEmail() {
    setEstado('idle')
  }

  return (
    <>
      <header className="bg-shell text-white">
        <nav className="border-b border-white/5">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
            <Link to="/" className="flex items-center gap-2">
              <img src="/zappy/logo-mark.svg" alt="" className="h-8 w-8" />
              <span className="font-display text-2xl font-extrabold text-white">
                Zapfy
              </span>
            </Link>
            <Link
              to="/"
              className="flex items-center gap-1.5 text-sm font-semibold text-white/70 hover:text-white"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar
            </Link>
          </div>
        </nav>

        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-16 text-center md:px-8 md:py-24">
          <p className="rise rise-1 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90">
            <Zap size={13} className="text-coin" aria-hidden="true" />
            Para pais empreendedores com filhos de 8 a 14 anos
          </p>

          <img
            src="/zappy/celebrando.png"
            alt=""
            className="rise rise-2 float mt-6 w-40 md:w-52"
          />

          <h1 className="rise rise-2 mt-4 text-4xl font-extrabold leading-[1.1] md:text-6xl">
            Seu filho vai ser um dos primeiros{' '}
            <span className="text-coin">founders</span> do Zapfy
          </h1>
          <p className="rise rise-3 mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            Entre na lista de espera e garanta a vaga na primeira turma —
            missões de 5 minutos por dia, da primeira ideia à primeira venda.
          </p>

          {estado === 'enviado' ? (
            <div className="rise rise-4 mt-8" role="status">
              <p className="max-w-md rounded-btn bg-success/15 px-6 py-4 text-base font-bold text-success">
                Pronto! <span className="break-all">{email}</span> está na
                lista de espera — a gente avisa quando o acesso abrir.
              </p>
              <button
                type="button"
                onClick={trocarEmail}
                className="mt-3 text-sm font-semibold text-white/60 underline underline-offset-4 hover:text-white"
              >
                Digitei errado — usar outro e-mail
              </button>
            </div>
          ) : (
            <>
              <form
                onSubmit={aoEnviar}
                className="rise rise-4 mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="email-founders" className="sr-only">
                  Seu melhor e-mail
                </label>
                <input
                  id="email-founders"
                  type="email"
                  required
                  value={email}
                  onChange={(evento) => setEmail(evento.target.value)}
                  placeholder="Seu melhor e-mail"
                  disabled={estado === 'enviando'}
                  className="w-full rounded-btn border-2 border-white/20 bg-white px-5 py-4 text-base font-semibold text-ink placeholder:text-ink-soft/60 focus:border-accent focus:outline-none disabled:opacity-60"
                />
                <Button
                  type="submit"
                  variant="accent"
                  className="shrink-0"
                  disabled={estado === 'enviando'}
                >
                  {estado === 'enviando'
                    ? 'Enviando…'
                    : 'Garantir vaga de founder'}
                </Button>
              </form>
              {estado === 'erro' ? (
                <p
                  className="mt-3 text-sm font-semibold text-danger"
                  role="alert"
                >
                  Não conseguimos registrar seu e-mail agora. Tenta de novo em
                  instantes?
                </p>
              ) : (
                <p className="mt-3 text-sm text-white/50">
                  Sem spam: a gente só escreve para avisar quando o acesso
                  abrir.
                </p>
              )}
            </>
          )}
        </div>
      </header>

      <Footer />
    </>
  )
}
