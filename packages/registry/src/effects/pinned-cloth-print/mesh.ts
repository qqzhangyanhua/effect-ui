export const stage = { width: 360, height: 330 }
export const cloth = { x: 71, y: 25, width: 218, height: 260 }
const cols = 12
const rows = 15

interface Point {
  x: number
  y: number
  z: number
  lastX: number
  lastY: number
  lastZ: number
  u: number
  v: number
}

export interface Grip {
  index: number
  x: number
  y: number
  z: number
}

export function createMesh() {
  const points: Point[] = []
  const links: { a: number; b: number; length: number; stiffness: number }[] = []
  const faces: [number, number, number][] = []
  function link(a: number, b: number, stiffness: number) {
    const p = points[a]!
    const q = points[b]!
    links.push({ a, b, stiffness, length: Math.hypot(p.u - q.u, p.v - q.v) })
  }
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= cols; x++) {
      const u = cloth.width * x / cols
      const v = cloth.height * y / rows
      const px = cloth.x + u
      const py = cloth.y + v
      const i = points.length
      points.push({ x: px, y: py, z: 0, lastX: px, lastY: py, lastZ: 0, u, v })
      if (x) link(i, i - 1, .92)
      if (y) link(i, i - cols - 1, .92)
      if (x && y) {
        link(i, i - cols - 2, .55)
        link(i - 1, i - cols - 1, .55)
        faces.push([i - cols - 2, i - cols - 1, i], [i - cols - 2, i, i - 1])
      }
    }
  }
  return { points, links, faces, corners: [rows * (cols + 1), points.length - 1] as const }
}

type Mesh = ReturnType<typeof createMesh>

export function project(p: { x: number; y: number; z: number }) {
  return { x: p.x + p.z * .16, y: p.y - p.z * .32 }
}

export function advanceMesh(mesh: Mesh, grip: Grip | null) {
  const { points, links } = mesh
  const pinned = (i: number) => i === 0 || i === cols || i === grip?.index
  for (const [i, p] of points.entries()) {
    if (pinned(i)) continue
    const vx = (p.x - p.lastX) * .88
    const vy = (p.y - p.lastY) * .88
    const vz = (p.z - p.lastZ) * .88
    p.lastX = p.x
    p.lastY = p.y
    p.lastZ = p.z
    // Weak rest tension represents the flat hanging sheet's equilibrium.
    p.x += vx + (cloth.x + p.u - p.x) * .012
    p.y += vy + (cloth.y + p.v - p.y) * .018
    p.z += vz - p.z * .014
  }
  if (grip) {
    const p = points[grip.index]!
    p.x = grip.x - grip.z * .16
    p.y = grip.y + grip.z * .32
    p.z = grip.z
    p.lastX = p.x
    p.lastY = p.y
    p.lastZ = p.z
  }
  for (let pass = 0; pass < 4; pass++) {
    for (const { a, b, length, stiffness } of links) {
      const p = points[a]!
      const q = points[b]!
      const dx = q.x - p.x
      const dy = q.y - p.y
      const dz = q.z - p.z
      const d = Math.hypot(dx, dy, dz) || 1
      const k = (d - length) / d * stiffness
      const pa = pinned(a) ? 0 : pinned(b) ? 1 : .5
      const pb = pinned(b) ? 0 : pinned(a) ? 1 : .5
      p.x += dx * k * pa
      p.y += dy * k * pa
      p.z += dz * k * pa
      q.x -= dx * k * pb
      q.y -= dy * k * pb
      q.z -= dz * k * pb
    }
  }
  return Math.max(...points.map((p) => Math.hypot(p.x - cloth.x - p.u, p.y - cloth.y - p.v, p.z)))
}

export function drawMesh(ctx: CanvasRenderingContext2D, mesh: Mesh, image: CanvasImageSource, dpr: number) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, stage.width, stage.height)
  const projected = mesh.points.map(project)
  const depths = mesh.points.map((p) => p.z)
  const depth = ([a, b, c]: [number, number, number]) => depths[a]! + depths[b]! + depths[c]!
  const ordered = [...mesh.faces].sort((a, b) => depth(a) - depth(b))
  for (const [i, j, k] of ordered) {
    const a = mesh.points[i]!, b = mesh.points[j]!, c = mesh.points[k]!
    const p = projected[i]!, q = projected[j]!, r = projected[k]!
    const du = b.u - a.u, dv = b.v - a.v, eu = c.u - a.u, ev = c.v - a.v
    const det = du * ev - eu * dv
    const xx = ((q.x - p.x) * ev - (r.x - p.x) * dv) / det
    const xy = ((q.y - p.y) * ev - (r.y - p.y) * dv) / det
    const yx = ((r.x - p.x) * du - (q.x - p.x) * eu) / det
    const yy = ((r.y - p.y) * du - (q.y - p.y) * eu) / det
    ctx.save()
    ctx.beginPath()
    const mx = (p.x + q.x + r.x) / 3, my = (p.y + q.y + r.y) / 3
    // Slightly overlap adjacent clips so antialiasing leaves no light seams.
    for (const vertex of [p, q, r]) ctx.lineTo(vertex.x + (vertex.x - mx) * .045, vertex.y + (vertex.y - my) * .045)
    ctx.closePath()
    ctx.clip()
    ctx.transform(xx, xy, yx, yy, p.x - xx * a.u - yx * a.v, p.y - xy * a.u - yy * a.v)
    ctx.drawImage(image, 0, 0, cloth.width, cloth.height)
    const shade = Math.min(.42, Math.abs((b.z - a.z) * ev - (c.z - a.z) * dv) / det * .28)
    if (shade > .01) {
      ctx.fillStyle = `rgba(22,28,32,${shade})`
      ctx.fillRect(0, 0, cloth.width, cloth.height)
    }
    ctx.restore()
  }
}
