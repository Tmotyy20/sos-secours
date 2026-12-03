import { Fragment } from 'react'

/** Renders text and highlights every "[À CONFIRMER CLIENT : …]" placeholder. */
export function MarkedText({ text }: { text: string }) {
  const parts = text.split(/(\[À CONFIRMER CLIENT[^\]]*\])/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('[À CONFIRMER CLIENT') ? (
          <mark key={i} className="bg-transparent text-accent">{p}</mark>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}
