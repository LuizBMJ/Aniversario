import { useCallback, useEffect, useRef, useState } from 'react'
import PressButton from './components/PressButton.jsx'
import Letter from './components/Letter.jsx'
import { CONFIG } from './config.js'
import { tick } from './lib/sfx.js'
import './App.css'

const FINALE_MS = 900 // duração da transição suave para a carta

function copyFor(clicks, total) {
  if (clicks >= total) {
    return {
      line1: 'Pronto!',
      line2: 'Agora vem a surpresa',
      hint: 'Feliz aniversário!',
    }
  }

  const remaining = total - clicks
  const { start, going, almost, last } = CONFIG.copy
  let c = start
  if (clicks > 0) c = going
  if (clicks > 0 && remaining <= 3) c = almost
  if (clicks > 0 && remaining === 1) c = last
  return { ...c, line2: c.line2.replace('{n}', remaining) }
}

export default function App() {
  const total = CONFIG.clicksRequired
  const [clicks, setClicks] = useState(0)
  const [phase, setPhase] = useState('button') // button -> finale -> letter

  const clicksRef = useRef(0)
  const audioRef = useRef(null)
  const timers = useRef([])

  // Prepara o áudio logo no início para tocar sem atraso no final.
  useEffect(() => {
    const audio = new Audio(CONFIG.audioSrc)
    audio.preload = 'auto'
    audio.volume = CONFIG.audioVolume
    audioRef.current = audio
    return () => audio.pause()
  }, [])

  useEffect(() => {
    const list = timers.current
    return () => list.forEach(clearTimeout)
  }, [])

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms))
  }

  const handleActivate = useCallback(() => {
    if (phase !== 'button' || clicksRef.current >= total) return

    const next = clicksRef.current + 1
    clicksRef.current = next
    setClicks(next)
    if (CONFIG.clickSound) tick(next, total)
    if (navigator.vibrate) navigator.vibrate(next === total ? [30, 40, 70] : 18)

    if (next === total) {
      setPhase('finale')
      audioRef.current?.play().catch(() => {
        // Sem arquivo de áudio ou bloqueado pelo navegador: segue sem música.
      })
      later(() => setPhase('letter'), FINALE_MS)
    }
  }, [phase, total])

  const copy = copyFor(clicks, total)

  return (
    <div className="app" data-phase={phase}>
      {phase !== 'letter' && (
        <main className={`stage${phase === 'finale' ? ' is-leaving' : ''}`}>
          <header className="stage__head">
            <h1 className="headline" key={`${copy.line1}${copy.line2}`}>
              <span className="headline__1">{copy.line1}</span>
              <span className="headline__2">{copy.line2}</span>
            </h1>
          </header>

          <PressButton
            src={CONFIG.buttonImage}
            onActivate={handleActivate}
            disabled={phase !== 'button'}
          />

          <footer className="stage__foot">
            <p className="counter" aria-live="polite">
              {clicks} / {total}
            </p>
            <p className="hint">{copy.hint}</p>
          </footer>
        </main>
      )}

      {phase !== 'button' && <Letter data={CONFIG.letter} />}
    </div>
  )
}
