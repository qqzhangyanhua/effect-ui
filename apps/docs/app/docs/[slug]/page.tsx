import Link from "next/link"
import { notFound } from "next/navigation"

import { getDemo } from "@effect-ui/registry/examples/index"
import {
  getCatalogGroups,
  getComponent,
  layerBadges,
  resolveLayer,
  sourceLibraryUrls,
  visibleComponents,
} from "@effect-ui/registry/catalog"

import { ComponentPreview } from "@/components/component-preview"
import { ComponentTabs } from "@/components/component-tabs"
import { PropsTable } from "@/components/props-table"
import { highlightCode, languageForFile } from "@/lib/highlight"
import { dependencyUsage } from "@/lib/source-usage"
import { getRegistryBaseUrl, readRegistrySource } from "@/lib/source"
import { readUsageExample } from "@/lib/usage"

interface DocsPageProps {
  params: Promise<{ slug: string }>
}

function componentExportName(source: string, slug = "") {
  const match = source.match(/export\s*\{([^}]+)\}/)
  const body = match?.[1]
  if (body) {
    for (const part of body.split(",")) {
      const name = part.trim()
      if (name.length === 0 || name.startsWith("type ")) continue
      return name.split(/\s+as\s+/)[0]?.trim() ?? ""
    }
  }
  const expected = slug
    .split("-")
    .filter((part) => part.length > 0)
    .map((part) => part.slice(0, 1).toUpperCase() + part.slice(1))
    .join("")
  if (expected.length > 0 && new RegExp(`export\\s+function\\s+${expected}\\b`).test(source)) return expected
  return ""
}

function fileName(target: string) {
  return target.split("/").pop() ?? target
}

function sourceTabLabel(target: string, targets: readonly string[]) {
  const name = fileName(target)
  const shared = targets.filter((item) => fileName(item) === name).length > 1
  return shared ? target : name
}

export function generateStaticParams() {
  return visibleComponents.map((item) => ({ slug: item.name }))
}

export async function generateMetadata({ params }: DocsPageProps) {
  const { slug } = await params
  const item = getComponent(slug)
  if (!item) return {}
  return {
    title: item.title,
    description: item.description,
    openGraph: {
      title: item.title,
      description: item.description,
      url: `/docs/${item.name}`,
    },
  }
}

async function ComponentDocsPage({ params }: DocsPageProps) {
  const { slug } = await params
  const item = getComponent(slug)
  if (!item || item.name === "utils") notFound()

  const Demo = getDemo(item.name)
  const sourceOnly = resolveLayer(item) === "hook" || resolveLayer(item) === "lib"
  if (!Demo && !sourceOnly) notFound()

  const files =
    item.files && item.files.length > 0
      ? item.files
      : [{ file: item.file, type: item.type, target: item.target }]
  const sources = files.map((file) => ({
    ...file,
    code: readRegistrySource(file.file),
  }))
  const primary = sources.find((file) => file.file === item.file) ?? sources[0]
  const usage = Demo
    ? readUsageExample(item.name)
    : dependencyUsage(
        primary ? componentExportName(primary.code, item.name) : "",
        primary?.target ?? item.target,
        primary?.code ?? "",
      )
  const install = `npx shadcn@latest add ${getRegistryBaseUrl()}/r/${item.name}.json`
  const sourceUrl = sourceLibraryUrls[item.source]
  const ordered = getCatalogGroups()
    .filter((group) => group.key !== "topics")
    .flatMap((group) => group.items)
  const index = ordered.findIndex((entry) => entry.name === item.name)
  const previous = index > 0 ? ordered[index - 1] : undefined
  const next = index >= 0 ? ordered[index + 1] : undefined
  const template = resolveLayer(item) === "template"
  const [sourceHtml, installHtml, usageHtml] = await Promise.all([
    Promise.all(sources.map((file) => highlightCode(file.code, languageForFile(file.file)))),
    highlightCode(install, "bash"),
    highlightCode(usage, "tsx"),
  ])

  const targets = sources.map((file) => file.target)
  const controls = item.props.flatMap((prop) =>
    prop.control ? [{ name: prop.name, defaultValue: prop.defaultValue, control: prop.control }] : [],
  )

  return (
    <article className="mx-auto max-w-5xl space-y-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
            >
              {item.source}
            </a>
          ) : (
            <span className="inline-flex w-fit items-center rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
              {item.source}
            </span>
          )}
          {layerBadges(item).map((label) => (
            <span
              key={label}
              className="inline-flex w-fit items-center rounded-md border px-2 py-0.5 text-xs font-medium"
            >
              {label}
            </span>
          ))}
        </div>
        <h1 className="font-display text-4xl tracking-tight">{item.title}</h1>
        <p className="text-muted-foreground">{item.description}</p>
      </header>

      <ComponentTabs
        fullScreenHref={Demo ? `/preview/${item.name}` : undefined}
        preview={
          !Demo ? undefined : template ? (
            <iframe
              title={`${item.title} 预览`}
              src={`/preview/${item.name}`}
              loading="lazy"
              className="h-[70vh] w-full rounded-xl border bg-background"
            />
          ) : (
            <ComponentPreview
              Demo={Demo}
              componentName={primary ? componentExportName(primary.code, item.name) : ""}
              controls={controls}
              presets={item.presets}
            />
          )
        }
        usage={{ code: usage, html: usageHtml, filename: "example.tsx" }}
        install={{ code: install, html: installHtml }}
        sources={sources.map((file, fileIndex) => ({
          id: file.file,
          label: sourceTabLabel(file.target, targets),
          code: file.code,
          html: sourceHtml[fileIndex] ?? "",
          filename: file.target,
        }))}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-medium">Props</h2>
        <PropsTable props={item.props} empty={sourceOnly ? "没有参数。" : undefined} />
      </section>

      {previous || next ? (
        <nav aria-label="组件导航" className="flex items-start justify-between gap-4 border-t pt-8">
          {previous ? (
            <Link href={`/docs/${previous.name}`} className="group min-w-0 space-y-1">
              <span className="block text-sm text-muted-foreground">上一个</span>
              <span className="block truncate font-medium group-hover:underline">{previous.title}</span>
            </Link>
          ) : null}
          {next ? (
            <Link href={`/docs/${next.name}`} className="group ml-auto min-w-0 space-y-1 text-right">
              <span className="block text-sm text-muted-foreground">下一个</span>
              <span className="block truncate font-medium group-hover:underline">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </article>
  )
}

export default ComponentDocsPage
