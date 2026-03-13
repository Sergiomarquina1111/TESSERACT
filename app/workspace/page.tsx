'use client'
import { useState } from 'react'
import { StageShader } from '@/components/webgl/StageShader'

const stages = [
  {
    num: '01', title: 'Find the invisible',
    question: 'What has everyone stopped questioning about this problem?',
    hint: 'Look for assumptions so baked-in that nobody notices them anymore.',
    color: '#C8FF00',
  },
  {
    num: '02', title: 'Break the assumption',
    question: 'What does it look like when that assumption completely fails?',
    hint: 'ML sees the pattern. OpenGL makes it real. Describe the failure vividly.',
    color: '#00E5FF',
  },
  {
    num: '03', title: 'Build the loop',
    question: 'How does the visible truth feed back into the model?',
    hint: 'This is the feedback loop — the system watching itself think.',
    color: '#7B5CFF',
  },
  {
    num: '04', title: 'Show the cost',
    question: 'What is the cost if nobody solves this? Who pays it?',
    hint: "Every number is someone's reality. Show the human behind the data.",
    color: '#FF3D57',
  },
  {
    num: '05', title: 'The revelation',
    question: 'What is the one sentence that nobody else in the room will say?',
    hint: "You didn't solve the problem. You showed what was living inside it.",
    color: '#C8FF00',
  },
]

