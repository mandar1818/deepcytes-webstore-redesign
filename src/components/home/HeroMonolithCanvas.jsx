import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { HERO_CONTENT } from '../../data/sanctumData'
import {
  buildThreatSatelliteMesh,
  createAdaptiveRenderer,
  createAmbientParticleField,
  createGuardientScreenTexture,
  createRadarSweepTexture,
  createRoundedRectShape,
  createStudioEnvironment,
  disposeObject3D,
  normalizePlanarUVs,
} from '../../utils/sanctum3d'

const VECTOR_ACCENTS = {
  tracking: 0x22d3ee,
  'scam-calls': 0xf59e0b,
  'malicious-links': 0xf43f5e,
  surveillance: 0x38bdf8,
  'data-leaks': 0x60a5fa,
  identity: 0x67e8f9,
}

const ORBIT_COORDS = [
  [-2.18, 1.02, 0.42],
  [-2.48, -0.06, -0.45],
  [-2.04, -1.1, 0.36],
  [2.18, 1.02, -0.4],
  [2.48, -0.08, 0.48],
  [2.04, -1.1, -0.35],
]

/**
 * Cinematic real-time 3D cybersecurity command centre:
 * Detailed titanium Guardient phone, 6 unique threat satellites, 3D curved splines, rotating radar sweep,
 * protective containment shield, and smooth threat-focus camera choreography.
 */
