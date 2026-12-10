import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Botão "Simbionte": pílula de matéria preta viva. Fios elásticos nascem das
 * bordas, esticam até o cursor, formam teias e rompem; parado perto, o vínculo
 * fica mais forte. Conceito: gssartori.com/skills (Simbionte botão), inspirado
 * no Venom Button de exteestudio. Código próprio.
 *
 * - Material em WebGL2 (campo de distância: corpo e fios fundem como matéria).
 * - Física em JS: cadeias de 14 nós, passo fixo de 1/240 s, verlet + restrições.
 * - <button> real (Enter/Espaço, :focus-visible). Canvas é decorativo.
 * - prefers-reduced-motion: material estático, sem fios.
 * - Sem WebGL2: pílula preta simples com o mesmo rótulo (classe .sem-gl).
 */
const W = 216
const H = 62
const R = H / 2
const PAD = 130
const N = 14
const DT = 1 / 240
const SNAP_MS = 105
const MAX_SEG = 512

type Kind = 'main' | 'probe'
interface Strand {
  kind: Kind
  p: number[][] // [x, y, px, py]
  rest: number
  cx: number
  ang: number
  born: number
  state: 'reach' | 'grip' | 'snap'
  snapAt: number
  keep: number // nós visíveis do lado do corpo
  frag?: number[][] // fragmento do lado do cursor
  fragFrom: number
  settle: number // pausa antes de esticar ("prepara")
}

const VS = `#version 300 es
in vec2 aPos; void main(){ gl_Position = vec4(aPos,0.,1.); }`

