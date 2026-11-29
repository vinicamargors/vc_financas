import { describe, expect, it } from 'vitest'
import { DELETABLE_SOURCES, isDeletableSource, parseDeleteId } from './delete'

describe('exclusão de lançamentos', () => {
  it('só manual e atalho são excluíveis; pluggy nunca', () => {
    expect(isDeletableSource('manual')).toBe(true)
    expect(isDeletableSource('shortcut')).toBe(true)
    expect(isDeletableSource('pluggy')).toBe(false)
    expect(isDeletableSource('')).toBe(false)
    expect(isDeletableSource(null)).toBe(false)
    expect([...DELETABLE_SOURCES]).not.toContain('pluggy')
  })
  it('valida o id como uuid', () => {
    expect(parseDeleteId('33333333-3333-4333-8333-333333333333')).toBe('33333333-3333-4333-8333-333333333333')
    expect(parseDeleteId('1; drop')).toBeNull()
    expect(parseDeleteId('')).toBeNull()
  })
})
