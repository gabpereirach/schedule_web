/** Dates au format AAAA-MM-JJ, toujours lues en heure locale. */
export const parse = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const toIso = (d: Date) =>
  [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
export const addDays = (iso: string, n: number) => {
  const d = parse(iso)
  d.setDate(d.getDate() + n)
  return toIso(d)
}
export const addMonths = (iso: string, n: number) => {
  const d = parse(iso)
  return toIso(new Date(d.getFullYear(), d.getMonth() + n, 1))
}
/** Nombre de jours de a à b (arrondi : un changement d'heure ne décale rien). */
export const diffDays = (a: string, b: string) => Math.round((+parse(b) - +parse(a)) / 864e5)
export const monday = (iso: string) => addDays(iso, -((parse(iso).getDay() + 6) % 7))
export const time = (hour: number) =>
  `${Math.floor(hour)}:${String(Math.round((hour % 1) * 60)).padStart(2, '0')}`
