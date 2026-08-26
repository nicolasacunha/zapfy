import { describe, it, expect } from 'vitest'
import { inferCompanyType, skillsFromProgress, pendingModuleMissions } from './domain'
import { MODULES } from '../data/modules'

describe('inferCompanyType', () => {
  it('produto físico → loja', () => {
    expect(inferCompanyType({ 'm2-nome': ['Produto físico caseiro'] })).toBe('loja')
  })

  it('digital (por m2-nome ou por tecnologia em m1) → digital', () => {
    expect(inferCompanyType({ 'm2-nome': ['Digital / app'] })).toBe('digital')
    expect(inferCompanyType({ 'm1-ideia': ['Tecnologia e games'] })).toBe('digital')
  })

  it('serviço (por m2 ou desenho/estudos em m1) → servico', () => {
    expect(inferCompanyType({ 'm2-nome': ['Serviço sob demanda'] })).toBe('servico')
    expect(inferCompanyType({ 'm1-ideia': ['Desenho e arte'] })).toBe('servico')
    expect(inferCompanyType({ 'm1-ideia': ['Estudos e reforço'] })).toBe('servico')
  })

  it('sem escolhas → null', () => {
    expect(inferCompanyType(null)).toBeNull()
    expect(inferCompanyType({})).toBeNull()
  })
})

describe('skillsFromProgress', () => {
  it('sem unidades: só a habilidade com base começa acima de 0', () => {
    expect(skillsFromProgress(0).map(s => s.pct)).toEqual([20, 0, 0, 0])
  })

  it('escala por unidade concluída', () => {
    // base 20 + 3*10 = 50; 3*8=24; 3*5=15; 3*4=12
    expect(skillsFromProgress(3).map(s => s.pct)).toEqual([50, 24, 15, 12])
  })

  it('faz clamp em 100', () => {
    expect(skillsFromProgress(100).every(s => s.pct === 100)).toBe(true)
  })

  it('preserva os nomes de domínio', () => {
    expect(skillsFromProgress(1)[0].name).toBe('Identificar oportunidades')
  })
})

describe('pendingModuleMissions', () => {
  const mods = [
    { id: 1, mission: { type: 'real-world' }, units: [{ id: 'm1-u1' }, { id: 'm1-u2' }] },
    { id: 2, mission: { type: 'canvas'     }, units: [], isCompanyCreation: true },
    { id: 3, mission: { type: 'real-world' }, units: [{ id: 'm3-u1' }] },
    { id: 4, units: [{ id: 'm4-u1' }] },
  ]

  it('módulo com unidades completas e sem relatório fica pendente', () => {
    const state = { completedUnits: ['m1-u1', 'm1-u2'], missionReports: {} }
    expect(pendingModuleMissions(mods, state).map(m => m.id)).toEqual([1])
  })

  it('módulo com unidades pela metade não conta — a missão ainda não foi oferecida', () => {
    const state = { completedUnits: ['m1-u1'], missionReports: {} }
    expect(pendingModuleMissions(mods, state)).toEqual([])
  })

  it('missão já entregue sai da lista', () => {
    const state = {
      completedUnits: ['m1-u1', 'm1-u2', 'm3-u1'],
      missionReports: { 1: { problem: 'fila do lanche' } },
    }
    expect(pendingModuleMissions(mods, state).map(m => m.id)).toEqual([3])
  })

  it('ignora a missão canvas — a criação da empresa tem CTA próprio no Pathway', () => {
    const state = { completedUnits: [], missionReports: {} }
    expect(pendingModuleMissions(mods, state).map(m => m.id)).not.toContain(2)
  })

  it('ignora módulo sem missão', () => {
    const state = { completedUnits: ['m4-u1'], missionReports: {} }
    expect(pendingModuleMissions(mods, state).map(m => m.id)).not.toContain(4)
  })

  it('preserva a ordem do currículo com várias pendentes', () => {
    const state = { completedUnits: ['m1-u1', 'm1-u2', 'm3-u1'], missionReports: {} }
    expect(pendingModuleMissions(mods, state).map(m => m.id)).toEqual([1, 3])
  })

  it('aguenta estado vazio ou parcial sem quebrar', () => {
    expect(pendingModuleMissions(mods, {})).toEqual([])
    expect(pendingModuleMissions(mods, { completedUnits: ['m1-u1', 'm1-u2'] }).map(m => m.id)).toEqual([1])
    expect(pendingModuleMissions([], { completedUnits: [] })).toEqual([])
  })

  it('currículo real: as 7 missões do mundo real ficam pendentes com tudo concluído', () => {
    const todasUnidades = MODULES.flatMap(m => m.units.map(u => u.id))
    const state = { completedUnits: todasUnidades, missionReports: {} }
    expect(pendingModuleMissions(MODULES, state).map(m => m.id)).toEqual([1, 3, 4, 5, 6, 7, 8])
  })
})
