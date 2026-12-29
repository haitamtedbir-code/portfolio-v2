import { useEffect, useRef, useState } from 'react'

/*  Verre liquide de la section « Statement » : une goutte se tend en écran et montre les vidéos des projets.
    Le projet suivant arrive en gouttes qui s'étalent sur l'image ; le bord du verre dévie la lumière.
    Tout dépend du défilement (P, de 0 à 1) ; rien n'est dessiné ni lu hors écran. */

export const SCREENS = [
  { video: '/assets/medinote/apercu.mp4', poster: '/assets/medinote/poster.jpg' },
  { video: '/assets/caresync/apercu.mp4', poster: '/assets/caresync/poster.jpg' },
  { video: '/assets/maxis/apercu.mp4', poster: '/assets/maxis/poster.jpg' },
  { video: '/assets/segmentation/apercu.mp4', poster: '/assets/segmentation/poster.jpg' },
]
export const FLIPS = [[0.37, 0.47], [0.55, 0.65], [0.73, 0.83]]

const VERT = `
attribute vec2 aP; varying vec2 vP;
void main(){vP=aP;gl_Position=vec4(aP,0.,1.);}`
// Unité : la demi-largeur de l'écran de verre (l'image va de -1 à 1, et de -.5625 à .5625)
const FRAG = `
precision highp float;
varying vec2 vP;
uniform sampler2D uCur,uNext; uniform vec2 uScale,uOff,uMouse,uTilt; uniform vec3 uKind;
uniform float uT,uA,uIn,uTime,uLift,uDim,uPx,uB;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ball(vec2 q,vec2 c,float r){return length(q-c)-r;}
float outer(vec2 q){
  float t=uTime;
  vec2 h=vec2(1.,.5625)-.07;
  vec2 e=abs(q)-h; float box=length(max(e,0.))+min(max(e.x,e.y),0.)-.07;
  vec2 o=vec2(0.,(1.-uIn)*1.5);
  float g=mix(.35,1.,uIn);
  float d=ball(q,o+vec2(-.40+.07*sin(t*.7),.06*cos(t*.9)),.46*g);
  d=smin(d,ball(q,o+vec2(.38+.06*cos(t*.6),.08*sin(t*.8)),.48*g),.45);
  d=smin(d,ball(q,vec2(-.90+.09*sin(t*.5),.46+.12*cos(t*.43)),.13*uIn),.3);
  d=smin(d,ball(q,vec2(.84+.08*cos(t*.47),-.52+.10*sin(t*.55)),.15*uIn),.3);
  d=smin(d,ball(q,vec2(.72+.12*sin(t*.36),.60+.08*cos(t*.6)),.085*uIn),.26);
  d=smin(d,ball(q,vec2(-.62+.14*cos(t*.4),-.64+.07*sin(t*.7)),.10*uIn),.26);
  d=mix(d,box,uA*(1.-.42*uB));
  d+=(uB*.035+(1.-uA)*.018)*sin(q.x*6.+t*1.6)*sin(q.y*7.-t*1.3);
  return smin(d,ball(q,uMouse,.10*uLift-.02),.22);
}
float grow(float d,float i){return -.25+1.95*pow(clamp(uT*1.5-d*.5,0.,1.),1.5)+.02*sin(uTime*2.+i*2.);}
float inner(vec2 q){
  if(uT<=0.)return 9.; if(uT>=1.)return -9.;
  vec2 m=uKind.xy; float s=uKind.z;
  float d=ball(q,vec2(-.70*m.x,.30*m.y),grow(0.,0.));
  d=smin(d,ball(q,vec2(.10*s,-.34*m.y),grow(.30,1.)),.32);
  d=smin(d,ball(q,vec2(.66*m.x,.24*s),grow(.55,2.)),.32);
  d=smin(d,ball(q,vec2(-.30*m.x,-.42*s),grow(.80,3.)),.28);
  d=smin(d,ball(q,vec2(.86*m.x,-.44*m.y),grow(1.,4.)),.28);
  return d+.018*sin(q.x*9.+uTime*2.)*sin(q.y*10.-uTime*1.7);
}
vec3 tex(sampler2D s,vec2 q,vec2 b,float ca){
  float z=mix(.80,1.,uA*(1.-.3*uB));
  vec2 u=q*z*vec2(.5,.8888889)+.5, k=b*vec2(.5,.8888889);
  u.y=1.-u.y; k.y=-k.y;
  float f=(1.-uA)*5.; // verre dépoli derrière le titre
  return vec3(texture2D(s,u+k*(1.-ca),f).r,texture2D(s,u+k,f).g,texture2D(s,u+k*(1.+ca),f).b);
}
void main(){
  vec2 q=(vP-uOff)/uScale;
  q*=1.+dot(q,uTilt)*.10;
  float d=outer(q);
  if(d>.5){gl_FragColor=vec4(0.);return;}
  vec2 E=vec2(.004,0.);
  vec2 n=normalize(vec2(outer(q+E.xy)-outer(q-E.xy),outer(q+E.yx)-outer(q-E.yx))+1e-5);
  float cover=smoothstep(uPx,-uPx,d);
  // Bord bombé : large quand c'est une goutte, fin quand c'est un écran
  float wide=mix(.24,.035,uA*(1.-uB)), rim=pow(1.-clamp(-d/wide,0.,1.),2.);
  vec2 bend=-n*rim*wide*mix(1.5,.35,uA*(1.-uB));
  float di=inner(q);
  vec2 ni=vec2(0.); float ri=0.;
  if(abs(di)<.3){
    ni=normalize(vec2(inner(q+E.xy)-inner(q-E.xy),inner(q+E.yx)-inner(q-E.yx))+1e-5);
    ri=di<0.?pow(1.-clamp(-di/.17,0.,1.),2.):0.;
  }
  float mixN=smoothstep(uPx,-uPx,di);
  vec3 a=vec3(0.),b=vec3(0.);
  if(mixN<1.){a=tex(uCur,q,bend,.22);a*=1.-.55*exp(-max(di,0.)*13.)*step(di,8.);}
  if(mixN>0.)b=tex(uNext,q,bend-ni*ri*.26,.30);
  vec3 c=mix(a,b,mixN)*uDim*(1.-.14*uB);
  c*=1.-.5*rim*mix(1.,.12,uA*(1.-uB)); // le verre assombrit ses bords, même sur une image blanche
  c*=1.-.42*ri*(1.-pow(uT,6.));
  vec2 L=normalize(vec2(-.55,.83));
  float up=dot(n,L), ui=dot(ni,L);
  float thin=pow(1.-clamp(-d/(wide*.42),0.,1.),3.);
  c+=vec3(1.)*thin*(.10+.75*pow(max(up,0.),3.));
  c+=vec3(.91,.384,.173)*thin*.95*pow(max(-up,0.),2.);
  float ti=di<0.?pow(1.-clamp(-di/.06,0.,1.),3.):0.;
  c+=ti*(vec3(.12)+.8*pow(max(ui,0.),3.)+vec3(.91,.384,.173)*.8*pow(max(-ui,0.),2.));
  float sh=.42*exp(-max(d+.01,0.)*11.)*(1.-cover);
  gl_FragColor=vec4(c*cover,cover+sh*smoothstep(.5,.2,d));
}`

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const span = (p, a, b) => clamp((p - a) / (b - a))

