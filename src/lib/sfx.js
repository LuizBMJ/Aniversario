// Som de clique gerado com Web Audio (sem arquivos).
// O tom sobe um pouco a cada clique, aumentando a expectativa.

let ctx = null

export function tick(step, total) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ctx = ctx || new AC()
    if (ctx.state === 'suspended') ctx.resume()

    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const base = 220 * Math.pow(2, (step / total) * 1.2)

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(base * 1.6, t)
    osc.frequency.exponentialRampToValueAtTime(base, t + 0.09)

    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.22, t + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.18)
  } catch {
    // Sem áudio disponível: segue sem som.
  }
}
