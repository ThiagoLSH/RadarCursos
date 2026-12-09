import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Botão "Simbionte": pílula de matéria preta com fios elásticos que nascem das
 * bordas, agarram o cursor, esticam e rompem. Inspirado no conceito de
 * gssartori.com/skills (Simbionte botão); código próprio em Canvas 2D.
 * Continua um <button> real; sem movimento se prefers-reduced-motion.
 */
const W = 216
const H = 62
const R = H / 2
const PAD = 130
const N = 14
const DT = 1 / 240
const SNAP_MS = 105

interface Strand {
  p: number[][] // [x, y, px, py]
  rest: number
  cx: number // raiz: posição no eixo central da pílula
  ang: number
  born: number
  state: 'reach' | 'grip' | 'snap'
  snapAt: number
  frag?: number[][]
  fade: number
  keep: number // nós ainda ativos no fragmento do corpo
}

export default function BotaoSimbionte({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
}) {
  const cvs = useRef<HTMLCanvasElement>(null)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = cvs.current!
    const holder = wrap.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c2d = canvas.getContext('2d')
    if (!c2d) return
    const ctx: CanvasRenderingContext2D = c2d

    const dpr = Math.min(devicePixelRatio || 1, 2)
    canvas.width = (W + PAD * 2) * dpr
    canvas.height = (H + PAD * 2) * dpr
    ctx.scale(dpr, dpr)

    const cx0 = PAD + W / 2
    const cy0 = PAD + H / 2
    const half = W / 2 - R // meia extensão do eixo central
    const rootXY = (s: Strand) => [
      cx0 + s.cx + Math.cos(s.ang) * R,
      cy0 + Math.sin(s.ang) * R,
    ]

    let cur = { x: -999, y: -999, vx: 0, vy: 0, inside: false }
    let last = { x: -999, y: -999 }
    let still = 0 // 0..1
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
    const onLeave = () => {
      cur.x = -999
      cur.y = -999
    }
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(holder)

    const nearestOnPill = (x: number, y: number) => {
      const cx = Math.max(-half, Math.min(half, x - cx0))
      const dx = x - cx0 - cx
      const dy = y - cy0
      const d = Math.hypot(dx, dy)
      return { cx, ang: Math.atan2(dy, dx), dist: d - R }
    }

    function spawn(now: number) {
      const n = nearestOnPill(cur.x, cur.y)
      const rx = cx0 + n.cx + Math.cos(n.ang) * R
      const ry = cy0 + Math.sin(n.ang) * R
      const len = Math.min(Math.max(n.dist * 0.75, 30), 95)
      const rest = len / (N - 1)
      const side = Math.random() < 0.5 ? -1 : 1
      const nx = Math.cos(n.ang)
      const ny = Math.sin(n.ang)
      const p: number[][] = []
      for (let i = 0; i < N; i++) {
        const t = i / (N - 1)
        const off = Math.sin(t * Math.PI) * 14 * side
        const x = rx + nx * len * t - ny * off
        const y = ry + ny * len * t + nx * off
        p.push([x, y, x, y])
      }
      strands.push({
        p, rest,
        cx: n.cx + (Math.random() - 0.5) * 40,
        ang: n.ang + (Math.random() - 0.5) * 0.6,
        born: now, state: 'reach', snapAt: 0, fade: 1, keep: N,
      })
    }

    function step(now: number) {
      cur.vx = cur.x - last.x
      cur.vy = cur.y - last.y
      const speed = Math.hypot(cur.vx, cur.vy)
      last = { x: cur.x, y: cur.y }
      const n = nearestOnPill(cur.x, cur.y)
      cur.inside = n.dist < 0
      const near = n.dist >= 0 && n.dist < 120

      // vínculo: parado perto fortalece em ~3s; agitar enfraquece
      if (near && speed < 0.6) still = Math.min(1, still + DT / 3)
      else if (speed > 6) still = Math.max(0, still - DT * 1.5)
      else if (!near) still = Math.max(0, still - DT * 0.6)

      const live = strands.filter((s) => s.state !== 'snap').length
      const maxStr = 3 + (still > 0.6 ? 1 : 0)
      if (near && live < maxStr && Math.random() < 0.035 + still * 0.03) spawn(now)

      const reachMax = 1.7 + still * 0.5
      for (const s of strands) {
        // raiz desliza devagar até o ponto mais próximo
        if (s.state !== 'snap' && near) {
          s.cx += (n.cx - s.cx) * 0.004
          s.ang += (n.ang - s.ang) * 0.003
        }
        const [rx, ry] = rootXY(s)
        const tip = s.p[N - 1]
        // integração (verlet)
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
          const gone = cur.inside || n.dist > 150 || cur.x < -500
          const dToCur = Math.hypot(cur.x - tip[0], cur.y - tip[1])
          if (!gone) {
            const k = (s.state === 'grip' ? 0.35 : 0.05) * (0.6 + still * 0.8)
            tip[0] += (cur.x - tip[0]) * k
            tip[1] += (cur.y - tip[1]) * k
            if (dToCur < 10) s.state = 'grip'
          }
          const stretch = Math.hypot(tip[0] - rx, tip[1] - ry) / (s.rest * (N - 1))
          if (gone || stretch > reachMax + 0.9 || now - s.born > 14000) {
            s.state = 'snap'
            s.snapAt = now
          }
        }
        // restrições de distância (elásticas)
        const iters = 6
        for (let k = 0; k < iters; k++) {
          for (let i = 0; i < N - 1; i++) {
            const a = s.p[i], b = s.p[i + 1]
            const dx = b[0] - a[0], dy = b[1] - a[1]
            const d = Math.hypot(dx, dy) || 0.0001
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

        // rompimento: pescoço afina ~105ms, depois divide em dois fragmentos
        if (s.state === 'snap') {
          const t = now - s.snapAt
          if (t > SNAP_MS) {
            if (!s.frag) s.frag = s.p.slice(Math.floor(N / 2)).map((q) => [...q])
            s.keep = Math.max(1, s.keep - 0.25)
            s.fade -= 0.012
            for (const q of s.frag) {
              q[0] += (q[0] - q[2]) * 0.96 + 0.0
              const vx = q[0] - q[2]
              q[2] = q[0] - vx
              q[1] += 0.02
            }
          }
        }
      }
      strands = strands.filter((s) => !(s.state === 'snap' && (s.keep <= 1 || s.fade <= 0)))
    }

    const prim = (a: number[], b: number[], w: number) => {
      ctx.lineWidth = Math.max(0.6, w)
      ctx.beginPath()
      ctx.moveTo(a[0], a[1])
      ctx.lineTo(b[0], b[1])
      ctx.stroke()
    }

    function draw(now: number) {
      ctx.clearRect(0, 0, W + PAD * 2, H + PAD * 2)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      const grips: number[][][] = []
      for (const s of strands) {
        const t = s.state === 'snap' ? Math.min(1, (now - s.snapAt) / SNAP_MS) : 0
        const body = s.state === 'snap' && s.snapAt && now - s.snapAt > SNAP_MS ? Math.floor(s.keep) : N
        const stretch = Math.hypot(s.p[N - 1][0] - s.p[0][0], s.p[N - 1][1] - s.p[0][1]) / (s.rest * (N - 1))
        const thin = 1 / Math.max(1, stretch * 0.9)
        ctx.globalAlpha = s.state === 'snap' ? Math.max(0, s.fade) : 1
        // corpo da fibra
        ctx.strokeStyle = '#080a0d'
        for (let i = 0; i < Math.min(body, N) - 1; i++) {
          const taper = 1 - (i / (N - 1)) * 0.55
          const neck = s.state === 'snap' && i >= N / 2 - 2 && i <= N / 2 + 1 ? 1 - t * 0.9 : 1
          prim(s.p[i], s.p[i + 1], 8.5 * taper * thin * neck)
        }
        // brilho sutil
        ctx.strokeStyle = 'rgba(170,185,215,0.28)'
        for (let i = 0; i < Math.min(body, N) - 1; i++) {
          const a = [s.p[i][0], s.p[i][1] - 1.1], b = [s.p[i + 1][0], s.p[i + 1][1] - 1.1]
          prim(a, b, 0.9)
        }
        if (s.frag) {
          ctx.strokeStyle = '#080a0d'
          for (let i = 0; i < s.frag.length - 1; i++) prim(s.frag[i], s.frag[i + 1], 3.2)
        }
        if (s.state === 'grip') grips.push(s.p)
      }
      ctx.globalAlpha = 1
      // teias entre fios que seguram o cursor
      if (grips.length > 1) {
        ctx.strokeStyle = 'rgba(8,10,13,0.85)'
        for (let g = 0; g < grips.length - 1; g++) {
          for (let i = N - 4; i < N; i++) prim(grips[g][i], grips[g + 1][i], 1.1)
        }
      }
      // anel que "agarra" o cursor
      if (grips.length) {
        ctx.strokeStyle = '#080a0d'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(cur.x, cur.y, 7 + Math.sin(now / 120), 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - prevT) / 1000)
      prevT = now
      if (!visible || document.hidden) return
      acc += dt
      while (acc >= DT) {
        step(now)
        acc -= DT
      }
      draw(now)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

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
