import { useEffect, useState } from 'react'
import {
  FiCheckCircle,
  FiCircle,
  FiClock,
  FiPause,
  FiPlay,
  FiPlus,
  FiRotateCcw,
  FiTrash2,
} from 'react-icons/fi'
import { useStudy } from '../context/StudyContext'
import { useToast } from '../context/ToastContext'
import { formatDisplayDate } from '../data/seedData'

const PRESETS = [
  { label: 'Pomodoro', minutes: 25 },
  { label: 'Deep Focus', minutes: 50 },
  { label: 'Short Break', minutes: 10 },
]

export default function StudyPlannerPage() {
  const { studyPlans, spaces, addStudyPlan, toggleStudyPlan, deleteStudyPlan } = useStudy()
  const { showToast } = useToast()

  // Focus Timer State
  const [selectedPreset, setSelectedPreset] = useState(25)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)

  // New Study Block Form
  const [form, setForm] = useState({
    title: '',
    subject: 'Core Concept',
    date: new Date().toISOString().slice(0, 10),
    startTime: '09:00',
    endTime: '11:00',
    mode: 'Pomodoro (25/5)',
    spaceName: spaces[0]?.name || 'Athenaeum Silent Library',
    priority: 'High',
  })

  useEffect(() => {
    if (!running) return undefined
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false)
          showToast('Focus session completed! Take a short stretch break.', 'success')
          return selectedPreset * 60
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [running, selectedPreset, showToast])

  const applyPreset = (mins) => {
    setRunning(false)
    setSelectedPreset(mins)
    setSecondsLeft(mins * 60)
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')
  const timerProgress = ((selectedPreset * 60 - secondsLeft) / (selectedPreset * 60)) * 100

  const handleAddPlan = (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      showToast('Please enter a topic or task title.', 'error')
      return
    }
    addStudyPlan({ ...form, title: form.title.trim() })
    setForm((prev) => ({ ...prev, title: '' }))
    showToast('Study session added to your schedule!', 'success')
  }

  const doneCount = studyPlans.filter((p) => p.completed).length
  const pct = studyPlans.length ? Math.round((doneCount / studyPlans.length) * 100) : 0

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6D28D9]">
            Schedule &amp; Focus Toolkit
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
            Smart Study Planner
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Separate difficult topics into calm, timed study blocks—even if studying at home feels impossible.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm">
          <span className="text-slate-500">Progress:</span>{' '}
          <strong className="text-[#6D28D9]">
            {doneCount}/{studyPlans.length} completed ({pct}%)
          </strong>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Focus Timer + Add Form */}
        <div className="space-y-6 lg:col-span-5">
          {/* Focus Timer */}
          <div className="hero-mesh rounded-3xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Focus Timer</h2>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                {running ? 'Focusing...' : 'Ready'}
              </span>
            </div>

            <div className="mt-4 flex gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => applyPreset(p.minutes)}
                  className={`flex-1 rounded-xl px-2 py-2 text-xs font-bold transition ${
                    selectedPreset === p.minutes
                      ? 'bg-cyan-400 text-[#0B1F3A]'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="my-7 text-center">
              <div className="font-mono text-6xl font-extrabold tracking-wider sm:text-7xl">
                {mm}:{ss}
              </div>
              <div className="mx-auto mt-4 h-2 w-full max-w-xs overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-purple-400 transition-all duration-500"
                  style={{ width: `${timerProgress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-extrabold text-[#0B1F3A] shadow-lg transition hover:bg-cyan-50"
              >
                {running ? <FiPause className="h-4 w-4" /> : <FiPlay className="h-4 w-4" />}
                {running ? 'Pause' : 'Start Focus'}
              </button>
              <button
                type="button"
                onClick={() => applyPreset(selectedPreset)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
                aria-label="Reset timer"
              >
                <FiRotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Add Study Session */}
          <form
            onSubmit={handleAddPlan}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#0B1F3A]">
              <FiPlus className="h-5 w-5 text-[#6D28D9]" /> Add Study Block
            </h2>

            <div className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Topic / Task
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Organic Chemistry Chapter 3"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Subject Tag
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Start</label>
                  <input
                    type="time"
                    value={form.startTime}
                    onChange={(e) => setForm((p) => ({ ...p, startTime: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">End</label>
                  <input
                    type="time"
                    value={form.endTime}
                    onChange={(e) => setForm((p) => ({ ...p, endTime: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Study Method
                  </label>
                  <select
                    value={form.mode}
                    onChange={(e) => setForm((p) => ({ ...p, mode: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium"
                  >
                    <option>Pomodoro (25/5)</option>
                    <option>Deep Focus (50/10)</option>
                    <option>Timed Exam Simulation</option>
                    <option>Active Recall</option>
                    <option>Light Revision</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Location
                  </label>
                  <select
                    value={form.spaceName}
                    onChange={(e) => setForm((p) => ({ ...p, spaceName: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium"
                  >
                    {spaces.map((sp) => (
                      <option key={sp._id} value={sp.name}>
                        {sp.name}
                      </option>
                    ))}
                    <option value="Home / Quiet Desk">Home / Quiet Desk</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] py-3 text-sm font-bold text-white shadow-md hover:opacity-95"
              >
                Add to Timetable
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Scheduled List */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0B1F3A]">Your Separated Study Schedule</h2>
              <span className="text-xs font-semibold text-slate-500">{studyPlans.length} blocks</span>
            </div>

            <div className="mb-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>

            {studyPlans.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-500">
                No study blocks scheduled yet. Add your first focused session on the left!
              </p>
            ) : (
              <div className="space-y-3">
                {studyPlans.map((plan) => (
                  <div
                    key={plan._id}
                    className={`flex items-start gap-3.5 rounded-2xl border p-4 transition ${
                      plan.completed
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-slate-200 bg-slate-50/60 hover:border-[#6D28D9]/40 hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleStudyPlan(plan._id)}
                      className="mt-0.5 shrink-0 text-[#6D28D9] transition hover:scale-110"
                      aria-label={plan.completed ? 'Mark incomplete' : 'Mark complete'}
                    >
                      {plan.completed ? (
                        <FiCheckCircle className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <FiCircle className="h-5 w-5 text-slate-400" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`text-sm font-bold ${
                            plan.completed ? 'line-through text-slate-500' : 'text-[#0B1F3A]'
                          }`}
                        >
                          {plan.title}
                        </h3>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            plan.priority === 'High'
                              ? 'bg-rose-100 text-rose-700'
                              : plan.priority === 'Medium'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-cyan-100 text-cyan-700'
                          }`}
                        >
                          {plan.priority}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                          <FiClock className="h-3.5 w-3.5 text-[#06B6D4]" />
                          {formatDisplayDate(plan.date)} · {plan.startTime} – {plan.endTime}
                        </span>
                        <span className="rounded-md bg-purple-50 px-2 py-0.5 font-semibold text-[#6D28D9]">
                          {plan.subject}
                        </span>
                        <span>{plan.mode}</span>
                        <span className="truncate font-medium text-slate-600">@ {plan.spaceName}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteStudyPlan(plan._id)}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Delete study block"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
