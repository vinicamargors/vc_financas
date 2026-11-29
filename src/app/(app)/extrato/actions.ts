'use server'

import { revalidatePath } from 'next/cache'
import { DELETABLE_SOURCES, parseDeleteId } from '@/lib/manual/delete'
import { createServerSupabase, requireUser } from '@/lib/supabase/server'
import { loadStatementPage, type StatementPage } from '@/lib/queries/statement'
import { isFilter } from '@/lib/queries/statement-page'
import { parseRange } from '@/lib/analysis/period'

/** Próxima página do extrato (cursor null = primeira página do filtro). */
export async function loadMoreStatement(cursor: string | null, filter: string, start: string, end: string): Promise<StatementPage> {
  await requireUser()
  if (!isFilter(filter)) throw new Error('Filtro inválido')
  const range = parseRange(start, end)
  if (!range) throw new Error('Período inválido')
  return loadStatementPage({ cursor, filter, range })
}

/** Exclui (soft delete) um lançamento manual/Atalho do próprio usuário. Linhas da Pluggy nunca. */
export async function deleteEntryAction(id: string): Promise<{ ok: boolean }> {
  const user = await requireUser()
  const txId = parseDeleteId(id)
  if (!txId) return { ok: false }
  const db = await createServerSupabase()
  const { data, error } = await db
    .from('transactions')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', txId)
    .eq('user_id', user.id)
    .in('source', [...DELETABLE_SOURCES])
    .is('deleted_at', null)
    .select('id')
  if (error || !data?.length) return { ok: false }
  for (const p of ['/', '/extrato', '/pagamento', '/gastos', '/relatorio']) revalidatePath(p)
  return { ok: true }
}
