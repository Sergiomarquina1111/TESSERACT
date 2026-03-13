'use client'
import { useEffect, useRef } from 'react'

// 16 vertices of a 4D hypercube: all (±1, ±1, ±1, ±1)
function makeVertices(): [number, number, number, number][] {
  const v: [number, number, number, number][] = []
  for (let i = 0; i < 16; i++) {
    v.push([
      (i & 1) ? 1 : -1,
      (i & 2) ? 1 : -1,
      (i & 4) ? 1 : -1,
      (i & 8) ? 1 : -1,
    ])
  }
  return v
}

// 32 edges: pairs differing in exactly 1 bit
function makeEdges(): [number, number][] {
  const edges: [number, number][] = []
  for (let i = 0; i < 16; i++) {
    for (let j = i + 1; j < 16; j++) {
      const diff = i ^ j
      if (diff > 0 && (diff & (diff - 1)) === 0) edges.push([i, j])
    }
  }
  return edges
}

// Rotate in XW plane
function rotXW(p: [number, number, number, number], t: number): [number, number, number, number] {
  const c = Math.cos(t), s = Math.sin(t)
  return [p[0] * c - p[3] * s, p[1], p[2], p[0] * s + p[3] * c]
}

// Rotate in YZ plane
function rotYZ(p: [number, number, number, number], t: number): [number, number, number, number] {
  const c = Math.cos(t), s = Math.sin(t)
  return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c, p[3]]
}

// Rotate in ZW plane
function rotZW(p: [number, number, number, number], t: number): [number, number, number, number] {
  const c = Math.cos(t), s = Math.sin(t)
  return [p[0], p[1], p[2] * c - p[3] * s, p[2] * s + p[3] * c]
}

// Project 4D → 3D (perspective)
function proj4to3(p: [number, number, number, number]): [number, number, number] {
  const d = 2.5
  const w = 1 / (d - p[3])
  return [p[0] * w, p[1] * w, p[2] * w]
}

// Project 3D → 2D (perspective)
function proj3to2(p: [number, number, number]): [number, number, number] {
  const d = 3.5
  const z = 1 / (d - p[2])
  return [p[0] * z, p[1] * z, p[2]] // return z for depth
}

const VERTICES = makeVertices()
const EDGES = makeEdges()

export function Tesseract4D({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.current.x = (e.clientX - rect.left) / rect.width - 0.5
      mouse.current.y = (e.clientY - rect.top) / rect.height - 0.5
    }
    window.addEventListener('mousemove', handleMouse)

    let t = 0

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      const mx = mouse.current.x * 0.8
      const my = mouse.current.y * 0.8
      t += 0.006

      const scale = Math.min(w, h) * 0.28

      // Project all 16 vertices
      const pts2d: [number, number, number][] = VERTICES.map(v => {
        let p = rotXW(v, t * 0.7 + mx)
        p = rotYZ(p, t * 0.5 + my * 0.5)
        p = rotZW(p, t * 0.4 + mx * 0.3)
        const p3 = proj4to3(p)
        const p2 = proj3to2(p3)
        return [p2[0] * scale + w / 2, p2[1] * scale + h / 2, p2[2]]
      })

      // Draw edges sorted by depth (back to front)
      const edgeDepths = EDGES.map(([a, b]) => ({
        a, b,
        depth: (pts2d[a][2] + pts2d[b][2]) / 2
      }))
      edgeDepths.sort((x, y) => x.depth - y.depth)

      edgeDepths.forEach(({ a, b, depth }) => {
        const [x1, y1] = pts2d[a]
        const [x2, y2] = pts2d[b]

        // Depth-based opacity & width
        const alpha = Math.max(0.04, Math.min(0.85, (depth + 1) * 0.45))
        const lw = Math.max(0.3, (depth + 1) * 0.8)

        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)

        // Gradient per edge
        const grad = ctx.createLinearGradient(x1, y1, x2, y2)
        grad.addColorStop(0, `rgba(200, 255, 0, ${alpha * 0.9})`)
        grad.addColorStop(0.5, `rgba(0, 229, 255, ${alpha})`)
        grad.addColorStop(1, `rgba(200, 255, 0, ${alpha * 0.9})`)

        ctx.strokeStyle = grad
        ctx.lineWidth = lw
        ctx.stroke()
      })

      // Draw vertices as dots
      pts2d.forEach(([x, y, z]) => {
        const r = Math.max(1.5, (z + 1) * 2)
        const alpha = Math.max(0.1, Math.min(1, (z + 1) * 0.5))
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 255, 0, ${alpha})`
        ctx.fill()
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
    }
  }, [])

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} />
}
