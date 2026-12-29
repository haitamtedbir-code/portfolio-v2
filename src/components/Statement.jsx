import { useEffect, useRef } from 'react'
import LiquidStage from './LiquidStage'
import { goTo } from '../lib/scroll'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

/*  Section « Des systèmes pensés pour la précision médicale »
    - au centre, une goutte de verre (LiquidStage) se tend en écran et passe d'un projet à l'autre
    - de part et d'autre, les images du projet affiché, en deux colonnes alignées sur l'écran
    - le texte se dévoile ligne par ligne, se découpe en tranches pour laisser la place aux projets, puis revient */

const lines = ['Des systèmes', 'pensés pour', 'la précision', 'médicale.']

// Un projet par acte : [apparition, disparition] en part du défilement
const acts = [
  { id: 'projet-0', name: 'MediNOTE AI', text: 'La voix de la consultation devient une note clinique structurée.', at: [0.23, 0.41] },
  { id: 'projet-1', name: 'CareSync', text: 'Le secrétariat reçoit les demandes des patients et les confie au bon médecin.', at: [0.43, 0.59] },
  { id: 'projet-3', name: 'MAXIS', text: 'Des robots de nettoyage présentés en film, sur un site et dans une application.', at: [0.61, 0.77] },
  { id: 'projet-2', name: 'Segmentation IRM', text: 'Trois tissus du cerveau séparés sur une IRM : LCR, substance grise et substance blanche.', at: [0.79, 0.94] },
]

// Images de côté : un groupe par projet, deux colonnes alignées sur l'écran central. r = largeur / hauteur réelle (aucun recadrage)
const img = (src, r) => ({ src: `/assets/${src}`, r })
const phone = (src, r) => ({ ...img(src, r), phone: true })
const groups = [
  { at: [-1, 0.17], mid: 50, left: [img('decathlon/portrait.jpg', 0.75)], right: [img('decathlon/equipe-rayon.jpg', 0.976)], small: true },
  { at: [0.22, 0.41], left: [img('medinote/consultation.jpg', 2.015), img('medinote/workspace.jpg', 2.013)], right: [phone('medinote/mobile.jpg', 0.464)] },
  { at: [0.43, 0.59], left: [img('caresync/dashboard.jpg', 2.012), img('caresync/kanban.jpg', 2.032)], right: [img('caresync/portail-patient.jpg', 2.012), img('caresync/stock-medicaments.jpg', 2.046)] },
  { at: [0.61, 0.77], left: [img('maxis/site.webp', 1.58), img('maxis/gamme.webp', 2.003)], right: [phone('maxis/application.png', 0.481)] },
  { at: [0.79, 0.94], left: [img('segmentation/reseau.webp', 1.778), img('segmentation/histogramme.webp', 1.778)], right: [img('segmentation/kmeans.webp', 1.778), img('segmentation/sg.webp', 1.778)] },
  { at: [0.935, 3], mid: 50, left: [img('decathlon/equipe-securite.jpg', 1.333)], right: [img('maxis/robot.jpg', 1.4)] },
]

function Shot({ c, i, side, at, P, mx, my }) {
  const [s, e] = at
  const d = i * 0.012 // la seconde carte suit la première
  const y = useTransform(P, [s - 0.01 + d, s + 0.05 + d, e - 0.045 + d, e + 0.01 + d], [46, 0.8, -0.8, -46])
  const yy = useMotionTemplate`${y}vh`
  const opacity = useTransform(P, [s + d, s + 0.04 + d, e - 0.04 + d, e - 0.005 + d], [0, 1, 1, 0])
  // Panneaux légèrement tournés vers l'écran central
  const rotateY = useTransform(P, [s, s + 0.06, e - 0.045, e], [side * -34, side * -9, side * -9, side * -30])
  const px = useTransform(mx, (v) => v * -10)
  const py = useTransform(my, (v) => v * -8)
  return (
    <motion.div style={{ y: yy, opacity, width: c.phone ? '56%' : '100%' }} className="will-change-transform">
      <motion.div
        style={{ x: px, y: py, rotateY, transformPerspective: 1100, aspectRatio: c.r }}
        className={`overflow-hidden shadow-[0_30px_70px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/15 ${c.phone ? 'rounded-[1.5vw]' : 'rounded-xl'}`}
      >
        <img src={c.src} alt="" loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" />
      </motion.div>
    </motion.div>
  )
}

function Group({ g, ...rest }) {
  const row = [...g.left, ...g.right].filter((c) => !c.phone).slice(0, 2)
  const col = 'absolute hidden w-[19vw] -translate-y-1/2 flex-col items-center gap-[2.2vw] md:flex'
  const top = `${g.mid ?? 42}vh`
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className={`${col} left-[2.5vw]`} style={{ top }}>{g.left.map((c, i) => <Shot key={c.src} c={c} i={i} side={-1} at={g.at} {...rest} />)}</div>
      <div className={`${col} right-[2.5vw]`} style={{ top }}>{g.right.map((c, i) => <Shot key={c.src} c={c} i={i} side={1} at={g.at} {...rest} />)}</div>
      {/* Mobile : deux images côte à côte, entre l'écran et le nom du projet */}
      <div className={`absolute inset-x-0 mx-auto flex -translate-y-1/2 items-center justify-center gap-3 md:hidden ${g.small ? 'w-[68vw]' : 'w-[90vw]'}`} style={{ top: g.mid ? '71vh' : '62.5vh' }}>
        {row.map((c, i) => <Shot key={c.src} c={c} i={i} side={i ? 1 : -1} at={g.at} {...rest} />)}
      </div>
    </div>
  )
}

function Act({ a, P }) {
  const [s, e] = a.at
  const opacity = useTransform(P, [s, s + 0.03, e - 0.025, e], [0, 1, 1, 0])
  const y = useTransform(P, [s, s + 0.03, e - 0.025, e], [28, 0, 0, -20])
  const visibility = useTransform(opacity, (v) => (v < 0.02 ? 'hidden' : 'visible'))
  return (
    <motion.div style={{ opacity, y, visibility }} className="absolute inset-x-0 bottom-[max(104px,13vh)] px-6 text-center">
      <button type="button" onClick={() => goTo(a.id)} data-cursor="Voir" className="group mx-auto block max-w-[34rem]">
        <span className="block font-display text-[clamp(1.9rem,3.4vw,3.4rem)] font-extrabold leading-none tracking-[-0.03em] transition-colors group-hover:text-accent">{a.name}</span>
        <span className="mt-3 block text-balance text-base leading-snug text-white/75 md:text-lg">{a.text}</span>
      </button>
    </motion.div>
  )
}

function Line({ text, i, P }) {
  const s = i * 0.014
  const y = useTransform(P, [s, s + 0.045], ['110%', '0%'])
  const rotate = useTransform(P, [s, s + 0.045], [5, 0])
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

  const slice = useTransform(P, [0.12, 0.19, 0.94, 0.985], [18, 0, 0, 18]) // le titre s'efface en tranches, puis revient
  const mask = useMotionTemplate`repeating-linear-gradient(0deg, #000 0, #000 ${slice}px, transparent ${slice}px, transparent 18px)`

  return (
    <section ref={ref} id="statement" className="relative bg-ink text-white" style={{ height: '620vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <LiquidStage P={P} enter={enter} mx={mx} my={my} reduce={reduce} />
        {groups.map((g, i) => <Group key={i} g={g} P={P} mx={mx} my={my} />)}

        <div className="absolute inset-0 z-20">
          {acts.map((a) => <Act key={a.id} a={a} P={P} />)}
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
