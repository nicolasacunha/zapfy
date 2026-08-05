/**
 * Envio de e-mail para a tabela `waitlist` no Supabase de produção do Zapfy
 * ("Zapfy REAL"). A chave é a anon/publishable — pública por design; RLS só
 * permite insert (ninguém lê a lista com ela). E-mail repetido (409) conta
 * como sucesso. Compartilhado entre CtaFinal (home) e a página /founders.
 */
const SUPABASE_URL = 'https://lokdzgjldehodjmqebjm.supabase.co'
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

export async function enviarParaListaDeEspera(email) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/waitlist`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ email, name: null, phone: null }),
  })
  if (!res.ok && res.status !== 409) {
    throw new Error(`waitlist insert falhou: ${res.status}`)
  }
}
