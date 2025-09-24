import { useEffect, useState } from 'react'
import './App.css'

const COUNTDOWN_START = 5
const CONFETTI_COLORS = [
  '#f97316',
  '#facc15',
  '#22d3ee',
  '#38bdf8',
  '#ec4899',
  '#a855f7',
  '#4ade80',
]

function App() {
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN_START)
  const [hasBlasted, setHasBlasted] = useState(false)
  const [confettiPieces, setConfettiPieces] = useState([])

  useEffect(() => {
    if (timeLeft <= 0) {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      setTimeLeft((previous) => (previous > 0 ? previous - 1 : 0))
    }, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [timeLeft])

  useEffect(() => {
    if (timeLeft !== 0 || hasBlasted) {
      return undefined
    }

    const pieces = Array.from({ length: 160 }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      delay: Math.random() * 0.7,
      duration: 2.8 + Math.random() * 1.7,
      color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
      drift: Math.random() * 24 - 12,
      rotateStart: Math.random() * 360,
      rotateEnd: 720 + Math.random() * 720,
      size: 6 + Math.random() * 7,
      opacity: 0.65 + Math.random() * 0.35,
    }))

    setConfettiPieces(pieces)
    setHasBlasted(true)

    const timeoutId = window.setTimeout(() => {
      setConfettiPieces([])
    }, 5200)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [timeLeft, hasBlasted])

  const handleRestart = () => {
    setConfettiPieces([])
    setHasBlasted(false)
    setTimeLeft(COUNTDOWN_START)
  }

  const countdownMessage =
    timeLeft > 0
      ? `Confetti blast in ${timeLeft === 1 ? '1 second' : `${timeLeft} seconds`}!`
      : 'Boom! Confetti everywhere!'

  return (
    <main className="disco-stage flex min-h-screen items-center justify-center p-6 text-white">
      <div className="absolute inset-0 disco-grid" aria-hidden="true" />

      <div className="relative z-20 flex flex-col items-center gap-8 text-center">
        <p className="text-sm tracking-[0.5em] uppercase text-white/70">
          Countdown to the blast
        </p>
        <h1 className="text-4xl font-black uppercase tracking-[0.3em] drop-shadow-[0_0_22px_rgba(255,255,255,0.65)] md:text-6xl">
          Disco Time
        </h1>
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 scale-110 rounded-full bg-white/20 blur-3xl" aria-hidden="true" />
          <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-xl shadow-[0_0_35px_rgba(255,255,255,0.4)] md:h-64 md:w-64">
            <span className="text-[5rem] font-black leading-none drop-shadow-[0_0_35px_rgba(255,255,255,0.9)] md:text-[7rem]">
              {timeLeft}
            </span>
          </div>
        </div>
        <p className="max-w-md text-balance text-base text-white/80 md:text-lg">
          {countdownMessage}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="rounded-full border border-white/30 px-6 py-2 text-sm uppercase tracking-[0.4em] text-white/80 transition duration-300 hover:border-white hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Restart
        </button>
      </div>

      <div className="confetti-container" aria-hidden="true">
        {confettiPieces.map((piece) => (
          <span
            key={piece.id}
            className="confetti-piece"
            style={{
              left: `${piece.left}%`,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
              backgroundColor: piece.color,
              opacity: piece.opacity,
              width: `${piece.size}px`,
              height: `${piece.size * 2.4}px`,
              borderRadius: `${piece.size / 3}px`,
              '--drift': `${piece.drift}vw`,
              '--rotate-start': `${piece.rotateStart}deg`,
              '--rotate-end': `${piece.rotateEnd}deg`,
            }}
          />
        ))}
      </div>
    </main>
  )
}

export default App
