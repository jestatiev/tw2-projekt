// Pravila oblika koja odgovaraju pravilima poslužitelja.
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const PHONE = /^\+?[0-9 ]{8,16}$/
export const CANDIDATE_NUMBER = /^AK-\d{4}-\d{3}$/

export const isBlank = (value) => String(value ?? '').trim() === ''

export const isValidDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value))) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

// Broj navršenih godina između dva datuma (GGGG-MM-DD).
export const yearsBetween = (fromIso, toIso) => {
  const [fy, fm, fd] = fromIso.split('-').map(Number)
  const [ty, tm, td] = toIso.split('-').map(Number)
  return ty - fy - (tm < fm || (tm === fm && td < fd) ? 1 : 0)
}

// Iz popisa parova [polje, poruka] zadržava samo ona s pogreškom.
export const compact = (entries) => Object.fromEntries(entries.filter(([, message]) => Boolean(message)))
