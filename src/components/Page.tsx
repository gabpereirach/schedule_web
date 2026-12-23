import { useEffect, type ReactNode } from 'react'

type Tone = 'pink' | 'plain' | 'blue' | 'orange' | 'yellow'

/** Gabarit commun : fond de couleur, titre, introduction et titre de l'onglet. */
export default function Page({ tone, title, intro, children }: { tone: Tone; title: string; intro?: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title} | Rek`
  }, [title])
  return (
    <div className={`page ${tone}`}>
      <div className="in">
        <div className="intro"><h1>{title}</h1>{intro && <p>{intro}</p>}</div>
        {children}
      </div>
    </div>
  )
}
