import { useMemo } from 'react'

const COLORS = ['#e61229', '#ff6666', '#ffffff', '#66a8ff', '#ffd166']

export default function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 64 }, (_, index) => {
        const random = (seed) => {
          const value = Math.sin((index + 1) * seed) * 10000
          return value - Math.floor(value)
        }

        return {
          style: {
            '--x': `${random(12.9898) * 100}%`,
            '--w': `${4 + random(78.233) * 7}px`,
            '--h': `${8 + random(39.425) * 10}px`,
            '--c': COLORS[index % COLORS.length],
            '--op': 0.65 + random(93.123) * 0.35,
            '--dur': `${4 + random(19.19) * 5}s`,
            '--delay': `${-random(47.77) * 8}s`,
            '--sway': `${(random(9.81) - 0.5) * 240}px`,
            '--rot': `${Math.round(random(31.71) * 900 - 450)}deg`,
          },
        }
      }),
    [],
  )

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece, index) => (
        <i key={index} style={piece.style} />
      ))}
    </div>
  )
}
