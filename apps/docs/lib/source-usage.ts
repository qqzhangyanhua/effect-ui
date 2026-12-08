function exportedName(source: string) {
  return source.match(/export\s+function\s+([A-Za-z0-9_]+)/)?.[1] ?? ""
}

/** hook 和 lib 没有 demo。文档页用源码里的导出名写一段可复制的用法。 */
export function dependencyUsage(exportName: string, target: string, source: string) {
  const specifier = `@/${target.replace(/\.tsx?$/, "")}`
  const name = exportName.length > 0 ? exportName : exportedName(source)
  if (name.length === 0) return `import "${specifier}"\n`
  const empty = new RegExp(`export function ${name}\\s*(?:<[^>()]*>)?\\s*\\(\\s*\\)`).test(source)
  const call = empty ? `\n\nconst value = ${name}()\n` : "\n"
  return `import { ${name} } from "${specifier}"${call}`
}
