import Confetti from './Confetti.jsx'
import './Letter.css'

export default function Letter({ data }) {
  // Cada bloco entra em sequência (--i controla o atraso).
  let i = 0
  const step = () => ({ '--i': i++ })

  return (
    <>
      <Confetti />
      <div className="letter-wrap">
        <article className="letter" aria-label="Carta de aniversário">
          <div className="letter__inner">
            <h1 className="letter__title reveal" style={step()}>
              <span className="letter__greeting">{data.greeting}</span>
              <span className="letter__name">{data.name}</span>
            </h1>

            <div className="letter__divider reveal" style={step()} aria-hidden="true">
              <i />
              <b />
              <i />
            </div>

            {data.paragraphs.map((text) => (
              <p key={text} className="letter__p reveal" style={step()}>
                {text}
              </p>
            ))}

            <div className="letter__sign reveal" style={step()}>
              <p className="letter__closing">{data.closing}</p>
              <p className="letter__signature">{data.signature}</p>
            </div>
          </div>
        </article>
      </div>
    </>
  )
}
