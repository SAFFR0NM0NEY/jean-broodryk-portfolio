// ISO calendar dates compare lexically; expiry is inclusive in South Africa.
export function todayInSouthAfrica(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
}

export function recordedValidity(expires: string | null, today = todayInSouthAfrica()): string {
  if (expires === null) return 'No recorded expiry'
  return expires < today ? 'Expired by recorded date' : 'Within recorded validity'
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))
}
