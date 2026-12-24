let idSeq = 0

export function createId(prefix: string): string {
  const unique =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8)
      : (++idSeq).toString(36)
  return `${prefix}_${Date.now().toString(36)}-${unique}`
}

export function nowIso(now = Date.now()): string {
  return new Date(now).toISOString()
}