export default function WorkspacePage() {
  const [problem, setProblem] = useState('')
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<string[]>(Array(5).fill(''))
  const [draft, setDraft] = useState('')

  function start() {
    if (problem.trim().length < 10) return
    setStarted(true)
  }

  function saveAndNext() {
    const updated = [...answers]
    updated[current] = draft
    setAnswers(updated)
    setDraft('')
    if (current < 4) setCurrent(current + 1)
  }

  function goTo(i: number) {
    if (!started) return
    const updated = [...answers]
    updated[current] = draft
    setAnswers(updated)
    setDraft(answers[i])
    setCurrent(i)
  }

  const stage = stages[current]
  const completed = answers.filter(Boolean).length

  if (!started) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-8 relative overflow-hidden">

        {/* Stage 0 shader as background */}
        <div className="absolute inset-0 z-0">
          <StageShader stage={0} />
        </div>
        <div className="absolute inset-0 z-[1]"
          style={{ background: 'radial-gradient(ellipse at center, transparent 20%, rgba(8,8,15,0.85) 70%)' }} />

        <div className="w-full max-w-xl relative z-10">
          <div className="font-mono text-xs text-lime uppercase tracking-widest mb-4">Framework engine</div>
          <h1 className="font-display font-800 text-5xl leading-tight mb-3">
            What is your<br /><span className="text-lime">problem statement?</span>
          </h1>
          <p className="text-muted text-sm leading-relaxed mb-8">
            The shader behind you shifts with every stage.
            Drop your problem and let the framework find what nobody else will see.
          </p>
          <textarea value={problem} onChange={e => setProblem(e.target.value)}
            className="input-dark w-full resize-none text-sm leading-relaxed"
            rows={5}
            placeholder="e.g. Design a system to detect early signs of crop failure using sensor data and satellite imagery..." />
          <div className="flex items-center justify-between mt-4">
            <span className="font-mono text-xs text-muted">{problem.length} chars</span>
            <button onClick={start} disabled={problem.trim().length < 10}
              className="btn-lime py-3 px-8 disabled:opacity-40 disabled:cursor-not-allowed">
              Start framework →
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col relative overflow-hidden">

      {/* Stage-reactive WebGL shader */}
      <div className="absolute inset-0 z-0 transition-opacity duration-1000">
        <StageShader stage={current} />
      </div>
      {/* Content overlay */}
      <div className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'rgba(8,8,15,0.72)' }} />

      {/* Top bar */}
      <div className="relative z-10 border-b border-white/5 px-8 py-4 flex items-center justify-between shrink-0 backdrop-blur-sm">
        <div>
          <div className="font-mono text-xs text-muted uppercase tracking-widest">Framework engine</div>
          <div className="text-sm font-600 mt-0.5 truncate max-w-md text-white/80">
            {problem.slice(0, 60)}{problem.length > 60 ? '…' : ''}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs" style={{ color: stage.color }}>{completed}/5 complete</span>
          <button onClick={() => { setStarted(false); setCurrent(0); setAnswers(Array(5).fill('')); setProblem('') }}
            className="btn-ghost py-2 px-4 text-xs">
            New session
          </button>
        </div>
      </div>

      <div className="relative z-10 flex flex-1 overflow-hidden">

        {/* Stage nav */}
        <div className="w-[200px] border-r border-white/5 py-6 px-3 shrink-0 overflow-y-auto backdrop-blur-sm">
          <div className="font-mono text-[10px] text-muted uppercase tracking-widest px-3 mb-3">Stages</div>
          {stages.map((s, i) => (
            <button key={i} onClick={() => goTo(i)}
              className={`w-full text-left px-3 py-3 mb-1 transition-all border-l-2 ${
                i === current
                  ? 'border-l-[var(--lime)] text-white'
                  : answers[i] ? 'border-l-white/20 text-white/60 hover:bg-white/3' : 'border-l-transparent text-muted hover:bg-white/3'
              }`}
              style={i === current ? { borderLeftColor: s.color, background: s.color + '0D' } : {}}>
              <div className="font-mono text-[10px] uppercase tracking-wider mb-0.5"
                style={{ color: i === current ? s.color : undefined }}>{s.num}</div>
              <div className="text-xs font-600 leading-tight">{s.title}</div>
              {answers[i] && i !== current && (
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ background: s.color + '80' }} />
              )}
            </button>
          ))}
        </div>

        {/* Main */}
        <div className="flex-1 p-10 overflow-y-auto">
          <div className="max-w-2xl">

            {/* Stage header */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-5">
                <span className="font-display font-800 text-6xl leading-none"
                  style={{ color: stage.color + '15' }}>{stage.num}</span>
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest mb-1"
                    style={{ color: stage.color }}>Stage {stage.num} of 05</div>
                  <div className="font-display font-800 text-2xl">{stage.title}</div>
                </div>
              </div>

              {/* Progress */}
              <div className="flex gap-1.5">
                {stages.map((s, i) => (
                  <div key={i} className="h-0.5 flex-1 transition-all duration-500"
                    style={{ background: i <= current ? s.color : 'rgba(255,255,255,0.08)' }} />
                ))}
              </div>
            </div>

            {/* Question card */}
            <div className="card-dark p-6 mb-6 backdrop-blur-sm"
              style={{ borderLeftColor: stage.color, borderLeftWidth: '3px' }}>
              <div className="font-display font-700 text-xl text-white mb-3 leading-snug">
                {stage.question}
              </div>
              <div className="font-mono text-xs text-muted leading-relaxed">{stage.hint}</div>
            </div>

            {/* Answer */}
            <div className="mb-6">
              <label className="font-mono text-[10px] text-muted uppercase tracking-widest block mb-2">
                Your answer
              </label>
              <textarea
                value={draft || answers[current]}
                onChange={e => setDraft(e.target.value)}
                className="input-dark w-full resize-none text-sm leading-relaxed backdrop-blur-sm"
                rows={6}
                placeholder="Think deeply. Write freely. There are no wrong answers here..."
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <button onClick={() => current > 0 && goTo(current - 1)} disabled={current === 0}
                className="btn-ghost py-2.5 px-6 text-sm disabled:opacity-30 disabled:cursor-not-allowed">
                ← Previous
              </button>
              <button onClick={saveAndNext} className="btn-lime py-2.5 px-8 text-sm">
                {current < 4 ? 'Save & next →' : 'Complete revelation ✦'}
              </button>
            </div>

            {/* Revelation */}
            {completed === 5 && (
              <div className="mt-10 p-8 backdrop-blur-sm"
                style={{ border: '1px solid ' + stage.color + '30', background: 'rgba(8,8,15,0.8)' }}>
                <div className="font-mono text-xs text-lime uppercase tracking-widest mb-4">
                  ✦ Revelation complete
                </div>
                <div className="font-display font-700 text-2xl mb-6 text-white/90 leading-tight">
                  &ldquo;{answers[4]}&rdquo;
                </div>
                <div className="space-y-3">
                  {stages.slice(0, 4).map((s, i) => (
                    <div key={i} className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider mt-0.5 shrink-0"
                        style={{ color: s.color }}>{s.num}</span>
                      <p className="text-sm text-muted leading-relaxed">{answers[i]}</p>
                    </div>
                  ))}
                </div>
                <button className="btn-lime mt-6 text-sm py-2.5 px-6">Save to portfolio →</button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}