export default function LiquidStage({ P, enter, mx, my, reduce }) {
  const ref = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const cv = ref.current
    const opts = { alpha: true, antialias: false, depth: false, powerPreference: 'high-performance' }
    const gl2 = cv.getContext('webgl2', opts)
    const gl = gl2 || cv.getContext('webgl', opts)
    if (!gl) { setFailed(true); return }
    let raf = 0, dead = false, ready = false, visible = false, time = 0, last = 0, prog, lift = 0, inside = false, sx = 0, sy = 0
    const loc = {}, buffers = [], mouse = { x: 0, y: 0 }
    const media = SCREENS.map(() => ({ tex: null, video: null, at: -1 }))

    const upload = (m, i, src) => {
      gl.activeTexture(gl.TEXTURE0 + i)
      gl.bindTexture(gl.TEXTURE_2D, m.tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src)
      if (gl2) gl.generateMipmap(gl.TEXTURE_2D)
    }

    const setup = () => {
      const sh = (t, src) => {
        const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s)
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
        return s
      }
      prog = gl.createProgram()
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
      gl.useProgram(prog)
      const quad = gl.createBuffer(), at = gl.getAttribLocation(prog, 'aP')
      buffers.push(quad)
      gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
      ;['uCur', 'uNext', 'uKind', 'uT', 'uA', 'uB', 'uIn', 'uTime', 'uLift', 'uTilt', 'uScale', 'uOff', 'uMouse', 'uDim', 'uPx'].forEach((u) => { loc[u] = gl.getUniformLocation(prog, u) })
      gl.clearColor(0, 0, 0, 0)
      media.forEach((m, i) => {
        m.tex = gl.createTexture()
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, m.tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([22, 22, 24]))
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        if (gl2) gl.generateMipmap(gl.TEXTURE_2D)
        // L'affiche d'abord ; la vidéo la remplace dès qu'elle joue
        const img = new Image()
        img.onload = () => { if (!dead && m.at < 0) { upload(m, i, img); kick() } }
        img.src = SCREENS[i].poster
        if (reduce) return
        const v = document.createElement('video')
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata'; v.src = SCREENS[i].video
        m.video = v
      })
      ready = true
    }

    const draw = (now) => {
      raf = 0
      if (dead || !visible || !ready) return
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now
      if (!reduce) time += dt
      const w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr) }
      gl.viewport(0, 0, cv.width, cv.height)

      const p = P.get()
      const t = FLIPS.map(([a, b]) => span(p, a, b))
      // Seules les vidéos visibles jouent
      const pos = t[0] + t[1] + t[2]
      media.forEach((m, i) => {
        const v = m.video
        if (!v) return
        const on = Math.abs(pos - i) < 1
        if (on && v.paused) v.play().catch(() => {})
        if (!on && !v.paused) v.pause()
        if (on && v.readyState >= 2 && v.currentTime !== m.at && !v.paused) { m.at = v.currentTime; upload(m, i, v) }
      })

      const smooth = (v) => v * v * (3 - 2 * v)
      const A = smooth(span(p, 0.13, 0.25)) * (1 - smooth(span(p, 0.92, 0.985)))
      const phone = w < 768, low = h < 720
      const W = phone ? w * 0.9 : Math.min(w * 0.5, h * (low ? 0.46 : 0.5) * 16 / 9)
      const cur = Math.min(3, Math.floor(pos)), next = Math.min(3, cur + 1), k = pos - cur
      const oy = (low ? 0.2 : 0.16) * A
      // La goutte de la souris suit avec un léger retard
      const ease = 1 - Math.exp(-dt * 7)
      lift += ((inside ? 1 : 0) - lift) * ease
      sx += ((mouse.x * w) / W - sx) * ease
      sy += (((mouse.y - oy) * h) / W - sy) * ease
      gl.uniform1i(loc.uCur, cur); gl.uniform1i(loc.uNext, next)
      gl.uniform3f(loc.uKind, cur === 1 ? -1 : 1, cur === 2 ? -1 : 1, cur === 1 ? -1 : 1)
      gl.uniform1f(loc.uT, k)
      gl.uniform1f(loc.uB, Math.sin(Math.PI * k) ** 2)
      gl.uniform1f(loc.uA, A)
      gl.uniform1f(loc.uIn, reduce ? 1 : smooth(span(enter.get(), 0.45, 1)))
      gl.uniform1f(loc.uTime, time)
      gl.uniform1f(loc.uLift, lift)
      gl.uniform2f(loc.uTilt, mx.get(), my.get())
      gl.uniform2f(loc.uScale, W / w, W / h)
      gl.uniform2f(loc.uOff, 0, oy)
      gl.uniform2f(loc.uMouse, sx, sy)
      gl.uniform1f(loc.uDim, 0.3 + 0.7 * A)
      gl.uniform1f(loc.uPx, 1.5 / (W * dpr))
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    const kick = () => { if (!raf && visible && ready && !dead) raf = requestAnimationFrame(draw) }
    const rest = () => media.forEach((m) => m.video?.pause())

    const load = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      load.disconnect()
      try { setup(); kick() } catch (err) { console.warn('Scène WebGL indisponible :', err); setFailed(true) }
    }, { rootMargin: '1200px 0px' })
    const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); else rest() })
    load.observe(cv); watch.observe(cv)

    const move = (e) => { const b = cv.getBoundingClientRect(); inside = true; mouse.x = ((e.clientX - b.left) / b.width) * 2 - 1; mouse.y = 1 - ((e.clientY - b.top) / b.height) * 2 }
    const hover = !reduce && window.matchMedia('(hover: hover)').matches
    if (hover) window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('resize', kick)
    const off = P.on('change', kick)
    const lost = (e) => { e.preventDefault(); ready = false; rest(); setFailed(true) }
    cv.addEventListener('webglcontextlost', lost)
    return () => {
      dead = true; cancelAnimationFrame(raf); load.disconnect(); watch.disconnect(); off()
      window.removeEventListener('pointermove', move); window.removeEventListener('resize', kick); cv.removeEventListener('webglcontextlost', lost)
      media.forEach((m) => { if (m.video) { m.video.pause(); m.video.removeAttribute('src'); m.video.load() } if (m.tex) gl.deleteTexture(m.tex) })
      buffers.forEach((b) => gl.deleteBuffer(b)); if (prog) gl.deleteProgram(prog)
    }
  }, [P, enter, mx, my, reduce])

  return (
    <>
      <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 z-[12] h-full w-full ${failed ? 'hidden' : ''}`} />
      {failed && <img src="/assets/medinote/workspace.jpg" alt="" className="absolute inset-x-0 top-[14vh] mx-auto h-[48vh] w-auto rounded-xl object-contain opacity-70" />}
    </>
  )
}
