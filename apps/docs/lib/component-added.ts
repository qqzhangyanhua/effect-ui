export interface AddedComponent {
  name: string
  title: string
  date: string
}

export interface AddedDay {
  date: string
  items: readonly AddedComponent[]
}

export function formatAddedDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-")
  if (!year || !month || !day) return isoDate
  return `${year}年${Number(month)}月${Number(day)}日`
}

/** 按新增日期分组，新的日期在前。同一天保持传入顺序。没有日期的条目不出现。 */
export function groupComponentsByAddedDate(
  items: readonly { name: string; title: string }[],
  dates: Readonly<Record<string, string>>,
): AddedDay[] {
  const byDate = new Map<string, AddedComponent[]>()
  for (const item of items) {
    const date = dates[item.name]
    if (!date) continue
    const day = byDate.get(date)
    const entry = { name: item.name, title: item.title, date }
    if (day) day.push(entry)
    else byDate.set(date, [entry])
  }
  return [...byDate.keys()]
    .sort((a, b) => (a < b ? 1 : a > b ? -1 : 0))
    .map((date) => ({ date, items: byDate.get(date) ?? [] }))
}
