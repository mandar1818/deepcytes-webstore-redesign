import * as THREE from 'three'

/**
 * Dispose all geometries, materials, and textures under an Object3D subtree.
 */
export function disposeObject3D(root) {
  if (!root) return
  if (root.environment && typeof root.environment.dispose === 'function') {
    root.environment.dispose()
  }
  const disposedGeoms = new Set()
  const disposedMats = new Set()

  root.traverse((obj) => {
    if (obj.geometry && !disposedGeoms.has(obj.geometry)) {
      disposedGeoms.add(obj.geometry)
      obj.geometry.dispose()
    }
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      for (const m of mats) {
        if (!m || disposedMats.has(m)) continue
        disposedMats.add(m)
        if (m.map) m.map.dispose()
        m.dispose()
      }
    }
  })
}

/**
 * Generate an ultra-fast procedural equirectangular studio reflection texture for physical metallic materials.
 */
export function createStudioEnvironment() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 128
  const ctx = canvas.getContext('2d')

  // Deep obsidian studio studio dome base
  const base = ctx.createLinearGradient(0, 0, 0, 128)
  base.addColorStop(0, '#0c1320')
  base.addColorStop(0.55, '#04060b')
  base.addColorStop(1, '#020306')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 256, 128)

  // Overhead white softbox specular streak
  const topBox = ctx.createRadialGradient(130, 24, 4, 130, 24, 58)
  topBox.addColorStop(0, 'rgba(235, 248, 255, 0.95)')
  topBox.addColorStop(0.5, 'rgba(186, 230, 253, 0.25)')
  topBox.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = topBox
  ctx.fillRect(0, 0, 256, 128)

  // Left cool cyan rim strip
  const cyanRim = ctx.createRadialGradient(42, 62, 4, 42, 62, 48)
  cyanRim.addColorStop(0, 'rgba(34, 211, 238, 0.85)')
  cyanRim.addColorStop(0.55, 'rgba(6, 182, 212, 0.22)')
  cyanRim.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = cyanRim
  ctx.fillRect(0, 0, 256, 128)

  // Right subtle cobalt fill strip
  const blueRim = ctx.createRadialGradient(210, 74, 4, 210, 74, 50)
  blueRim.addColorStop(0, 'rgba(59, 130, 246, 0.65)')
  blueRim.addColorStop(0.6, 'rgba(59, 130, 246, 0.14)')
  blueRim.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = blueRim
  ctx.fillRect(0, 0, 256, 128)

  const tex = new THREE.CanvasTexture(canvas)
  tex.mapping = THREE.EquirectangularReflectionMapping
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Create a restrained atmospheric 3D particle dust field for subtle spatial parallax.
 */
export function createAmbientParticleField(count = 64, spread = 8, colorHex = 0x94a3b8) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread
    positions[i * 3 + 1] = (Math.random() - 0.5) * (spread * 0.75)
    positions[i * 3 + 2] = (Math.random() - 0.5) * (spread * 0.65) - 1.2
  }
  const geom = new THREE.BufferGeometry()
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3))

  // Soft radial sprite so particles never render as harsh squares
  const sprite = document.createElement('canvas')
  sprite.width = 32
  sprite.height = 32
  const sctx = sprite.getContext('2d')
  const grad = sctx.createRadialGradient(16, 16, 1, 16, 16, 15)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  sctx.fillStyle = grad
  sctx.fillRect(0, 0, 32, 32)
  const tex = new THREE.CanvasTexture(sprite)

  const mat = new THREE.PointsMaterial({
    size: 0.07,
    map: tex,
    color: colorHex,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  return new THREE.Points(geom, mat)
}

/**
 * Create an adaptive WebGLRenderer calibrated for desktop and mobile GPUs.
 */
export function createAdaptiveRenderer(container, onFallback) {
  let hasWebGL = false
  try {
    const probe = document.createElement('canvas')
    hasWebGL = !!(probe.getContext('webgl2') || probe.getContext('webgl'))
  } catch {
    hasWebGL = false
  }
  if (!hasWebGL) {
    onFallback?.()
    return null
  }

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
  } catch {
    onFallback?.()
    return null
  }

  const isCompact = (container.clientWidth || window.innerWidth) < 640
  const maxDpr = isCompact ? 1.25 : 1.75
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  return renderer
}

