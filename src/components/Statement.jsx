import { useEffect, useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

/*  Section « Des systèmes pensés pour la précision médicale »
    - la photo centrale s'ouvre à l'arrivée, puis se resserre ; chaque image recouvre la précédente en volet
    - les cartes montent de part et d'autre, sur trois profondeurs, et réagissent légèrement à la souris
    - le texte se dévoile ligne par ligne, puis se découpe en tranches et tout passe au noir */

const lines = ['Des systèmes', 'pensés pour', 'la précision', 'médicale.']

const centers = [
  { src: '/assets/portrait-hero.webp', pos: '58% 22%' },
  { src: '/assets/presentation-haitam.jpg', pos: '70% 40%' },
  { src: '/assets/maxis/robot.jpg', pos: '50% 50%' },
  { src: '/assets/medinote/poster.jpg', pos: '50% 50%' },
]

// left / w en vw, from / to en vh, z = profondeur (0 loin → 1 proche), ar = hauteur / largeur
const sats = [
  { src: '/assets/decathlon/portrait.jpg', pos: '50% 30%', left: 5, w: 17, ar: 1.35, from: 62, to: -150, z: 1, m: true },
  { src: '/assets/medinote/workspace.jpg', left: 77, w: 17, ar: 0.62, from: 30, to: -110, z: 0.6, m: true },
  { src: '/assets/maxis/site.webp', left: 73, w: 21, ar: 0.63, from: 112, to: -72, z: 1, m: true },
  { src: '/assets/medinote/consultation.jpg', left: 12, w: 14, ar: 0.62, from: 128, to: -34, z: 0.3, m: true },
  { src: '/assets/decathlon/equipe-securite.jpg', pos: '44% 40%', left: 82, w: 12, ar: 0.95, from: 165, to: 0, z: 0.5, m: true },
  { src: '/assets/decathlon/equipe-rayon.jpg', pos: '50% 40%', left: 4, w: 15, ar: 1.2, from: 205, to: 8, z: 0.9, m: true },
  { src: '/assets/medinote/accueil.jpg', left: 72, w: 16, ar: 0.62, from: 235, to: 58, z: 0.7 },
]
const fb = (e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/assets/presentation-haitam.jpg' }

function Sat({ c, P, mx, my }) {
  const y = useTransform(P, [0, 1], [c.from, c.to])
  const yy = useMotionTemplate`${y}vh`
  // La carte s'éclaire et se redresse en approchant du milieu de l'écran
  const op = useTransform(y, [-40, -8, 62, 100], [0, 1, 1, 0])
  const scale = useTransform(y, [-40, 10, 45, 100], [0.92, 1, 1, 0.84])
  const side = c.left < 50 ? -1 : 1
  const rotate = useTransform(y, [-40, 25, 100], [-2.5 * side, 0, 5 * side])
  const inner = useTransform(y, [-40, 100], ['-7%', '7%'])
  const px = useTransform(mx, (v) => v * -26 * c.z)
  const py = useTransform(my, (v) => v * -18 * c.z)

  return (
    <motion.div
      aria-hidden="true"
      style={{ y: yy, left: `${c.left}%`, width: `clamp(76px, ${c.w}vw, 420px)`, aspectRatio: `${1 / c.ar}`, zIndex: Math.round(c.z * 10) }}
      className={`absolute top-0 will-change-transform ${c.m ? '' : 'hidden md:block'}`}
    >
      <motion.div
        style={{ x: px, y: py, scale, rotate, opacity: op }}
        className="absolute inset-0 overflow-hidden rounded-xl shadow-[0_30px_70px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/10 will-change-transform"
      >
        <motion.img
          src={c.src} alt="" loading="lazy" draggable={false} onError={fb}
          style={{ y: inner, scale: 1.16, objectPosition: c.pos ?? '50% 50%' }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink" style={{ opacity: (1 - c.z) * 0.45 }} />
      </motion.div>
    </motion.div>
  )
}

const WIPE = 0.11 // part du scroll utilisée par un volet

function CenterImg({ c, i, n, P }) {
  const s = i * 0.23
  const out = (i + 1) * 0.23
  const first = i === 0
  const last = i === n - 1
  const hid = useTransform(P, first ? [-2, -1] : [s, s + WIPE], first ? [0, 0] : [100, 0])
  const clipPath = useMotionTemplate`inset(${hid}% 0% 0% 0%)`
  const scale = useTransform(P, [s, out + WIPE], [1.22, 1.04])
  // L'image recouverte recule vers le haut et s'assombrit
  const y = useTransform(P, last ? [2, 3] : [out, out + WIPE], ['0%', '-14%'])
  const dim = useTransform(P, last ? [2, 3] : [out, out + WIPE], [0, 0.65])
  return (
    <motion.div style={{ clipPath }} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.img
          src={c.src} alt="" loading="lazy" decoding="async" draggable={false} onError={fb}
          style={{ scale, objectPosition: c.pos }}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-ink" />
    </motion.div>
  )
}

function Line({ text, i, P }) {
  const s = 0.03 + i * 0.04
  const y = useTransform(P, [s, s + 0.1], ['110%', '0%'])
  const rotate = useTransform(P, [s, s + 0.1], [5, 0])
  return (
    <span className="-my-[0.08em] block overflow-hidden py-[0.08em]" aria-hidden="true">
      <motion.span style={{ y, rotate }} className="block origin-top-left will-change-transform">{text}</motion.span>
    </span>
  )
}

export default function Statement() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const smooth = useSpring(raw, { stiffness: 170, damping: 32, mass: 0.35, restDelta: 0.0005 })
  const P = reduce ? raw : smooth

  // Parallaxe à la souris, amortie
  const tx = useMotionValue(0)
  const ty = useMotionValue(0)
  const mx = useSpring(tx, { stiffness: 60, damping: 18 })
  const my = useSpring(ty, { stiffness: 60, damping: 18 })
  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover)').matches) return
    const move = (e) => {
      tx.set((e.clientX / window.innerWidth) * 2 - 1)
      ty.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduce, tx, ty])

  const scale = useTransform(P, [0, 0.42], [1.38, 1])           // la photo se resserre vers la largeur du texte
  const open = useTransform(enter, [0.25, 1], [26, 0])          // ouverture de la photo à l'arrivée
  const clip = useMotionTemplate`inset(${open}% ${open}% ${open}% ${open}% round 18px)`
  const cx = useTransform(mx, (v) => v * 8)
  const cy = useTransform(my, (v) => v * 6)
  const veil = useTransform(P, [0, 0.16], [0.12, 0.46])         // voile : photo nette d'abord, texte lisible ensuite
  const fade = useTransform(P, [0.86, 1], [0, 0.82])            // noir de fin sur la photo
  const slice = useTransform(P, [0.9, 1], [18, 0])              // découpe du texte
  const mask = useMotionTemplate`repeating-linear-gradient(0deg, #000 0, #000 ${slice}px, transparent ${slice}px, transparent 18px)`

  return (
    <section ref={ref} id="statement" className="relative bg-ink text-white" style={{ height: '320vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {sats.map((c) => <Sat key={c.src} c={c} P={P} mx={mx} my={my} />)}

        <div className="absolute inset-0 z-20 grid place-items-center">
          <motion.div
            style={{ scale, x: cx, y: cy, clipPath: clip, width: 'clamp(250px, 38vw, 760px)', height: 'clamp(300px, 62vh, 700px)' }}
            className="relative overflow-hidden bg-coal will-change-transform"
          >
            {centers.map((c, i) => <CenterImg key={c.src} c={c} i={i} n={centers.length} P={P} />)}
            <motion.div style={{ opacity: veil }} className="absolute inset-0 bg-ink" />
            <motion.div style={{ opacity: fade }} className="absolute inset-0 bg-ink" />
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-30 grid place-items-center px-4">
          <motion.h2
            style={{ WebkitMaskImage: mask, maskImage: mask, fontStretch: '100%' }}
            className="text-center font-display text-[clamp(2.3rem,5.4vw,5.8rem)] font-extrabold leading-[0.96] tracking-[-0.035em] [text-shadow:0_2px_30px_rgba(0,0,0,.35)]"
            aria-label="Des systèmes pensés pour la précision médicale."
          >
            {lines.map((l, i) => <Line key={l} text={l} i={i} P={P} />)}
          </motion.h2>
        </div>
      </div>
    </section>
  )
}
