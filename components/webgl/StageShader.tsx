'use client'
import { useEffect, useRef } from 'react'

const VERT = `
  attribute vec2 a_pos;
  void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

// Stage 0 — "Find the invisible" — slow plasma interference
const FRAG_0 = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    float t = u_time * 0.4;
    vec2 p = uv * 6.0 - 3.0;
    float v = 0.0;
    v += sin(p.x + t);
    v += sin(p.y * 0.8 + t * 1.1);
    v += sin((p.x + p.y) * 0.6 + t * 0.9);
    v += sin(sqrt(p.x*p.x + p.y*p.y) * 1.2 + t);
    v = (v + 4.0) / 8.0;
    vec3 c = mix(vec3(0.031, 0.031, 0.059), vec3(0.2, 0.8, 0.0) * 0.12, v * v);
    gl_FragColor = vec4(c, 1.0);
  }
`

// Stage 1 — "Break the assumption" — shattering wave interference
const FRAG_1 = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    float t = u_time * 0.5;
    vec2 p = uv * 8.0 - 4.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float v = sin(r * 2.0 - t * 2.0) * cos(a * 3.0 + t);
    v += sin(r * 3.5 + t) * 0.5;
    v = abs(v);
    vec3 c = mix(vec3(0.031, 0.031, 0.059), vec3(0.0, 0.9, 1.0) * 0.1, v);
    gl_FragColor = vec4(c, 1.0);
  }
`

// Stage 2 — "Build the loop" — cellular automata / voronoi
const FRAG_2 = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    float t = u_time * 0.25;
    vec2 p = uv * 12.0;
    vec2 i = floor(p);
    vec2 f = fract(p);
    float minD = 9.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 n = vec2(float(x), float(y));
        vec2 cell = i + n;
        vec2 pt = vec2(hash(cell + 0.1), hash(cell + 0.7));
        pt = 0.5 + 0.5 * sin(t + 6.28 * pt);
        float d = length(n + pt - f);
        minD = min(minD, d);
      }
    }
    float v = minD;
    vec3 c = mix(vec3(0.031, 0.031, 0.059), vec3(0.48, 0.36, 1.0) * 0.15, 1.0 - v);
    c += vec3(0.48, 0.36, 1.0) * 0.05 * step(v, 0.05);
    gl_FragColor = vec4(c, 1.0);
  }
`

// Stage 3 — "Show the cost" — reaction-diffusion / organic spread
const FRAG_3 = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(43.12, 71.8))) * 3891.2); }
  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    float t = u_time * 0.3;
    vec2 p = uv * 10.0;
    float v = 0.0;
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      vec2 seed = vec2(hash(vec2(fi, 0.0)), hash(vec2(0.0, fi))) * 10.0;
      seed += vec2(sin(t * 0.3 + fi), cos(t * 0.4 + fi)) * 2.0;
      float d = length(p - seed);
      v += exp(-d * 0.4) * 0.8;
    }
    v = clamp(v, 0.0, 1.0);
    vec3 col1 = vec3(1.0, 0.24, 0.34) * 0.12;
    vec3 c = mix(vec3(0.031, 0.031, 0.059), col1, v);
    gl_FragColor = vec4(c, 1.0);
  }
`

// Stage 4 — "The Revelation" — explosive crystalline radiance
const FRAG_4 = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    float t = u_time * 0.6;
    vec2 p = (uv - 0.5) * 3.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float rays = sin(a * 8.0 + t) * cos(a * 3.0 - t * 0.7);
    float burst = exp(-r * 1.8) * (rays * 0.5 + 0.5);
    float ring = exp(-abs(r - 0.6 - sin(t * 0.5) * 0.1) * 8.0) * 0.4;
    float v = burst + ring;
    vec3 lime = vec3(0.2, 0.8, 0.0);
    vec3 cyan = vec3(0.0, 0.9, 1.0);
    vec3 col = mix(lime, cyan, sin(a + t) * 0.5 + 0.5) * 0.18 * v;
    vec3 c = vec3(0.031, 0.031, 0.059) + col;
    gl_FragColor = vec4(c, 1.0);
  }
`

const FRAGS = [FRAG_0, FRAG_1, FRAG_2, FRAG_3, FRAG_4]

function buildProgram(gl: WebGLRenderingContext, frag: string): WebGLProgram | null {
  const vs = gl.createShader(gl.VERTEX_SHADER)!
  gl.shaderSource(vs, VERT)
  gl.compileShader(vs)

  const fs = gl.createShader(gl.FRAGMENT_SHADER)!
  gl.shaderSource(fs, frag)
  gl.compileShader(fs)

  const prog = gl.createProgram()!
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error(gl.getShaderInfoLog(fs))
    return null
  }
  return prog
}

export function StageShader({ stage }: { stage: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const stageRef = useRef(stage)

  useEffect(() => { stageRef.current = stage }, [stage])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false })
    if (!gl) return

    // Build all programs
    const programs = FRAGS.map(f => buildProgram(gl, f))

    // Full-screen quad
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    let t0 = performance.now()

    const draw = () => {
      const prog = programs[stageRef.current]
      if (!prog) { rafRef.current = requestAnimationFrame(draw); return }

      gl.useProgram(prog)

      const aPos = gl.getAttribLocation(prog, 'a_pos')
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      gl.enableVertexAttribArray(aPos)
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

      gl.uniform2f(gl.getUniformLocation(prog, 'u_res'), canvas.width, canvas.height)
      gl.uniform1f(gl.getUniformLocation(prog, 'u_time'), (performance.now() - t0) * 0.001)

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

      rafRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      const ext = gl.getExtension('WEBGL_lose_context')
      ext?.loseContext()
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: 0.85 }} />
}