/**
 * Create a rounded-rectangle Shape centered around (0, 0).
 */
export function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape()
  const x = -width / 2
  const y = -height / 2
  shape.moveTo(x + radius, y)
  shape.lineTo(x + width - radius, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + radius)
  shape.lineTo(x + width, y + height - radius)
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  shape.lineTo(x + radius, y + height)
  shape.quadraticCurveTo(x, y + height, x, y + height - radius)
  shape.lineTo(x, y + radius)
  shape.quadraticCurveTo(x, y, x + radius, y)
  return shape
}

/**
 * Normalize planar UVs to [0..1] for ShapeGeometry display textures.
 */
export function normalizePlanarUVs(geometry, width, height) {
  const pos = geometry.attributes.position
  const uvs = new Float32Array(pos.count * 2)
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) + width / 2) / width
    uvs[i * 2 + 1] = (pos.getY(i) + height / 2) / height
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
}

/**
 * Paint a crisp Guardient v2.0.0 screen interface texture matching the selected verified step (0-4).
 */
export function createGuardientScreenTexture(screenIndex = 0, renderer = null) {
  const canvas = document.createElement('canvas')
  canvas.width = 720
  canvas.height = 1440
  const ctx = canvas.getContext('2d')

  // OLED void base
  const bg = ctx.createLinearGradient(0, 0, 0, 1440)
  bg.addColorStop(0, '#070c15')
  bg.addColorStop(0.5, '#05080f')
  bg.addColorStop(1, '#04060a')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 720, 1440)

  const glow = ctx.createRadialGradient(360, 160, 20, 360, 160, 440)
  glow.addColorStop(0, 'rgba(34, 211, 238, 0.14)')
  glow.addColorStop(1, 'rgba(34, 211, 238, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 720, 620)

  // Status bar + punch-hole camera
  ctx.fillStyle = '#94a3b8'
  ctx.font = '600 24px Inter, system-ui, sans-serif'
  ctx.fillText('11:01', 54, 70)
  ctx.fillStyle = '#22d3ee'
  ctx.font = '700 20px monospace'
  ctx.textAlign = 'right'
  ctx.fillText('ON-DEVICE', 666, 70)
  ctx.textAlign = 'left'

  ctx.beginPath()
  ctx.arc(360, 62, 15, 0, Math.PI * 2)
  ctx.fillStyle = '#000000'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'
  ctx.lineWidth = 2
  ctx.stroke()

  // App Header
  ctx.fillStyle = '#ffffff'
  ctx.font = '700 38px Inter, system-ui, sans-serif'
  ctx.fillText('Guardient', 54, 168)
  ctx.fillStyle = '#64748b'
  ctx.font = '600 20px monospace'
  const stepTitles = [
    '01 // RISK OVERVIEW',
    '02 // APP RISK ANALYSIS',
    '03 // PERMISSION CATEGORIES',
    '04 // APP ACTIVITY MONITOR',
    '05 // PERMISSION AUDIT',
  ]
  ctx.fillText(stepTitles[screenIndex % stepTitles.length], 54, 204)

  const drawCard = (x, y, w, h, radius = 26, border = 'rgba(255,255,255,0.09)') => {
    ctx.fillStyle = 'rgba(13, 19, 31, 0.94)'
    ctx.strokeStyle = border
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, radius)
    ctx.fill()
    ctx.stroke()
  }

  const normalized = ((screenIndex % 5) + 5) % 5

  if (normalized === 0) {
    // 01: Risk Overview
    drawCard(48, 256, 624, 420, 30, 'rgba(34,211,238,0.22)')
    ctx.fillStyle = '#64748b'
    ctx.font = '700 20px monospace'
    ctx.fillText('DEVICE POSTURE · LOCAL', 82, 310)

    const gx = 205
    const gy = 485
    const gr = 100
    ctx.lineWidth = 24
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.arc(gx, gy, gr, -Math.PI * 0.5, Math.PI * 1.05)
    ctx.strokeStyle = '#10b981'
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(gx, gy, gr, Math.PI * 1.15, Math.PI * 1.38)
    ctx.strokeStyle = '#f59e0b'
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(gx, gy, gr, Math.PI * 1.44, Math.PI * 1.5)
    ctx.strokeStyle = '#f43f5e'
    ctx.stroke()

    ctx.textAlign = 'center'
    ctx.fillStyle = '#ffffff'
    ctx.font = '700 54px Inter, system-ui, sans-serif'
    ctx.fillText('22', gx, gy + 12)
    ctx.fillStyle = '#64748b'
    ctx.font = '600 18px monospace'
    ctx.fillText('APPS', gx, gy + 44)
    ctx.textAlign = 'left'

    const rows = [
      { label: 'Safe', val: '18', color: '#34d399', y: 432 },
      { label: 'Moderate', val: '3', color: '#fbbf24', y: 496 },
      { label: 'Risky', val: '1', color: '#fb7185', y: 560 },
    ]
    for (const r of rows) {
      ctx.beginPath()
      ctx.arc(385, r.y - 8, 8, 0, Math.PI * 2)
      ctx.fillStyle = r.color
      ctx.fill()
      ctx.fillStyle = '#94a3b8'
      ctx.font = '500 25px Inter, system-ui, sans-serif'
      ctx.fillText(r.label, 412, r.y)
      ctx.fillStyle = '#ffffff'
      ctx.font = '700 26px monospace'
      ctx.textAlign = 'right'
      ctx.fillText(r.val, 628, r.y)
      ctx.textAlign = 'left'
    }

    const items = [
      { t: 'Permission Audit', s: 'Camera · Microphone · Location', b: 'ACTIVE', y: 720 },
      { t: 'App Activity Monitor', s: 'Daily screen time & data traffic', b: 'LIVE', y: 895 },
      { t: 'Local Processing', s: '0 bytes uploaded to cloud servers', b: 'VERIFIED', y: 1070 },
    ]
    for (const it of items) {
      drawCard(48, it.y, 624, 145)
      ctx.fillStyle = '#ffffff'
      ctx.font = '600 27px Inter, system-ui, sans-serif'
      ctx.fillText(it.t, 82, it.y + 62)
      ctx.fillStyle = '#94a3b8'
      ctx.font = '400 22px Inter, system-ui, sans-serif'
      ctx.fillText(it.s, 82, it.y + 102)
      ctx.fillStyle = '#22d3ee'
      ctx.font = '700 20px monospace'
      ctx.textAlign = 'right'
      ctx.fillText(it.b, 636, it.y + 78)
      ctx.textAlign = 'left'
    }
  } else if (normalized === 1) {
    // 02: App Risk Analysis
    drawCard(48, 256, 624, 240, 28, 'rgba(245,158,11,0.35)')
    ctx.fillStyle = '#ffffff'
    ctx.font = '700 34px Inter, system-ui, sans-serif'
    ctx.fillText('Phone', 84, 330)
    ctx.fillStyle = '#64748b'
    ctx.font = '500 21px monospace'
    ctx.fillText('com.google.android.dialer', 84, 372)
    ctx.fillStyle = '#fbbf24'
    ctx.font = '700 44px monospace'
    ctx.textAlign = 'right'
    ctx.fillText('62 / 100', 636, 355)
    ctx.textAlign = 'left'
    ctx.fillStyle = '#94a3b8'
    ctx.font = '500 22px Inter, system-ui, sans-serif'
    ctx.fillText('Moderate Risk · Permission Combination Audit', 84, 444)

    const factors = [
      { t: 'System Integrity', d: 'Preinstalled app audit & native verification', y: 540 },
      { t: 'Permission Combination', d: 'Camera + Microphone + Network flagged', y: 740 },
      { t: 'Installation Source', d: 'Verified store origin vs sideloaded check', y: 940 },
    ]
    for (const f of factors) {
      drawCard(48, f.y, 624, 168)
      ctx.fillStyle = '#22d3ee'
      ctx.font = '700 20px monospace'
      ctx.fillText('FACTOR CHECK', 84, f.y + 48)
      ctx.fillStyle = '#ffffff'
      ctx.font = '600 27px Inter, system-ui, sans-serif'
      ctx.fillText(f.t, 84, f.y + 92)
      ctx.fillStyle = '#94a3b8'
      ctx.font = '400 21px Inter, system-ui, sans-serif'
      ctx.fillText(f.d, 84, f.y + 132)
    }
  } else if (normalized === 2) {
    // 03: Permission Categories
    const cats = [
      { t: 'Body Sensors', d: 'Tap to inspect granted apps', b: 'SENSOR', y: 256 },
      { t: 'Camera & Microphone', d: 'Hardware sensor access audit', b: 'SENSITIVE', y: 472 },
      { t: 'Call Log (Read / Write)', d: 'Communication history permissions', b: 'SENSITIVE', y: 688 },
      { t: 'Location & Contacts', d: 'Personal identity & GPS access', b: 'PRIVACY', y: 904 },
    ]
    for (const c of cats) {
      drawCard(48, c.y, 624, 184, 26, c.b === 'SENSITIVE' ? 'rgba(34,211,238,0.28)' : 'rgba(255,255,255,0.09)')
      ctx.fillStyle = '#ffffff'
      ctx.font = '600 28px Inter, system-ui, sans-serif'
      ctx.fillText(c.t, 84, c.y + 74)
      ctx.fillStyle = '#94a3b8'
      ctx.font = '400 22px Inter, system-ui, sans-serif'
      ctx.fillText(c.d, 84, c.y + 120)
      ctx.fillStyle = '#22d3ee'
      ctx.font = '700 20px monospace'
      ctx.textAlign = 'right'
      ctx.fillText(c.b, 636, c.y + 88)
      ctx.textAlign = 'left'
    }
  } else if (normalized === 3) {
    // 04: App Activity Monitor
    drawCard(48, 256, 624, 230, 28, 'rgba(34,211,238,0.22)')
    ctx.fillStyle = '#64748b'
    ctx.font = '700 20px monospace'
    ctx.fillText('DAILY ON-DEVICE TIMELINE', 84, 312)
    ctx.fillStyle = '#ffffff'
    ctx.font = '700 60px Inter, system-ui, sans-serif'
    ctx.fillText('0h 03m', 84, 396)
    ctx.fillStyle = '#22d3ee'
    ctx.font = '600 24px monospace'
    ctx.fillText('Total Footprint: 173.7 MB', 84, 446)

    const procs = [
      { n: 'Guardient', s: '18 MB', d: '00:02:57', y: 530 },
      { n: 'Settings', s: '3 MB', d: '00:00:21', y: 705 },
      { n: 'Pixel Launcher', s: '11 MB', d: '00:00:16', y: 880 },
      { n: 'Permission controller', s: '804 KB', d: '00:00:03', y: 1055 },
    ]
    for (const p of procs) {
      drawCard(48, p.y, 624, 146)
      ctx.fillStyle = '#ffffff'
      ctx.font = '600 26px Inter, system-ui, sans-serif'
      ctx.fillText(p.n, 84, p.y + 60)
      ctx.fillStyle = '#94a3b8'
      ctx.font = '400 22px monospace'
      ctx.fillText(`Package ${p.s}`, 84, p.y + 102)
      ctx.fillStyle = '#22d3ee'
      ctx.font = '700 24px monospace'
      ctx.textAlign = 'right'
      ctx.fillText(p.d, 636, p.y + 82)
      ctx.textAlign = 'left'
    }
  } else {
    // 05: Granular Permission Audit
    drawCard(48, 256, 624, 170, 26, 'rgba(34,211,238,0.26)')
    ctx.fillStyle = '#ffffff'
    ctx.font = '700 28px Inter, system-ui, sans-serif'
    ctx.fillText('Package Footprint · 72 MB', 84, 326)
    ctx.fillStyle = '#94a3b8'
    ctx.font = '400 22px Inter, system-ui, sans-serif'
    ctx.fillText('Direct per-permission revocation & data monitor', 84, 376)

    const perms = [
      'Access Wi-Fi State',
      'Call Log (Read)',
      'Camera',
      'Contacts (Read)',
      'Microphone',
      'SMS (Receive)',
      'Access Network State',
    ]
    perms.forEach((perm, idx) => {
      const y = 468 + idx * 108
      drawCard(48, y, 624, 88, 20)
      ctx.fillStyle = '#ffffff'
      ctx.font = '500 24px Inter, system-ui, sans-serif'
      ctx.fillText(perm, 84, y + 52)
      ctx.fillStyle = '#22d3ee'
      ctx.font = '700 18px monospace'
      ctx.textAlign = 'right'
      ctx.fillText('AUDITED', 636, y + 52)
      ctx.textAlign = 'left'
    })
  }

  // Bottom bar
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(48, 1295)
  ctx.lineTo(672, 1295)
  ctx.stroke()

  const tabs = ['Dashboard', 'Permissions', 'Activity']
  tabs.forEach((t, i) => {
    const activeTab =
      (normalized === 0 && i === 0) ||
      ((normalized === 1 || normalized === 2 || normalized === 4) && i === 1) ||
      (normalized === 3 && i === 2)
    ctx.fillStyle = activeTab ? '#22d3ee' : '#64748b'
    ctx.font = '600 22px Inter, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(t, 160 + i * 200, 1362)
  })
  ctx.textAlign = 'left'

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  if (renderer) {
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
  }
  return texture
}

