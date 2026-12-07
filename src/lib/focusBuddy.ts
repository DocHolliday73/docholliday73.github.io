export interface FocusSession {
  id: string
  task: string
  minutes: number
  completedAt: string
}

const STORAGE_KEY = 'focus-buddy-sessions-v1'

const MAX_HISTORY = 50

export const reminders = [
  'Keep your momentum. You are making progress.',
  'One task at a time. Stay focused.',
  'Discipline today creates opportunities tomorrow.',
  'Stay consistent. Small steps produce big results.',
  'You have started. Now finish strong.',
  'Progress is built one focused session at a time.',
  'Stay in control of your attention.',
  'Keep going. Make this session count.',
]

// Convert seconds into MM:SS format.
export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return (
    String(minutes).padStart(2, '0') +
    ':' +
    String(remainingSeconds).padStart(2, '0')
  )
}

// Validate session records retrieved from storage.
function isFocusSession(value: unknown): value is FocusSession {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const session = value as Partial<FocusSession>

  return (
    typeof session.id === 'string' &&
    typeof session.task === 'string' &&
    typeof session.minutes === 'number' &&
    Number.isFinite(session.minutes) &&
    session.minutes > 0 &&
    typeof session.completedAt === 'string' &&
    Number.isFinite(Date.parse(session.completedAt))
  )
}

// Retrieve completed sessions from browser storage.
export function loadHistory(): FocusSession[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)

    if (!stored) return []

    const parsed: unknown = JSON.parse(stored)

    if (!Array.isArray(parsed)) return []

    return parsed
      .filter(isFocusSession)
      .slice(0, MAX_HISTORY)
  } catch {
    return []
  }
}

// Save completed sessions.
export function saveHistory(history: FocusSession[]): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(history.slice(0, MAX_HISTORY))
    )
  } catch {
    // The application remains usable if storage is unavailable.
  }
}

// Add a completed session to the beginning of the history.
export function addSession(
  history: FocusSession[],
  session: FocusSession
): FocusSession[] {
  return [session, ...history].slice(0, MAX_HISTORY)
}

// Calculate the total completed focus time.
export function totalFocusMinutes(
  history: FocusSession[]
): number {
  return history.reduce(
    (total, session) => total + session.minutes,
    0
  )
}