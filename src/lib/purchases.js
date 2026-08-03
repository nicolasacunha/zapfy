// RevenueCat wrapper — cosmetics + optional Founder subscription
// Para ativar: npm install @revenuecat/purchases-capacitor
// Depois substitua os stubs pelas chamadas reais do SDK

const RC_KEY = import.meta.env.VITE_REVENUECAT_KEY || ''

// Cosméticos (one-time purchases)
export const COSMETICS = {
  skin_golden: {
    id:    'zapfy_skin_golden',
    price: 'R$7,90',
    priceValue: 7.9,
    skin:  'golden',
    name:  'Zappy Dourado',
  },
  skin_astro: {
    id:    'zapfy_skin_astronaut',
    price: 'R$7,90',
    priceValue: 7.9,
    skin:  'astronaut',
    name:  'Zappy Astronauta',
  },
  skin_ninja: {
    id:    'zapfy_skin_ninja',
    price: 'R$7,90',
    priceValue: 7.9,
    skin:  'ninja',
    name:  'Zappy Ninja',
  },
  badge_pack: {
    id:    'zapfy_badge_pack',
    price: 'R$4,90',
    priceValue: 4.9,
    name:  'Pack de Badges',
  },
  founding_pack: {
    id:    'zapfy_founding_pack',
    price: 'R$19,90',
    priceValue: 19.9,
    name:  'Founding Pack',
  },
}

// Assinatura padrão (por conta/perfil de filho) — decidido pelo dono em 03/ago/2026: R$39/mês.
// SKU canônico alinhado com store-metadata.json (zapfy_premium_monthly).
// "Founder" é o nome de marca deste produto pro público geral — o PaywallScreen fica
// como está (decisão do dono em 03/ago/2026), todo assinante vira "Founder".
//
// Separado disso, sem relação com este objeto: existe um CÓDIGO de resgate (ainda não
// implementado) que vai ser enviado exclusivamente aos early adopters da Link School —
// quem resgata ganha 12 meses grátis. Caminho recomendado: Offer Code do App Store
// Connect ligado a este mesmo SKU (zapfy_premium_monthly) — resgata, usa grátis 12
// meses, e ao fim converte pro plano pago automaticamente. Pendência de build: tela/
// fluxo de resgate. Meta: pronto antes da Fase D (abertura do canal alumni) — ver
// product-roadmap.md > Pendências críticas.
export const PRODUCTS = {
  founder: {
    id:         'zapfy_premium_monthly',
    price:      'R$39,00/mês',
    priceValue: 39.0,
  },
}

export async function initializePurchases() {
  if (!RC_KEY) return
}

export async function purchaseCosmetic(productId) {
  if (!RC_KEY) return { success: false, reason: 'not_configured' }
  return { success: false, reason: 'not_configured' }
}

export async function purchasePremium(productId = PRODUCTS.founder.id) {
  if (!RC_KEY) return { success: false, reason: 'not_configured' }
  return { success: false, reason: 'not_configured' }
}

export async function restorePurchases() {
  if (!RC_KEY) return { success: false }
  return { success: false }
}

export async function checkPremiumStatus() {
  if (!RC_KEY) return false
  return false
}