/**
 * Build a distinctive procedural 3D architectural representation tailored to each Sanctum Core module.
 */
export function buildLayerArtifact(moduleId, materials, detailLevel = 'high') {
  const group = new THREE.Group()
  const seg = detailLevel === 'low' ? 16 : 28
  const { obsidian, wire, accent, frame } = materials

  switch (moduleId) {
    case 'guardient': {
      // Shielded Telemetry Prism + Triple Sensor Rings
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), obsidian)
      const coreWire = new THREE.Mesh(new THREE.OctahedronGeometry(0.47, 0), wire)
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.018, 8, seg), accent)
      ringA.rotation.x = Math.PI / 2.2
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.014, 8, seg), frame)
      ringB.rotation.set(Math.PI / 3, Math.PI / 5, 0)
      group.add(core, coreWire, ringA, ringB)
      break
    }

    case 'altsafe': {
      // Interlocking AES-256 Encryption Vault Chambers
      const vault = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.58, 0.58), obsidian)
      const cage = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.68, 0.68, 0.68)),
        wire,
      )
      const lockBandX = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, 0.14), frame)
      const lockBandY = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.76, 0.14), accent)
      group.add(vault, cage, lockBandX, lockBandY)
      break
    }

    case 'secure-line': {
      // Point-to-Point Encrypted Helical Conduit
      const termGeom = new THREE.CylinderGeometry(0.2, 0.24, 0.14, 6)
      const termA = new THREE.Mesh(termGeom, frame)
      termA.position.y = -0.34
      const termB = new THREE.Mesh(termGeom, frame)
      termB.position.y = 0.34

      const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.68, 10), accent)
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.018, 8, seg), accent)
      ring1.rotation.x = Math.PI / 2
      ring1.position.y = -0.14
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.018, 8, seg), wire)
      ring2.rotation.x = Math.PI / 2
      ring2.position.y = 0.14
      group.add(termA, termB, bridge, ring1, ring2)
      break
    }

    case 'lockguard': {
      // Precision Intruder Perimeter Iris & Sentry Core
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 10, seg), frame)
      const blades = new THREE.Group()
      const bladeGeom = new THREE.BoxGeometry(0.3, 0.14, 0.05)
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2
        const b = new THREE.Mesh(bladeGeom, obsidian)
        b.position.set(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0)
        b.rotation.z = a + 0.52
        blades.add(b)
      }
      const eye = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), accent)
      group.add(rim, blades, eye)
      group.rotation.x = -0.45
      break
    }

    case 'nosurveil': {
      // Phased-Array BLE Sweep Radar Dish
      const dish = new THREE.Mesh(
        new THREE.ConeGeometry(0.54, 0.26, detailLevel === 'low' ? 12 : 24, 1, true),
        obsidian,
      )
      dish.rotation.x = Math.PI * 0.75
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.016, 8, seg), accent)
      ring1.rotation.x = -Math.PI * 0.25
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.014, 8, seg), wire)
      ring2.rotation.x = -Math.PI * 0.25
      ring2.position.set(0, 0.14, 0.12)
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), accent)
      mast.rotation.x = Math.PI * 0.25
      mast.position.set(0, 0.12, 0.12)
      group.add(dish, ring1, ring2, mast)
      break
    }

    case 'cib': {
      // Forensics Investigation Matrix Polyhedron
      const icosa = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), obsidian)
      const grid = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.56, 0)),
        wire,
      )
      const inner = new THREE.Mesh(new THREE.TetrahedronGeometry(0.24), accent)
      group.add(icosa, grid, inner)
      break
    }

    case 'deepcloak': {
      // Multi-Die Hardware Diagnostic Stack
      const plateGeom = new THREE.BoxGeometry(0.68, 0.06, 0.56)
      for (let i = -1; i <= 1; i++) {
        const plate = new THREE.Mesh(plateGeom, i === 0 ? accent : obsidian)
        plate.position.y = i * 0.18
        plate.scale.setScalar(i === 0 ? 0.92 : 1)
        group.add(plate)
      }
      const frameWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.72, 0.52, 0.6)),
        wire,
      )
      group.add(frameWire)
      break
    }

    case 'blackoutmode':
    default: {
      // Sensor & Microphone Eclipse Shutter Blades
      const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.12, 8), obsidian)
      housing.rotation.x = Math.PI / 2
      const barGeom = new THREE.BoxGeometry(0.84, 0.09, 0.16)
      const louver1 = new THREE.Mesh(barGeom, frame)
      louver1.rotation.z = 0.45
      louver1.position.y = 0.14
      const louver2 = new THREE.Mesh(barGeom, accent)
      louver2.rotation.z = 0.45
      const louver3 = new THREE.Mesh(barGeom, frame)
      louver3.rotation.z = 0.45
      louver3.position.y = -0.14
      group.add(housing, louver1, louver2, louver3)
      break
    }
  }

  return group
}

