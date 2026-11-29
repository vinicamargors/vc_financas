'use client'

import { useFormStatus } from 'react-dom'

/** Desabilita enquanto o envio está em andamento; cliques repetidos são ignorados. */
export function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" className="btn" disabled={pending} aria-disabled={pending} onClick={(e) => pending && e.preventDefault()}>
      {pending ? 'Salvando…' : 'Lançar'}
    </button>
  )
}
