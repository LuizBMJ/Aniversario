import { useRef } from 'react'
import './PressButton.css'

// Balanço "molenga": gira para os dois lados e vai amortecendo.
const WOBBLE = [
  { transform: 'rotate(0deg) scale(1)' },
  { transform: 'rotate(-16deg) scale(1.04, 0.96)', offset: 0.18 },
  { transform: 'rotate(12deg) scale(0.98, 1.02)', offset: 0.38 },
  { transform: 'rotate(-7deg) scale(1.01, 0.99)', offset: 0.58 },
  { transform: 'rotate(3.5deg)', offset: 0.78 },
  { transform: 'rotate(-1.2deg)', offset: 0.91 },
  { transform: 'rotate(0deg) scale(1)' },
]

export default function PressButton({ src, onActivate, disabled }) {
  const imgRef = useRef(null)

  const handleClick = () => {
    if (disabled) return
    // Reinicia o balanço a cada clique (cancela o anterior, se ainda estiver rodando).
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    imgRef.current?.getAnimations().forEach((a) => a.cancel())
    imgRef.current?.animate(WOBBLE, {
      duration: reduce ? 250 : 750,
      easing: 'ease-out',
    })
    onActivate()
  }

  return (
    <button
      type="button"
      className="pbtn"
      onClick={handleClick}
      disabled={disabled}
      aria-label="Apertar o botão"
    >
      <img
        ref={imgRef}
        className="pbtn__img"
        src={src}
        alt=""
        draggable="false"
      />
    </button>
  )
}