/**
 * Create a conic radial sweep texture for the Hero 3D cybersecurity radar plane.
 */
export function createRadarSweepTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const cx = size / 2
  const cy = size / 2
  const radius = size / 2 - 4

  // Conic sweep fading over ~80 degrees
  if (typeof ctx.createConicGradient === 'function') {
    const conic = ctx.createConicGradient(0, cx, cy)
    conic.addColorStop(0, 'rgba(34, 211, 238, 0.36)')
    conic.addColorStop(0.14, 'rgba(34, 211, 238, 0.1)')
    conic.addColorStop(0.24, 'rgba(34, 211, 238, 0)')
    conic.addColorStop(1, 'rgba(34, 211, 238, 0)')
    ctx.fillStyle = conic
    ctx.beginPath()
    ctx.arc(cx, cy, radius, 0, Math.PI * 2)
    ctx.fill()
  } else {
    const radial = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius)
    radial.addColorStop(0, 'rgba(34, 211, 238, 0.22)')
    radial.addColorStop(1, 'rgba(34, 211, 238, 0)')
    ctx.fillStyle = radial
    ctx.fillRect(0, 0, size, size)
  }

  // Mask soft outer fade
  ctx.globalCompositeOperation = 'destination-in'
  const mask = ctx.createRadialGradient(cx, cy, radius * 0.25, cx, cy, radius)
  mask.addColorStop(0, 'rgba(255,255,255,1)')
  mask.addColorStop(0.85, 'rgba(255,255,255,0.75)')
  mask.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = mask
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.fill()

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Build one of six distinct 3D threat satellite models representing Sanctum hero threat vectors.
 */
