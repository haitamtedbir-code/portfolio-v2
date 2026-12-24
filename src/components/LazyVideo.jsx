import { useEffect, useRef, useState } from 'react'

/* Vidéo d'arrière-plan économe : chargée seulement à l'approche de l'écran,
   lue uniquement quand elle est visible, mise en pause sinon. */
export default function LazyVideo({ src, ...props }) {
  const ref = useRef(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const v = ref.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const load = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); load.disconnect() }
    }, { rootMargin: '600px 0px' })
    const play = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduce) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.1 })
    load.observe(v)
    play.observe(v)
    return () => { load.disconnect(); play.disconnect() }
  }, [near])

  return <video ref={ref} src={near ? src : undefined} muted loop playsInline preload="auto" {...props} />
}
