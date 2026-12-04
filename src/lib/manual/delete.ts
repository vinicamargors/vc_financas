import { parseEntryId } from './form'

/** Só lançamentos feitos à mão (Lançar ou Atalho) podem ser excluídos; linhas da Pluggy nunca. */
export const DELETABLE_SOURCES = ['manual', 'shortcut'] as const

export function isDeletableSource(source: string | null | undefined): boolean {
  return (DELETABLE_SOURCES as readonly string[]).includes(source ?? '')
}

export function parseDeleteId(raw: string | null): string | null {
  return parseEntryId(raw)
}
