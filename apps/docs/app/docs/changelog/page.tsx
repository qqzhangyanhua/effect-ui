import type { Metadata } from "next"
import Link from "next/link"

import { visibleComponents } from "@effect-ui/registry/catalog"

import { componentAddedDates } from "@/lib/component-added-dates"
import { formatAddedDate, groupComponentsByAddedDate } from "@/lib/component-added"

export const metadata: Metadata = {
  title: "新增记录",
  description: "按组件源码第一次进入仓库的日期排列。",
}

function ChangelogPage() {
  const days = groupComponentsByAddedDate(visibleComponents, componentAddedDates)

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-4xl tracking-tight">新增记录</h1>
        <p className="text-muted-foreground">
          按组件源码第一次进入仓库的日期排列，新的在前。共 {visibleComponents.length} 个。
        </p>
      </header>
      {days.map((day) => (
        <section key={day.date} className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            {formatAddedDate(day.date)}
            <span className="ml-2">{day.items.length} 个</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {day.items.map((item) => (
              <Link
                key={item.name}
                href={`/docs/${item.name}`}
                className="rounded-full border px-3 py-1 text-sm hover:bg-accent"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}

export default ChangelogPage