const FS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uDpr; uniform vec2 uCenter;
uniform float uHalf; uniform float uR; uniform int uCount;
uniform sampler2D uSeg;
out vec4 o;
float sdPill(vec2 c){ vec2 q = vec2(max(abs(c.x)-uHalf,0.), c.y); return length(q)-uR; }
float smin(float a, float b, float k){ float h = max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*0.25; }
// campo de distância da matéria (corpo + fios fundidos)
float field(vec2 p, out float dB, out float dS){
  dB = sdPill(p - uCenter);
  dS = 1e4;
  for (int i = 0; i < ${MAX_SEG}; i++) {
    if (i >= uCount) break;
    vec4 s = texelFetch(uSeg, ivec2(i,0), 0);
    vec4 r = texelFetch(uSeg, ivec2(i,1), 0);
    vec2 lo = min(s.xy, s.zw) - 16.; vec2 hi = max(s.xy, s.zw) + 16.;
    if (p.x < lo.x || p.y < lo.y || p.x > hi.x || p.y > hi.y) continue;
    vec2 ba = s.zw - s.xy; vec2 pa = p - s.xy;
    float h = clamp(dot(pa,ba)/max(dot(ba,ba),1e-4), 0., 1.);
    float d = length(pa - ba*h) - mix(r.x, r.y, h);
    dS = smin(dS, d, 4.);
  }
  return dS > 999. ? dB : smin(dB, dS, 9.);
}
float fieldOnly(vec2 p){ float a, b; return field(p, a, b); }
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y*uDpr - gl_FragCoord.y) / uDpr;
  float dB, dS;
  float d = field(p, dB, dS);
  float aa = 1. - smoothstep(-0.55, 0.55, d);

  // normal por diferenças finitas (só perto da borda): bordas lisas, sem serrilhado
  vec2 n = vec2(0., -1.);
  float edge = 0.;
  if (abs(d) < 9.) {
    float e = 1.2;
    vec2 g = vec2(fieldOnly(p + vec2(e,0.)) - fieldOnly(p - vec2(e,0.)),
                  fieldOnly(p + vec2(0.,e)) - fieldOnly(p - vec2(0.,e)));
    n = g / max(length(g), 1e-4);
    edge = 1. - smoothstep(0., 6.5, -d);
  }
  float gloss = dS > 999. ? 1. : 1. + 0.6*smoothstep(-2., 5., dB - dS);

  vec3 base = vec3(0.031, 0.039, 0.051);               // #080a0d fosco
  float top = pow(max(dot(n, vec2(0.,-1.)), 0.), 2.2);  // brilho prateado no topo
  float rim = pow(max(dot(n, normalize(vec2(0.45, 0.9))), 0.), 2.0); // luz azul-violeta
  vec3 col = base
    + vec3(0.62, 0.70, 0.86) * top * edge * 0.6 * gloss
    + vec3(0.32, 0.30, 0.85) * rim * edge * 0.42;
  col += 0.012 * (1. - edge) * (0.5 + 0.5*sin(p.x*0.21 + p.y*0.17));

  // sombra de contato suave sob o corpo
  float dSh = sdPill(p - uCenter - vec2(0., 9.));
  float sh = (1. - smoothstep(-6., 24., dSh)) * 0.22;
  vec3 shc = vec3(0.031, 0.039, 0.051) * sh;
  o = vec4(col * aa + shc * (1. - aa), aa + sh * (1. - aa));
}`

export default function BotaoSimbionte({
  children,
  onClick,
  disabled,
  reach = 1,
  grip = 1,
  settleSeconds = 3,
}: {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  reach?: number
  grip?: number
  settleSeconds?: number
}) {
  const cvs = useRef<HTMLCanvasElement>(null)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = cvs.current!
    const holder = wrap.current!
    const dpr = Math.min(devicePixelRatio || 1, 2)
    canvas.width = (W + PAD * 2) * dpr
    canvas.height = (H + PAD * 2) * dpr

    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })
    if (!gl) {
      holder.classList.add('sem-gl')
      return
    }
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
    }
    const vs = sh(gl.VERTEX_SHADER, VS)
    const fs = sh(gl.FRAGMENT_SHADER, FS)
    const prog = gl.createProgram()!
    if (!vs || !fs) {
      holder.classList.add('sem-gl')
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      holder.classList.add('sem-gl')
      return
    }
    gl.useProgram(prog)
    holder.classList.add('gl')

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const tex = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    const data = new Float32Array(MAX_SEG * 4 * 2)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, MAX_SEG, 2, 0, gl.RGBA, gl.FLOAT, data)

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(gl.getUniformLocation(prog, 'uRes'), W + PAD * 2, H + PAD * 2)
    gl.uniform1f(gl.getUniformLocation(prog, 'uDpr'), dpr)
    gl.uniform2f(gl.getUniformLocation(prog, 'uCenter'), PAD + W / 2, PAD + H / 2)
    gl.uniform1f(gl.getUniformLocation(prog, 'uHalf'), W / 2 - R)
    gl.uniform1f(gl.getUniformLocation(prog, 'uR'), R)
    gl.uniform1i(gl.getUniformLocation(prog, 'uSeg'), 0)
    const uCount = gl.getUniformLocation(prog, 'uCount')

    const render = (segs: number[]) => {
      const n = Math.min(segs.length / 6, MAX_SEG)
      data.fill(0)
      for (let i = 0; i < n; i++) {
        data[i * 4] = segs[i * 6]
        data[i * 4 + 1] = segs[i * 6 + 1]
        data[i * 4 + 2] = segs[i * 6 + 2]
        data[i * 4 + 3] = segs[i * 6 + 3]
        data[MAX_SEG * 4 + i * 4] = segs[i * 6 + 4]
        data[MAX_SEG * 4 + i * 4 + 1] = segs[i * 6 + 5]
      }
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, MAX_SEG, 2, gl.RGBA, gl.FLOAT, data)
      gl.uniform1i(uCount, n)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    // Movimento reduzido: material estático, sem fios.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render([])
      return
    }

    const cx0 = PAD + W / 2
    const cy0 = PAD + H / 2
    const half = W / 2 - R
    const rootXY = (s: Strand) => [cx0 + s.cx + Math.cos(s.ang) * R, cy0 + Math.sin(s.ang) * R]
    const nearestOnPill = (x: number, y: number) => {
      const cx = Math.max(-half, Math.min(half, x - cx0))
      const dx = x - cx0 - cx
      const dy = y - cy0
      return { cx, ang: Math.atan2(dy, dx), dist: Math.hypot(dx, dy) - R }
    }

    const cur = { x: -999, y: -999 }
    let last = { x: -999, y: -999 }
    let still = 0
    let visible = true
    let strands: Strand[] = []
    let acc = 0
    let prevT = performance.now()
    let raf = 0

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      cur.x = e.clientX - r.left
      cur.y = e.clientY - r.top
    }
    const onLeave = () => { cur.x = -999; cur.y = -999 }
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(holder)

    function spawn(now: number, kind: Kind) {
      const n = nearestOnPill(cur.x, cur.y)
      const jitter = kind === 'probe' ? 0.9 : 0.5
      const ang = n.ang + (Math.random() - 0.5) * jitter
      const cx = Math.max(-half, Math.min(half, n.cx + (Math.random() - 0.5) * 70))
      const rx = cx0 + cx + Math.cos(ang) * R
      const ry = cy0 + Math.sin(ang) * R
      const len = kind === 'probe' ? Math.min(34 + Math.random() * 20, n.dist * 0.7 + 20)
        : Math.min(Math.max(n.dist * 0.85, 38), 125 * reach)
      const rest = len / (N - 1)
      const side = Math.random() < 0.5 ? -1 : 1
      const nx = Math.cos(ang), ny = Math.sin(ang)
      const p: number[][] = []
      for (let i = 0; i < N; i++) {
        const t = i / (N - 1)
        const off = Math.sin(t * Math.PI) * (kind === 'probe' ? 6 : 16) * side
        const x = rx + nx * len * t * 0.35 - ny * off // nasce colado ao corpo e se prepara
        const y = ry + ny * len * t * 0.35 + nx * off
        p.push([x, y, x, y])
      }
      strands.push({
        kind, p, rest, cx, ang, born: now, state: 'reach', snapAt: 0, keep: N, fragFrom: 0,
        settle: kind === 'probe' ? 0 : 140 + Math.random() * 160,
      })
    }

    function step(now: number) {
      const speed = Math.hypot(cur.x - last.x, cur.y - last.y)
      last = { x: cur.x, y: cur.y }
      const n = nearestOnPill(cur.x, cur.y)
      const inside = n.dist < 0
      const near = n.dist >= 0 && n.dist < 170

      // vínculo: parado perto fortalece (~settleSeconds); agitar enfraquece
      if (near && speed < 0.6) still = Math.min(1, still + DT / settleSeconds)
      else if (speed > 6) still = Math.max(0, still - DT * 1.5)
      else if (!near) still = Math.max(0, still - DT * 0.6)

      const mains = strands.filter((s) => s.kind === 'main' && s.state !== 'snap').length
      const probes = strands.filter((s) => s.kind === 'probe' && s.state !== 'snap').length
      const maxMain = 3 + (still > 0.6 ? 1 : 0)
      if (near && mains < maxMain && Math.random() < 0.05 + still * 0.04) spawn(now, 'main')
      if (n.dist < 210 && n.dist > 0 && probes < 4 && Math.random() < 0.03) spawn(now, 'probe')

      const reachMax = 1.7 + still * 0.5
      for (const s of strands) {
        // raízes deslizam devagar; nunca saltam
        if (s.state !== 'snap' && near) {
          s.cx += (n.cx - s.cx) * 0.004
          s.ang += (n.ang - s.ang) * 0.003
        }
        const [rx, ry] = rootXY(s)
        const tip = s.p[N - 1]
        for (let i = 1; i < N; i++) {
          const q = s.p[i]
          const vx = (q[0] - q[2]) * 0.965
          const vy = (q[1] - q[3]) * 0.965
          q[2] = q[0]; q[3] = q[1]
          q[0] += vx; q[1] += vy
        }
        s.p[0][0] = s.p[0][2] = rx
        s.p[0][1] = s.p[0][3] = ry

        if (s.state !== 'snap') {
          const preparing = now - s.born < s.settle
          const gone = inside || n.dist > (s.kind === 'probe' ? 210 : 190) || cur.x < -500
          if (!gone && !preparing) {
            const k = s.kind === 'probe' ? 0.03
              : (s.state === 'grip' ? 0.35 : 0.05) * (0.6 + still * 0.8) * grip
            tip[0] += (cur.x - tip[0]) * Math.min(k, 0.6)
            tip[1] += (cur.y - tip[1]) * Math.min(k, 0.6)
            if (s.kind === 'main' && Math.hypot(cur.x - tip[0], cur.y - tip[1]) < 10) s.state = 'grip'
          }
          const stretch = Math.hypot(tip[0] - rx, tip[1] - ry) / (s.rest * (N - 1))
          const ttl = s.kind === 'probe' ? 1600 : 14000
          if (gone || stretch > reachMax + 0.9 || now - s.born > ttl) {
            s.state = 'snap'
            s.snapAt = now
          }
        }

        for (let k = 0; k < 6; k++) {
          for (let i = 0; i < N - 1; i++) {
            const a = s.p[i], b = s.p[i + 1]
            const dx = b[0] - a[0], dy = b[1] - a[1]
            const d = Math.hypot(dx, dy) || 1e-4
            const diff = (d - s.rest) / d
            const soft = d > s.rest ? 0.35 : 0.5
            if (i === 0) {
              b[0] -= dx * diff * soft * 2; b[1] -= dy * diff * soft * 2
            } else {
              a[0] += dx * diff * soft; a[1] += dy * diff * soft
              b[0] -= dx * diff * soft; b[1] -= dy * diff * soft
            }
          }
          s.p[0][0] = rx; s.p[0][1] = ry
        }

        // rompimento: pescoço afina ~105 ms e divide; ambos recolhem pelo caminho
        if (s.state === 'snap' && now - s.snapAt > SNAP_MS) {
          const mid = Math.floor(N / 2)
          if (!s.frag) {
            s.frag = s.p.slice(mid).map((q) => [...q])
            s.keep = mid + 1
          }
          s.keep = Math.max(1, s.keep - 0.045)
          s.fragFrom += 0.045
          for (const q of s.frag) {
            const vx = (q[0] - q[2]) * 0.985
            const vy = (q[1] - q[3]) * 0.985 + 0.01
            q[2] = q[0]; q[3] = q[1]
            q[0] += vx; q[1] += vy
          }
        }
      }
      strands = strands.filter((s) => !(s.state === 'snap' && s.frag && s.keep <= 1.01 && s.fragFrom >= s.frag.length - 1.2))
      return { cursorGrip: strands.some((s) => s.state === 'grip') }
    }

    function build(now: number, cursorGrip: boolean): number[] {
      const out: number[] = []
      const push = (a: number[], b: number[], ra: number, rb: number) =>
        out.push(a[0], a[1], b[0], b[1], Math.max(0.35, ra), Math.max(0.35, rb))
      const grips: number[][][] = []
      for (const s of strands) {
        const scale = s.kind === 'probe' ? 0.3 : 1
        const stretch = Math.hypot(s.p[N - 1][0] - s.p[0][0], s.p[N - 1][1] - s.p[0][1]) / (s.rest * (N - 1))
        const thin = 1 / Math.max(1, stretch * 0.95)
        const t = s.state === 'snap' ? Math.min(1, (now - s.snapAt) / SNAP_MS) : 0
        const split = s.state === 'snap' && !!s.frag
        const body = split ? Math.max(2, Math.floor(s.keep) + 1) : N
        const rad = (i: number, last: number) => {
          const taper = 1 - (i / (N - 1)) * 0.5
          const neck = s.state === 'snap' && !split && Math.abs(i - N / 2) < 2.5 ? 1 - t * 0.92 : 1
          const bulb = i === last ? 1.4 : 1 // ponta livre engrossa ao recolher
          return 6.6 * scale * taper * thin * neck * (split ? bulb : 1)
        }
        for (let i = 0; i < Math.min(body, N) - 1; i++) {
          push(s.p[i], s.p[i + 1], rad(i, Math.min(body, N) - 1), rad(i + 1, Math.min(body, N) - 1))
        }
        if (s.frag) {
          const from = Math.floor(s.fragFrom)
          for (let i = from; i < s.frag.length - 1; i++) {
            const a = s.frag[i], b = s.frag[i + 1]
            push(a, b, (i === from ? 4.4 : 3.2) * scale, 3.2 * scale)
          }
        }
        if (s.state === 'grip') grips.push(s.p)
      }
      if (grips.length > 1)
        for (let g = 0; g < grips.length - 1; g++)
          for (let i = N - 4; i < N; i++) push(grips[g][i], grips[g + 1][i], 0.9, 0.9)
      if (cursorGrip) {
        const rr = 7 + Math.sin(now / 120)
        for (let k = 0; k < 10; k++) {
          const a0 = (k / 10) * Math.PI * 2, a1 = ((k + 1) / 10) * Math.PI * 2
          push([cur.x + Math.cos(a0) * rr, cur.y + Math.sin(a0) * rr], [cur.x + Math.cos(a1) * rr, cur.y + Math.sin(a1) * rr], 1.7, 1.7)
        }
      }
      return out
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - prevT) / 1000)
      prevT = now
      if (!visible || document.hidden) return
      acc += dt
      let info = { cursorGrip: false }
      while (acc >= DT) {
        info = step(now)
        acc -= DT
      }
      render(build(now, info.cursorGrip))
    }
    render([])
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      holder.classList.remove('gl')
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [reach, grip, settleSeconds])

  return (
    <div className="simb" ref={wrap} style={{ width: W, height: H }}>
      <canvas
        ref={cvs}
        aria-hidden="true"
        className="simb-canvas"
        style={{ width: W + PAD * 2, height: H + PAD * 2, left: -PAD, top: -PAD }}
      />
      <button type="button" className="simb-btn" onClick={onClick} disabled={disabled}>
        <span>{children}</span>
      </button>
    </div>
  )
}
