import { useEffect, useState } from 'react'

import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  Timer,
  Zap,
  CheckCircle,
  Trash2,
} from 'lucide-react'

import {
  formatTime,
  loadHistory,
  saveHistory,
  addSession,
  totalFocusMinutes,
  reminders,
} from '../lib/focusBuddy'

import type { FocusSession } from '../lib/focusBuddy'

type SessionStatus =
  | 'idle'
  | 'running'
  | 'paused'
  | 'completed'

const durations = [1, 5, 10, 15, 25, 45, 60]

const MAX_DURATION = 120

const primaryButton =
  'inline-flex cursor-pointer items-center justify-center gap-2 bg-race-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-race-500'

const secondaryButton =
  'inline-flex cursor-pointer items-center justify-center gap-2 border border-carbon-700 px-5 py-3 text-sm font-semibold text-carbon-300 transition-colors hover:border-signal-400 hover:text-signal-400 disabled:cursor-not-allowed disabled:opacity-40'

function FocusBuddyDemo() {
  const [task, setTask] = useState('')
  const [duration, setDuration] = useState(10)

  const [remaining, setRemaining] = useState(600)
  const [totalSeconds, setTotalSeconds] = useState(600)

  const [status, setStatus] =
    useState<SessionStatus>('idle')

  const [deadline, setDeadline] =
    useState<number | null>(null)

  const [history, setHistory] =
    useState<FocusSession[]>(loadHistory)

  const [message, setMessage] = useState(
    'Enter a task and start your focus session.'
  )

  const [reminderSeed, setReminderSeed] = useState(0)

  const sessionActive =
    status === 'running' || status === 'paused'

  const elapsed = Math.max(
    0,
    totalSeconds - remaining
  )

  const progress = Math.min(
    100,
    (elapsed / totalSeconds) * 100
  )

  const reminderIndex =
    Math.floor(elapsed / 120)

  const currentReminder =
    reminders[
      (reminderSeed + reminderIndex) % reminders.length
    ]

  const radius = 105
  const circumference = 2 * Math.PI * radius

  // Update the timer using an absolute deadline.
  useEffect(() => {
    if (deadline === null) return

    const interval = window.setInterval(() => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
      )

      setRemaining(secondsLeft)

      if (secondsLeft === 0) {
        window.clearInterval(interval)

        const session: FocusSession = {
          id: crypto.randomUUID(),
          task,
          minutes: totalSeconds / 60,
          completedAt: new Date(deadline).toISOString(),
        }

        setHistory((previous) =>
          addSession(previous, session)
        )

        setDeadline(null)
        setStatus('completed')
        setMessage('Focus session completed. Excellent work!')
      }
    }, 250)

    return () => window.clearInterval(interval)
  }, [deadline, task, totalSeconds])

  // Persist history whenever completed sessions change.
  useEffect(() => {
    saveHistory(history)
  }, [history])

  function handleDuration(minutes: number) {
    if (sessionActive) return

    setDuration(minutes)
    setRemaining(minutes * 60)
    setTotalSeconds(minutes * 60)
    setStatus('idle')
    setDeadline(null)

    setMessage(
      `${minutes}-minute focus session selected.`
    )
  }

  function handleStart() {
    const taskName = task.trim()

    if (!taskName) {
      setMessage('Please enter a task before starting.')
      return
    }

    if (status === 'paused') {
      setDeadline(Date.now() + remaining * 1000)
      setStatus('running')
      setMessage('Focus session resumed.')
      return
    }

    const seconds = duration * 60

    setTask(taskName)
    setRemaining(seconds)
    setTotalSeconds(seconds)

    setReminderSeed(
      Math.floor(Math.random() * reminders.length)
    )

    setDeadline(Date.now() + seconds * 1000)
    setStatus('running')
    setMessage('Focus session started. Stay focused!')
  }

  function handlePause() {
    if (deadline === null) return

    const secondsLeft = Math.max(
      0,
      Math.ceil((deadline - Date.now()) / 1000)
    )

    // Allow the timer effect to finish an expired session.
    if (secondsLeft === 0) return

    setRemaining(secondsLeft)
    setDeadline(null)
    setStatus('paused')
    setMessage('Focus session paused.')
  }

  function handleReset() {
    setDeadline(null)
    setRemaining(duration * 60)
    setTotalSeconds(duration * 60)
    setStatus('idle')
    setMessage('Timer reset. Ready for another session.')
  }

  function handleExtend() {
    if (!sessionActive) return

    if (totalSeconds >= MAX_DURATION * 60) {
      setMessage('Maximum session duration reached.')
      return
    }

    if (deadline !== null) {
      if (deadline <= Date.now()) return

      const extendedDeadline = deadline + 60000

      setDeadline(extendedDeadline)

      setRemaining(
        Math.ceil(
          (extendedDeadline - Date.now()) / 1000
        )
      )
    } else {
      setRemaining((previous) => previous + 60)
    }

    setTotalSeconds((previous) => previous + 60)

    setMessage('Session extended by one minute.')
  }

  function handleClearHistory() {
    if (
      window.confirm(
        'Delete all completed Focus Buddy sessions?'
      )
    ) {
      setHistory([])
      setMessage('Session history cleared.')
    }
  }

  return (
    <section className="mt-16 overflow-hidden border border-carbon-700 bg-carbon-900/40">

      <div className="race-stripe" />

      <div className="p-5 sm:p-8">

        {/* Application header */}
        <div className="mb-10">

          <div className="mb-3 flex items-center gap-2 text-signal-400">

            <Timer size={20} />

            <span className="font-mono text-xs uppercase tracking-widest">
              Interactive Software Demonstration
            </span>

          </div>

          <h2 className="race-heading mb-4 text-3xl uppercase text-white sm:text-4xl">
            Focus Buddy
          </h2>

          <p className="max-w-3xl leading-relaxed text-carbon-400">
            A browser-based adaptation of my original Python
            productivity application. Set a task, start a focus
            session and track your completed work.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Circular timer */}
          <div className="flex flex-col items-center justify-center border border-carbon-800 bg-carbon-950 p-6">

            <div className="relative w-full max-w-xs">

              <svg
                viewBox="0 0 260 260"
                className="w-full"
                aria-hidden="true"
              >

                <circle
                  cx="130"
                  cy="130"
                  r={radius}
                  fill="none"
                  stroke="#303030"
                  strokeWidth="10"
                />

                {/* Instrument-style tick marks */}
                {Array.from(
                  { length: 60 },
                  (_, index) => (
                    <line
                      key={index}
                      x1="130"
                      y1="37"
                      x2="130"
                      y2={index % 5 === 0 ? 48 : 43}
                      stroke={
                        index % 5 === 0
                          ? '#a3a3a3'
                          : '#404040'
                      }
                      strokeWidth={
                        index % 5 === 0 ? 2 : 1
                      }
                      transform={`rotate(${index * 6} 130 130)`}
                    />
                  )
                )}

                {/* Session progress */}
                <circle
                  cx="130"
                  cy="130"
                  r={radius}
                  fill="none"
                  stroke={
                    status === 'completed'
                      ? '#34d399'
                      : '#dc2626'
                  }
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={
                    circumference * (1 - progress / 100)
                  }
                  transform="rotate(-90 130 130)"
                  className="motion-safe:transition-all motion-safe:duration-500"
                />

              </svg>

              {/* Timer display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">

                <span className="mb-2 font-mono text-xs uppercase tracking-widest text-signal-400">
                  {status === 'completed'
                    ? 'Completed'
                    : status === 'paused'
                      ? 'Paused'
                      : 'Focus Session'}
                </span>

                <div
                  role="timer"
                  aria-label="Time remaining"
                  className="font-mono text-5xl font-bold tracking-tight text-white sm:text-6xl"
                >
                  {formatTime(remaining)}
                </div>

                <span className="mt-3 text-sm text-carbon-400">
                  {Math.floor(progress)}% complete
                </span>

              </div>

            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">

              {status === 'running' ? (
                <button
                  type="button"
                  onClick={handlePause}
                  className={primaryButton}
                >
                  <Pause size={18} />
                  Pause
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStart}
                  className={primaryButton}
                >
                  <Play size={18} />

                  {status === 'paused'
                    ? 'Resume'
                    : 'Start Session'}

                </button>
              )}

              <button
                type="button"
                onClick={handleReset}
                className={secondaryButton}
              >
                <RotateCcw size={18} />
                Reset
              </button>

            </div>

          </div>

          {/* Session configuration */}
          <div>

            <label
              htmlFor="focus-task"
              className="mb-3 block text-sm font-semibold text-white"
            >
              What are you working on?
            </label>

            <input
              id="focus-task"
              type="text"
              value={task}
              maxLength={100}
              disabled={sessionActive}
              onChange={(event) =>
                setTask(event.target.value)
              }
              placeholder="Enter your task..."
              className="mb-6 w-full border border-carbon-700 bg-carbon-950 px-4 py-3 text-white placeholder:text-carbon-500 disabled:opacity-60"
            />

            <p className="mb-3 text-sm font-semibold text-white">
              Session Duration
            </p>

            <div className="mb-6 flex flex-wrap gap-2">

              {durations.map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  disabled={sessionActive}
                  aria-pressed={duration === minutes}
                  onClick={() => handleDuration(minutes)}
                  className={`cursor-pointer border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                    duration === minutes
                      ? 'border-race-600 bg-race-600 text-white'
                      : 'border-carbon-700 bg-carbon-950 text-carbon-300 hover:border-signal-400'
                  }`}
                >
                  {minutes}m
                </button>
              ))}

            </div>

            <button
              type="button"
              disabled={
                !sessionActive ||
                totalSeconds >= MAX_DURATION * 60
              }
              onClick={handleExtend}
              className={`${secondaryButton} mb-6 w-full`}
            >
              <Plus size={18} />
              Extend by 1 Minute
            </button>

            {/* Motivational reminder */}
            <div className="border-l-2 border-signal-400 bg-signal-400/5 p-5">

              <div className="mb-3 flex items-center gap-2 text-signal-400">

                <Zap size={19} />

                <span className="font-mono text-xs uppercase tracking-wider">
                  Motivation
                </span>

              </div>

              <p className="font-medium leading-relaxed text-carbon-200">

                {sessionActive
                  ? currentReminder
                  : status === 'completed'
                    ? 'You finished strong. Take a well-earned break.'
                    : 'Set your objective and make your time count.'}

              </p>

            </div>

            <div
              role="status"
              className="mt-4 border border-carbon-800 bg-carbon-950 p-4"
            >

              <p className="mb-2 font-mono text-xs uppercase text-carbon-400">
                Session Status
              </p>

              <p className="text-sm text-carbon-200">
                {message}
              </p>

            </div>

          </div>

        </div>

        {/* Completed-session statistics */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">

          <div className="border border-carbon-800 bg-carbon-950 p-6">

            <p className="font-mono text-xs uppercase tracking-wider text-carbon-400">
              Completed Sessions
            </p>

            <p className="race-heading mt-3 text-4xl text-signal-400">
              {history.length}
            </p>

          </div>

          <div className="border border-carbon-800 bg-carbon-950 p-6">

            <p className="font-mono text-xs uppercase tracking-wider text-carbon-400">
              Total Focus Time
            </p>

            <p className="race-heading mt-3 text-4xl text-signal-400">
              {totalFocusMinutes(history)}

              <span className="ml-2 text-lg text-carbon-400">
                min
              </span>

            </p>

          </div>

        </div>

        {/* Session history */}
        <div className="mt-10">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

            <h3 className="text-xl font-bold text-white">
              Session History
            </h3>

            {history.length > 0 && (
              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex cursor-pointer items-center gap-2 text-sm text-carbon-400 hover:text-race-400"
              >
                <Trash2 size={16} />
                Clear History
              </button>
            )}

          </div>

          {history.length === 0 ? (
            <div className="border border-dashed border-carbon-700 p-8 text-center text-sm text-carbon-400">
              No completed sessions yet. Start your first
              session to begin tracking your progress.
            </div>
          ) : (
            <div className="max-h-80 space-y-3 overflow-y-auto">

              {history.map((session) => (
                <article
                  key={session.id}
                  className="flex items-start gap-4 border border-carbon-800 bg-carbon-950 p-4"
                >

                  <CheckCircle
                    size={21}
                    className="mt-1 shrink-0 text-emerald-400"
                  />

                  <div className="min-w-0 flex-1">

                    <h4 className="break-words font-medium text-white">
                      {session.task}
                    </h4>

                    <p className="mt-1 text-xs text-carbon-400">
                      {new Date(
                        session.completedAt
                      ).toLocaleString()}
                    </p>

                  </div>

                  <span className="shrink-0 font-mono text-sm font-semibold text-signal-400">
                    {session.minutes} min
                  </span>

                </article>
              ))}

            </div>
          )}

        </div>

        {/* Implementation information */}
        <p className="mt-8 border-t border-carbon-800 pt-5 text-xs leading-relaxed text-carbon-400">
          Built using React, TypeScript, SVG and browser local
          storage. This application adapts the functionality of
          my original Python project for the web. Up to 50
          completed sessions are retained locally when browser
          storage is available. Keep this page open during
          active sessions. No task information is sent to a server.
        </p>

      </div>

    </section>
  )
}

export default FocusBuddyDemo