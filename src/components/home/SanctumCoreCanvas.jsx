import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { SANCTUM_MODULES } from '../../data/sanctumData'
import {
  buildLayerArtifact,
  createAdaptiveRenderer,
  createAmbientParticleField,
  createStudioEnvironment,
  disposeObject3D,
} from '../../utils/sanctum3d'

/**
 * Signature interactive Three.js 3D Sanctum Core:
 * Central reactor + 8 distinct procedural layer structures connected via curved energy spline conduits + camera zoom focus.
 */
export default function SanctumCoreCanvas({
  activeIndex,
  isFocused = false,
  onSelectIndex,
  onFallback,
}) {
  const mountRef = useRef(null)
  const activeIndexRef = useRef(activeIndex)
  const focusedRef = useRef(isFocused)
  const onSelectRef = useRef(onSelectIndex)

  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  useEffect(() => {
    focusedRef.current = isFocused
  }, [isFocused])

  useEffect(() => {
    onSelectRef.current = onSelectIndex
  }, [onSelectIndex])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const renderer = createAdaptiveRenderer(container, onFallback)
    if (!renderer) return

    const isCompact = (container.clientWidth || window.innerWidth) < 640
    const detailLevel = isCompact ? 'low' : 'high'
    const width = container.clientWidth || 360
    const height = container.clientHeight || 360
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.setSize(width, height, false)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.environment = createStudioEnvironment(renderer)
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60)

    const coreStars = createAmbientParticleField(isCompact ? 34 : 76, 11, 0x38bdf8)
    scene.add(coreStars)
    const defaultCamPos = new THREE.Vector3(0, 2.3, isCompact ? 9.4 : 8.4)
    const currentCamPos = defaultCamPos.clone()
    const currentLookAt = new THREE.Vector3(0, 0, 0)
    camera.position.copy(currentCamPos)
    camera.lookAt(currentLookAt)

    // Calibrated Architectural Lighting
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.65))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1)
    keyLight.position.set(4, 7, 5)
    scene.add(keyLight)

    const coreBeaconLight = new THREE.PointLight(0x22d3ee, 3.6, 10)
    scene.add(coreBeaconLight)

    const blueFill = new THREE.DirectionalLight(0x3b82f6, 1.4)
    blueFill.position.set(-5, -3, -5)
    scene.add(blueFill)

    // Master World Rig
    const worldGroup = new THREE.Group()
    scene.add(worldGroup)

    // Shared materials (reused across all unique 8 layer artifacts for GPU efficiency)
    const sharedObsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f1826,
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.68,
      envMapIntensity: 1.5,
    })
    const sharedFrameMat = new THREE.MeshPhysicalMaterial({
      color: 0x223045,
      metalness: 0.94,
      roughness: 0.2,
      envMapIntensity: 1.6,
    })

    // Central Sanctum Core Assembly
    const coreGroup = new THREE.Group()
    worldGroup.add(coreGroup)

    const coreBody = new THREE.Mesh(new THREE.OctahedronGeometry(0.84, 0), sharedObsidianMat)
    coreGroup.add(coreBody)

    const coreEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.92, 0)),
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.78 }),
    )
    coreGroup.add(coreEdges)

    const gimbalA = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.014, 8, isCompact ? 48 : 88),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.42 }),
    )
    gimbalA.rotation.x = Math.PI / 2
    coreGroup.add(gimbalA)

    const gimbalB = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.008, 8, isCompact ? 48 : 88),
      new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.3 }),
    )
    gimbalB.rotation.set(0.55, 0.2, 0)
    coreGroup.add(gimbalB)

    const outerOrbit = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.009, 8, isCompact ? 56 : 112),
      new THREE.MeshBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.5 }),
    )
    outerOrbit.rotation.x = Math.PI / 2
    worldGroup.add(outerOrbit)

    // Dual Animated Energy Packets along Active Spline Conduit
    const pulseSphereGeom = new THREE.SphereGeometry(0.065, 10, 10)
    const pulseToCore = new THREE.Mesh(
      pulseSphereGeom,
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 }),
    )
    const pulseFromCore = new THREE.Mesh(
      pulseSphereGeom,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
    )
    worldGroup.add(pulseToCore, pulseFromCore)

    // 8 Distinct Architectural Layer Nodes + Curved Spline Conduits
    const layerNodes = []
    const hitTargets = []
    const count = SANCTUM_MODULES.length
    const orbitRadius = 2.85

    for (let i = 0; i < count; i++) {
      const mod = SANCTUM_MODULES[i]
      const angle = (i / count) * Math.PI * 2
      const x = Math.sin(angle) * orbitRadius
      const z = Math.cos(angle) * orbitRadius
      const y = Math.sin(angle * 2) * 0.26

      const nodeRoot = new THREE.Group()
      nodeRoot.position.set(x, y, z)
      worldGroup.add(nodeRoot)

      // Per-layer accent/wire materials (so active lighting spotlights only active node cleanly)
      const wireMat = new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.45,
      })
      const accentMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.72,
      })

      const artifactGroup = buildLayerArtifact(
        mod.id,
        {
          obsidian: sharedObsidianMat,
          frame: sharedFrameMat,
          wire: wireMat,
          accent: accentMat,
        },
        detailLevel,
      )
      artifactGroup.scale.setScalar(0.86)
      nodeRoot.add(artifactGroup)

      // Invisible hit sphere for reliable mouse/touch picking of intricate shapes
      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 8, 8),
        new THREE.MeshBasicMaterial({ visible: false }),
      )
      hitMesh.userData.layerIndex = i
      nodeRoot.add(hitMesh)
      hitTargets.push(hitMesh)

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0,
      })
      const haloMesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.016, 8, 32),
        haloMat,
      )
      haloMesh.rotation.x = Math.PI / 2
      haloMesh.position.y = -0.34
      nodeRoot.add(haloMesh)

      // Curved 3D Spline Conduit Tube from Node to Core
      const midPoint = new THREE.Vector3(x * 0.5, y * 0.5 + 0.32, z * 0.5)
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, y, z),
        midPoint,
        new THREE.Vector3(0, 0, 0),
      ])
      const conduitGeom = new THREE.TubeGeometry(curve, isCompact ? 16 : 24, 0.015, 6, false)
      const conduitMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.16,
      })
      const conduitMesh = new THREE.Mesh(conduitGeom, conduitMat)
      worldGroup.add(conduitMesh)

      layerNodes.push({
        index: i,
        angle,
        curve,
        nodeRoot,
        artifactGroup,
        wireMat,
        accentMat,
        haloMat,
        conduitMat,
      })
    }

    // Raycasting + Pointer & Touch Drag Rotation
    const raycaster = new THREE.Raycaster()
    const pointerNDC = new THREE.Vector2(99, 99)
    let hoverParallaxX = 0
    let hoverParallaxY = 0
    let manualYawOffset = 0
    let dragging = false
    let dragMoved = false
    let lastX = 0
    let hoveredIndex = -1
    let currentYaw = 0
    let isVisible = true
    let rafId = 0

    const updateNDC = (e) => {
      const rect = container.getBoundingClientRect()
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointerNDC.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
    }

    const onPointerDown = (e) => {
      dragging = true
      dragMoved = false
      lastX = e.clientX
    }

    const onPointerMove = (e) => {
      updateNDC(e)
      hoverParallaxX = pointerNDC.x * 0.12
      hoverParallaxY = pointerNDC.y * 0.06

      if (dragging) {
        const dx = e.clientX - lastX
        if (Math.abs(dx) > 3) dragMoved = true
        manualYawOffset += dx * 0.01
        lastX = e.clientX
        return
      }

      raycaster.setFromCamera(pointerNDC, camera)
      const hits = raycaster.intersectObjects(hitTargets, false)
      hoveredIndex = hits.length > 0 ? hits[0].object.userData.layerIndex : -1
      container.style.cursor = hoveredIndex >= 0 ? 'pointer' : 'grab'
    }

    const onPointerUp = (e) => {
      if (dragging && !dragMoved) {
        updateNDC(e)
        raycaster.setFromCamera(pointerNDC, camera)
        const hits = raycaster.intersectObjects(hitTargets, false)
        if (hits.length > 0) {
          manualYawOffset = 0
          onSelectRef.current?.(hits[0].object.userData.layerIndex, true)
        }
      }
      dragging = false
    }

    const onPointerLeave = () => {
      dragging = false
      hoveredIndex = -1
      hoverParallaxX = 0
      hoverParallaxY = 0
      container.style.cursor = 'default'
    }

    container.addEventListener('pointerdown', onPointerDown)
    container.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    container.addEventListener('pointerleave', onPointerLeave)

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = Math.max(260, Math.floor(entry.contentRect.width))
      const h = Math.max(260, Math.floor(entry.contentRect.height))
      camera.aspect = w / h
      defaultCamPos.z = w < 440 ? 9.4 : 8.4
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

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      const t = clock.getElapsedTime()
      const activeIdx = activeIndexRef.current
      const focused = focusedRef.current
      const activeNode = layerNodes[activeIdx] || layerNodes[0]

      if (!dragging) {
        manualYawOffset *= 0.94
      }

      // Orbit the spatial architecture to present active layer cleanly in front
      const targetYaw = -activeNode.angle + hoverParallaxX + manualYawOffset
      const diff = ((targetYaw - currentYaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI
      currentYaw += diff * 0.07

      worldGroup.rotation.y = currentYaw
      worldGroup.rotation.x = 0.06 + hoverParallaxY

      // Smooth Camera Flight: zoom & tilt toward active layer when focused vs full architecture panoramic
      const targetCam = focused
        ? new THREE.Vector3(0.15, 1.55, isCompact ? 6.9 : 5.75)
        : defaultCamPos
      const targetLook = focused
        ? new THREE.Vector3(0, 0.08, 1.35)
        : new THREE.Vector3(0, 0, 0)

      currentCamPos.lerp(targetCam, 0.065)
      currentLookAt.lerp(targetLook, 0.065)
      camera.position.copy(currentCamPos)
      camera.lookAt(currentLookAt)

      // Rotate central core reactor & gimbals
      coreBody.rotation.y = t * 0.35
      coreEdges.rotation.y = t * 0.35
      gimbalA.rotation.z = -t * 0.32
      gimbalB.rotation.z = t * 0.24
      coreStars.rotation.y = t * 0.018

      // Travel dual animated energy packets along the curved active spline
      const phaseA = (t * 0.65) % 1
      const phaseB = (t * 0.65 + 0.5) % 1
      activeNode.curve.getPoint(phaseA, pulseToCore.position)
      activeNode.curve.getPoint(1 - phaseB, pulseFromCore.position)

      // Spotlight active artifact and fade inactive nodes gracefully
      for (const n of layerNodes) {
        const isActive = n.index === activeIdx
        const isHover = n.index === hoveredIndex

        const targetScale = isActive ? (focused ? 1.45 : 1.3) : isHover ? 1.15 : 0.88
        n.nodeRoot.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12)
        n.artifactGroup.rotation.y = t * (isActive ? 0.95 : 0.35) + n.index * 0.5

        n.conduitMat.opacity += ((isActive ? 0.9 : isHover ? 0.45 : 0.14) - n.conduitMat.opacity) * 0.12
        n.haloMat.opacity += ((isActive ? 0.82 : 0.0) - n.haloMat.opacity) * 0.12
        n.wireMat.opacity += ((isActive ? 0.95 : 0.32) - n.wireMat.opacity) * 0.12
        n.accentMat.opacity += ((isActive ? 1.0 : 0.42) - n.accentMat.opacity) * 0.12
        n.accentMat.color.setHex(isActive ? 0x67e8f9 : 0x38bdf8)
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
  }, [onFallback])

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D Sanctum Core 8-layer architecture"
      className="h-[310px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[380px] lg:h-[450px]"
    />
  )
}
