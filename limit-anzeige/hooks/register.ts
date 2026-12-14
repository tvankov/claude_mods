import type { Register, SessionRateLimit } from 'claude-code'

const NAMES: Record<string, string> = { five_hour: '5 Std.', seven_day: 'Woche' }
const DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']

// "20:20" today, "Mo 11:00" on another day, in the computer's own time
const until = (iso: string): string => {
  const d = new Date(iso)
  const time = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
  return d.toDateString() === new Date().toDateString() ? time : `${DAYS[d.getDay()]} ${time}`
}

const line = (limits: readonly SessionRateLimit[]): string | undefined => {
  const parts = limits
    .filter((l) => NAMES[l.kind])
    .map((l) => `${NAMES[l.kind]}: ${Math.round(l.percentUsed)} %${l.resetsAt ? ` (bis ${until(l.resetsAt)})` : ''}`)
  return parts.length ? parts.join(' · ') : undefined
}

export const register: Register = (on) => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    const { rateLimits } = await $.session.usage()
    $.ui.status(line(rateLimits) ?? 'Limits: erscheinen nach der nächsten Antwort')
    return result
  })

  on('session.measure', ($, e, next) => {
    const text = line(e.rateLimits)
    if (text) $.ui.status(text)
    return next(e)
  })
}