export function buildThreatSatelliteMesh(vectorId, materials, detailLevel = 'high') {
  const group = new THREE.Group()
  const seg = detailLevel === 'low' ? 14 : 24
  const { obsidian, accent, wire, frame } = materials

  switch (vectorId) {
    case 'tracking': {
      // Directional BLE locator disc + dual concentric beacon wave rings
      const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.08, seg), obsidian)
      puck.rotation.x = Math.PI / 2
      const wave1 = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.015, 8, seg), accent)
      const wave2 = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.01, 8, seg), wire)
      const pin = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), accent)
      pin.position.z = 0.07
      group.add(puck, wave1, wave2, pin)
      break
    }

    case 'scam-calls': {
      // Spoofed audio transmitter capsule + asymmetric harmonic rings
      const micCore = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.34, 12), obsidian)
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.016, 8, seg), accent)
      ringA.rotation.x = Math.PI / 2.2
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.012, 8, seg), wire)
      ringB.rotation.set(Math.PI / 3, 0.5, 0)
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), accent)
      tip.position.y = 0.2
      group.add(micCore, ringA, ringB, tip)
      break
    }

    case 'malicious-links': {
      // Interlocking redirect chain links + sharp payload shard
      const link1 = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.036, 8, seg), frame)
      link1.position.x = -0.1
      link1.rotation.y = 0.5
      const link2 = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.036, 8, seg), obsidian)
      link2.position.x = 0.1
      link2.rotation.x = 1.15
      const shard = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 6), accent)
      shard.rotation.z = -Math.PI / 4
      shard.position.set(0.18, 0.16, 0.08)
      group.add(link1, link2, shard)
      break
    }

    case 'surveillance': {
      // Optical sensor camera iris aperture with angled shutter blades
      const housing = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.04, 10, seg), frame)
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), accent)
      const bladeGeom = new THREE.BoxGeometry(0.16, 0.06, 0.035)
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2
        const blade = new THREE.Mesh(bladeGeom, obsidian)
        blade.position.set(Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0.02)
        blade.rotation.z = a + 0.65
        group.add(blade)
      }
      group.add(housing, pupil)
      break
    }

    case 'data-leaks': {
      // Compromised vault cube with detached drifting data shards
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), obsidian)
      const cage = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.34, 0.34, 0.34)),
        wire,
      )
      const shardGeom = new THREE.BoxGeometry(0.09, 0.09, 0.09)
      const offsets = [
        [0.24, 0.18, 0.14],
        [-0.22, -0.2, 0.12],
        [0.16, -0.24, -0.15],
      ]
      for (const [ox, oy, oz] of offsets) {
        const s = new THREE.Mesh(shardGeom, accent)
        s.position.set(ox, oy, oz)
        group.add(s)
      }
      group.add(cube, cage)
      break
    }

    case 'identity':
    default: {
      // Exposed identity prism lattice + offset dual wireframe shell
      const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), obsidian)
      const lattice = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.33, 0)),
        wire,
      )
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), accent)
      core.position.set(0.08, 0.05, 0.06)
      group.add(prism, lattice, core)
      break
    }
  }

  return group
}