export default function HeroMonolithCanvas({
  activeVectorIndex = 0,
  isThreatFocused = false,
  scrollProgressRef,
  labelRefs,
  onSelectVector,
  onOpenDemo,
  onFallback,
}) {
  const mountRef = useRef(null)
  const activeVectorRef = useRef(activeVectorIndex)
  const focusedRef = useRef(isThreatFocused)
  const onSelectVectorRef = useRef(onSelectVector)
  const onOpenDemoRef = useRef(onOpenDemo)

  useEffect(() => {
    activeVectorRef.current = activeVectorIndex
  }, [activeVectorIndex])

  useEffect(() => {
    focusedRef.current = isThreatFocused
  }, [isThreatFocused])

  useEffect(() => {
    onSelectVectorRef.current = onSelectVector
  }, [onSelectVector])

  useEffect(() => {
    onOpenDemoRef.current = onOpenDemo
  }, [onOpenDemo])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const renderer = createAdaptiveRenderer(container, onFallback)
    if (!renderer) return

    const isCompact = (container.clientWidth || window.innerWidth) < 560
    const detailLevel = isCompact ? 'low' : 'high'
    const width = container.clientWidth || 340
    const height = container.clientHeight || 400
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.setSize(width, height, false)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.environment = createStudioEnvironment()
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50)
    const defaultCamZ = isCompact ? 9.7 : 8.0
    const currentCamPos = new THREE.Vector3(0, 0.15, defaultCamZ)
    const currentLookAt = new THREE.Vector3(0, 0, 0)
    camera.position.copy(currentCamPos)
    camera.lookAt(currentLookAt)

    // Calibrated atmospheric starfield & three-point studio lighting
    const particles = createAmbientParticleField(isCompact ? 28 : 72, 9.5, 0x38bdf8)
    scene.add(particles)

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.72))

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3)
    keyLight.position.set(4, 6, 6)
    scene.add(keyLight)

    const cyanRim = new THREE.DirectionalLight(0x22d3ee, 2.8)
    cyanRim.position.set(-5, 2, -2)
    scene.add(cyanRim)

    const blueFill = new THREE.DirectionalLight(0x3b82f6, 1.5)
    blueFill.position.set(4, -4, -3)
    scene.add(blueFill)

    // Master Smartphone Rig
    const phoneRig = new THREE.Group()
    const basePhoneScale = isCompact ? 0.84 : 0.96
    phoneRig.scale.setScalar(basePhoneScale)
    scene.add(phoneRig)

    const bodyWidth = 1.7
    const bodyHeight = 3.28
    const bodyShape = createRoundedRectShape(bodyWidth, bodyHeight, 0.24)
    const chassisGeom = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.032,
      bevelSegments: isCompact ? 3 : 5,
    })
    chassisGeom.center()

    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: 0x111927,
      metalness: 0.93,
      roughness: 0.17,
      clearcoat: 0.78,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.55,
    })
    const chassisMesh = new THREE.Mesh(chassisGeom, chassisMat)
    chassisMesh.userData.isPhone = true
    phoneRig.add(chassisMesh)

    // Brushed metallic side buttons
    const buttonMat = new THREE.MeshPhysicalMaterial({
      color: 0x263449,
      metalness: 0.96,
      roughness: 0.15,
      envMapIntensity: 1.7,
    })
    const powerKey = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.34, 0.048), buttonMat)
    powerKey.position.set(bodyWidth / 2 + 0.033, 0.42, 0)
    const volUp = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.24, 0.048), buttonMat)
    volUp.position.set(-bodyWidth / 2 - 0.033, 0.56, 0)
    const volDown = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.24, 0.048), buttonMat)
    volDown.position.set(-bodyWidth / 2 - 0.033, 0.24, 0)
    phoneRig.add(powerKey, volUp, volDown)

    // Rear Camera Module Island & Triple Optics
    const cameraBump = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.8, 0.045),
      new THREE.MeshPhysicalMaterial({
        color: 0x070b12,
        metalness: 0.92,
        roughness: 0.14,
        envMapIntensity: 1.4,
      }),
    )
    cameraBump.position.set(-0.34, 1.02, -0.092)
    phoneRig.add(cameraBump)

    const opticPositions = [
      [-0.48, 1.2, -0.12],
      [-0.48, 0.86, -0.12],
      [-0.19, 1.03, -0.12],
    ]
    const lensRimMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.58 })
    const lensCoreMat = new THREE.MeshBasicMaterial({ color: 0x020617 })
    for (const [lx, ly, lz] of opticPositions) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.014, 10, 22), lensRimMat)
      rim.position.set(lx, ly, lz)
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.02, 16), lensCoreMat)
      lens.rotation.x = Math.PI / 2
      lens.position.set(lx, ly, lz + 0.004)
      phoneRig.add(rim, lens)
    }

    // Perimeter Titanium Bezel Line
    const bezelPts = createRoundedRectShape(1.62, 3.2, 0.21).getPoints(isCompact ? 32 : 48)
    phoneRig.add(
      new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(bezelPts.map((p) => new THREE.Vector3(p.x, p.y, 0.093))),
        new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.36 }),
      ),
    )

    // Native Guardient Risk Overview OLED Texture + Reflective Clearcoat Glass
    const screenW = 1.52
    const screenH = 3.0
    const screenGeom = new THREE.ShapeGeometry(
      createRoundedRectShape(screenW, screenH, 0.17),
      isCompact ? 16 : 24,
    )
    normalizePlanarUVs(screenGeom, screenW, screenH)
    const screenMesh = new THREE.Mesh(
      screenGeom,
      new THREE.MeshBasicMaterial({ map: createGuardientScreenTexture(0, renderer) }),
    )
    screenMesh.position.z = 0.092
    screenMesh.userData.isPhone = true
    phoneRig.add(screenMesh)

    const glassGlaze = new THREE.Mesh(
      screenGeom,
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.09,
        roughness: 0.05,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.9,
      }),
    )
    glassGlaze.position.z = 0.096
    phoneRig.add(glassGlaze)

    // Protective Containment Shield Aura + Pulse Ring around Device
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.04,
    })
    const shieldShell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.84, 1), shieldMat)
    scene.add(shieldShell)

    const shieldHaloMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.24,
    })
    const shieldHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.011, 8, isCompact ? 42 : 84),
      shieldHaloMat,
    )
    shieldHalo.rotation.x = Math.PI / 2.2
    scene.add(shieldHalo)

    // Real-Time 3D Cybersecurity Radar System (anchored around lower device base for screen clarity)
    const radarGroup = new THREE.Group()
    radarGroup.rotation.set(1.24, 0.06, 0)
    radarGroup.position.y = -0.82
    radarGroup.scale.setScalar(isCompact ? 0.74 : 1)
    scene.add(radarGroup)

    const radarRings = [1.85, 2.42, 2.96]
    const ringSeg = isCompact ? 48 : 96
    for (let i = 0; i < radarRings.length; i++) {
      const rMesh = new THREE.Mesh(
        new THREE.TorusGeometry(radarRings[i], i === 1 ? 0.01 : 0.007, 8, ringSeg),
        new THREE.MeshBasicMaterial({
          color: i === 2 ? 0x334155 : 0x22d3ee,
          transparent: true,
          opacity: i === 2 ? 0.34 : 0.2,
        }),
      )
      radarGroup.add(rMesh)
    }

    // Rotating volumetric radar sweep sector
    const radarSweep = new THREE.Mesh(
      new THREE.CircleGeometry(2.94, isCompact ? 36 : 64),
      new THREE.MeshBasicMaterial({
        map: createRadarSweepTexture(),
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    )
    radarSweep.position.z = 0.01
    radarGroup.add(radarSweep)

    // Shared Obsidian / Frame Materials for Threat Satellites
    const sharedObsidian = new THREE.MeshPhysicalMaterial({
      color: 0x0e1726,
      metalness: 0.9,
      roughness: 0.2,
      clearcoat: 0.6,
      envMapIntensity: 1.5,
    })
    const sharedFrame = new THREE.MeshPhysicalMaterial({
      color: 0x223147,
      metalness: 0.94,
      roughness: 0.18,
      envMapIntensity: 1.6,
    })

    // 6 Unique Interactive Threat Satellites + Curved 3D Spline Conduits + Animated Packets
    const satellites = []
    const hitTargets = [chassisMesh, screenMesh]
    const pulseGeom = new THREE.SphereGeometry(0.05, 8, 8)
    const coordScale = isCompact ? 0.72 : 1

    HERO_CONTENT.vectors.forEach((vec, i) => {
      const [ox, oy, oz] = ORBIT_COORDS[i] || [2, 0, 0]
      const basePos = new THREE.Vector3(ox * coordScale, oy * (isCompact ? 0.84 : 1), oz * coordScale)
      const hexColor = VECTOR_ACCENTS[vec.id] || 0x22d3ee

      const satRoot = new THREE.Group()
      satRoot.position.copy(basePos)
      scene.add(satRoot)

      const accentMat = new THREE.MeshBasicMaterial({
        color: hexColor,
        transparent: true,
        opacity: 0.78,
      })
      const wireMat = new THREE.LineBasicMaterial({
        color: hexColor,
        transparent: true,
        opacity: 0.42,
      })

      const satModel = buildThreatSatelliteMesh(
        vec.id,
        { obsidian: sharedObsidian, frame: sharedFrame, accent: accentMat, wire: wireMat },
        detailLevel,
      )
      satRoot.add(satModel)

      // Selection Halo Ring around satellite
      const satHaloMat = new THREE.MeshBasicMaterial({
        color: hexColor,
        transparent: true,
        opacity: 0,
      })
      const satHalo = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.014, 8, 28), satHaloMat)
      satRoot.add(satHalo)

      // Raycast hit volume for reliable tap & click picking
      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.48, 8, 8),
        new THREE.MeshBasicMaterial({ visible: false }),
      )
      hitMesh.userData.vectorIndex = i
      satRoot.add(hitMesh)
      hitTargets.push(hitMesh)

      // Curved 3D Spline Conduit from Satellite to Device Shield Perimeter
      const shieldEntry = basePos.clone().normalize().multiplyScalar(isCompact ? 1.32 : 1.66)
      const curveMid = basePos.clone().lerp(shieldEntry, 0.5)
      curveMid.y += oy >= 0 ? 0.24 : -0.24
      const curve = new THREE.CatmullRomCurve3([basePos.clone(), curveMid, shieldEntry])
      const conduitGeom = new THREE.TubeGeometry(curve, isCompact ? 14 : 22, 0.012, 6, false)
      const conduitMat = new THREE.MeshBasicMaterial({
        color: hexColor,
        transparent: true,
        opacity: 0.18,
      })
      scene.add(new THREE.Mesh(conduitGeom, conduitMat))

      // Animated Signal Pulse travelling along conduit toward Guardient shield
      const pulseMat = new THREE.MeshBasicMaterial({ color: hexColor })
      const pulseMesh = new THREE.Mesh(pulseGeom, pulseMat)
      scene.add(pulseMesh)

      satellites.push({
        index: i,
        id: vec.id,
        hexColor,
        basePos,
        satRoot,
        satModel,
        satHalo,
        satHaloMat,
        accentMat,
        wireMat,
        curve,
        conduitMat,
        pulseMesh,
        pulseMat,
      })
    })

    // Raycasting, Mouse Parallax & Touch Drag
    const raycaster = new THREE.Raycaster()
    const pointerNDC = new THREE.Vector2(99, 99)
    const targetPointer = { x: 0, y: 0 }
    const currentPointer = { x: 0, y: 0 }
    let dragYaw = 0
    let dragging = false
    let dragMoved = false
    let lastX = 0
    let hoveredVector = -1
    let hoveredPhone = false
    let isVisible = true
    let rafId = 0

    const updateNDC = (e) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      pointerNDC.set(nx, ny)
      targetPointer.x = Math.max(-1, Math.min(1, nx))
      targetPointer.y = Math.max(-1, Math.min(1, ny))
    }

    const onPointerDown = (e) => {
      dragging = true
      dragMoved = false
      lastX = e.clientX
      updateNDC(e)
    }

    const onPointerMove = (e) => {
      updateNDC(e)
      if (dragging) {
        const dx = e.clientX - lastX
        if (Math.abs(dx) > 3) dragMoved = true
        dragYaw += dx * 0.012
        lastX = e.clientX
        return
      }
      raycaster.setFromCamera(pointerNDC, camera)
      const hits = raycaster.intersectObjects(hitTargets, false)
      hoveredVector = -1
      hoveredPhone = false
      if (hits.length > 0) {
        const ud = hits[0].object.userData
        if (typeof ud.vectorIndex === 'number') hoveredVector = ud.vectorIndex
        else if (ud.isPhone) hoveredPhone = true
      }
      container.style.cursor = hoveredVector >= 0 || hoveredPhone ? 'pointer' : 'grab'
    }

    const onPointerUp = (e) => {
      if (dragging && !dragMoved) {
        updateNDC(e)
        raycaster.setFromCamera(pointerNDC, camera)
        const hits = raycaster.intersectObjects(hitTargets, false)
        if (hits.length > 0) {
          const ud = hits[0].object.userData
          if (typeof ud.vectorIndex === 'number') {
            onSelectVectorRef.current?.(ud.vectorIndex, true)
          } else if (ud.isPhone) {
            onOpenDemoRef.current?.()
          }
        }
      }
      dragging = false
    }

    const onPointerLeave = () => {
      dragging = false
      hoveredVector = -1
      hoveredPhone = false
      targetPointer.x = 0
      targetPointer.y = 0
      container.style.cursor = 'default'
    }

    container.addEventListener('pointerdown', onPointerDown)
    container.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    container.addEventListener('pointerleave', onPointerLeave)

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = Math.max(240, Math.floor(entry.contentRect.width))
      const h = Math.max(280, Math.floor(entry.contentRect.height))
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    })
    ro.observe(container)

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.05 },
    )
    io.observe(container)

    const clock = new THREE.Clock()
    const projVec = new THREE.Vector3()
    const focusTargetCam = new THREE.Vector3()
    const focusTargetLook = new THREE.Vector3()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      const t = clock.getElapsedTime()
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.08
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.08
      if (!dragging) dragYaw *= 0.95

      const activeIdx = activeVectorRef.current
      const focused = focusedRef.current
      const activeSat = satellites[activeIdx] || satellites[0]
      const scrollYRatio = scrollProgressRef?.current || 0

      // Smooth Camera Choreography (Panoramic Overview vs Focused Threat Inspection + Scroll Depth)
      if (focused) {
        focusTargetCam.set(
          activeSat.basePos.x * 0.44 + currentPointer.x * 0.18,
          activeSat.basePos.y * 0.44 + 0.18 + currentPointer.y * 0.14,
          isCompact ? 7.1 : 6.05,
        )
        focusTargetLook.set(
          activeSat.basePos.x * 0.42,
          activeSat.basePos.y * 0.36,
          activeSat.basePos.z * 0.25,
        )
      } else {
        focusTargetCam.set(
          currentPointer.x * 0.38,
          0.12 + currentPointer.y * 0.24 - scrollYRatio * 0.7,
          defaultCamZ + scrollYRatio * 0.85,
        )
        focusTargetLook.set(0, -scrollYRatio * 0.2, 0)
      }

      currentCamPos.lerp(focusTargetCam, 0.068)
      currentLookAt.lerp(focusTargetLook, 0.068)
      camera.position.copy(currentCamPos)
      camera.lookAt(currentLookAt)

      // Smartphone gentle rotation, float, and reactive tilt toward selected threat
      const tiltTargetY = activeSat.basePos.x > 0 ? 0.22 : -0.22
      const tiltTargetX = activeSat.basePos.y > 0 ? -0.06 : 0.06
      phoneRig.rotation.y +=
        (-0.1 +
          tiltTargetY * (focused ? 1.15 : 0.5) +
          Math.sin(t * 0.5) * 0.09 +
          currentPointer.x * 0.24 +
          dragYaw -
          phoneRig.rotation.y) *
        0.08
      phoneRig.rotation.x +=
        (0.05 + tiltTargetX + Math.cos(t * 0.4) * 0.035 - currentPointer.y * 0.15 - phoneRig.rotation.x) *
        0.08
      phoneRig.position.y = Math.sin(t * 0.85) * 0.055

      const targetPhoneScale = basePhoneScale * (hoveredPhone ? 1.03 : 1)
      phoneRig.scale.lerp(
        new THREE.Vector3(targetPhoneScale, targetPhoneScale, targetPhoneScale),
        0.1,
      )

      // Radar Sweep & Protective Shield Pulse
      radarSweep.rotation.z = -t * 0.72
      shieldShell.rotation.y = t * 0.18
      shieldHalo.rotation.z = -t * 0.35
      particles.rotation.y = t * 0.022 + currentPointer.x * 0.06

      const activePulsePhase = (t * (focused ? 0.85 : 0.62)) % 1
      const impactFlash = activePulsePhase > 0.84 ? (1 - activePulsePhase) / 0.16 : 0
      shieldMat.opacity = 0.038 + impactFlash * 0.11
      shieldMat.color.setHex(focused ? activeSat.hexColor : 0x22d3ee)
      shieldHaloMat.opacity = 0.2 + impactFlash * 0.42
      shieldHaloMat.color.setHex(focused ? activeSat.hexColor : 0x22d3ee)

      // Update 6 Threat Satellites, Conduit Beams & Live Projected 2D HUD Anchors
      const cw = container.clientWidth
      const ch = container.clientHeight

      for (const s of satellites) {
        const isActive = s.index === activeIdx
        const isHover = s.index === hoveredVector

        s.satRoot.position.y = s.basePos.y + Math.sin(t * 1.15 + s.index * 1.1) * 0.055
        s.satModel.rotation.y = t * (isActive ? 1.15 : 0.45) + s.index
        s.satModel.rotation.x = Math.sin(t * 0.7 + s.index) * 0.18
        s.satHalo.lookAt(camera.position)

        const sScale = isActive ? (focused ? 1.3 : 1.12) : isHover ? 1.04 : 0.88
        s.satRoot.scale.lerp(new THREE.Vector3(sScale, sScale, sScale), 0.12)

        s.conduitMat.opacity += ((isActive ? 0.88 : isHover ? 0.42 : 0.12) - s.conduitMat.opacity) * 0.12
        s.satHaloMat.opacity += ((isActive ? 0.85 : isHover ? 0.35 : 0) - s.satHaloMat.opacity) * 0.12
        s.accentMat.opacity += ((isActive ? 1.0 : 0.55) - s.accentMat.opacity) * 0.12
        s.wireMat.opacity += ((isActive ? 0.92 : 0.28) - s.wireMat.opacity) * 0.12

        const pPhase = (t * (isActive ? 0.85 : 0.42) + s.index * 0.17) % 1
        s.curve.getPoint(pPhase, s.pulseMesh.position)
        s.pulseMat.color.setHex(pPhase > 0.78 ? 0x22d3ee : s.hexColor)
        s.pulseMesh.scale.setScalar(isActive ? 1.25 : 0.76)

        // Update 3D-projected screen label position via DOM refs from stable anchor coordinates
        const el = labelRefs?.current?.[s.index]
        if (el && cw > 0 && ch > 0) {
          projVec.set(s.basePos.x, s.basePos.y + (isActive ? 0.38 : 0.32), s.basePos.z)
          projVec.project(camera)

          const px = (projVec.x * 0.5 + 0.5) * cw
          const py = (-projVec.y * 0.5 + 0.5) * ch
          const clampedX = Math.round(Math.max(84, Math.min(cw - 84, px)))
          const clampedY = Math.round(Math.max(56, Math.min(ch - 20, py)))
          const depthScale = Number((isActive ? 1.03 : Math.max(0.88, 1 - Math.max(0, projVec.z) * 0.35)).toFixed(2))
          const nextTransform = `translate3d(${clampedX}px, ${clampedY}px, 0) translate(-50%, -100%) scale(${depthScale})`
          if (el.dataset.lastTransform !== nextTransform) {
            el.dataset.lastTransform = nextTransform
            el.style.transform = nextTransform
          }
        }
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      container.removeEventListener('pointerdown', onPointerDown)
      container.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      container.removeEventListener('pointerleave', onPointerLeave)

      disposeObject3D(scene)
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [labelRefs, onFallback, scrollProgressRef])

  return (
    <div
      ref={mountRef}
      role="presentation"
      className="h-[330px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[400px] lg:h-[470px]"
    />
  )
}
