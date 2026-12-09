import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import {
  createAdaptiveRenderer,
  createAmbientParticleField,
  createStudioEnvironment,
  disposeObject3D,
} from '../../utils/sanctum3d'

/**
 * Interactive Three.js 3D threat simulation showing incoming threat paths and Sanctum protection interception.
 */
export default function ThreatSceneCanvas({
  scenarioId = 'scam-call',
  isProtected = true,
  onFallback,
}) {
  const mountRef = useRef(null)
  const scenarioRef = useRef(scenarioId)
  const protectedRef = useRef(isProtected)

  useEffect(() => {
    scenarioRef.current = scenarioId
  }, [scenarioId])

  useEffect(() => {
    protectedRef.current = isProtected
  }, [isProtected])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const renderer = createAdaptiveRenderer(container, onFallback)
    if (!renderer) return

    const isCompact = (container.clientWidth || window.innerWidth) < 640
    const width = container.clientWidth || 440
    const height = container.clientHeight || 340
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.setSize(width, height, false)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.environment = createStudioEnvironment(renderer)
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40)
    camera.position.set(0, 1.4, isCompact ? 6.6 : 6.0)
    camera.lookAt(0, 0, 0)

    const threatDust = createAmbientParticleField(isCompact ? 28 : 54, 7, 0x38bdf8)
    scene.add(threatDust)

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.65))
    const key = new THREE.DirectionalLight(0xffffff, 2.0)
    key.position.set(4, 5, 4)
    scene.add(key)

    const rim = new THREE.PointLight(0x22d3ee, 2.5, 9)
    scene.add(rim)

    const stage = new THREE.Group()
    scene.add(stage)

    // Protected Central Device Prism
    const deviceGeom = new THREE.BoxGeometry(0.75, 1.42, 0.14)
    const deviceMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e1726,
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 0.65,
      envMapIntensity: 1.5,
    })
    const deviceMesh = new THREE.Mesh(deviceGeom, deviceMat)
    stage.add(deviceMesh)

    const deviceWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.8, 1.47, 0.18)),
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.65 }),
    )
    stage.add(deviceWire)

    // Dual-Shell Containment Barrier + Equatorial Pulse Ring
    const domeGeom = new THREE.IcosahedronGeometry(1.36, 1)
    const domeMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    })
    const domeMesh = new THREE.Mesh(domeGeom, domeMat)
    stage.add(domeMesh)

    const shieldHorizonMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.48,
    })
    const shieldHorizonRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.015, 8, isCompact ? 40 : 72),
      shieldHorizonMat,
    )
    shieldHorizonRing.rotation.x = Math.PI / 2
    stage.add(shieldHorizonRing)

    // 6 Incoming Threat Paths & Animated Signal Packets
    const threatNodes = []
    const packetGeom = new THREE.SphereGeometry(0.06, 10, 10)
    const emitterGeom = new THREE.OctahedronGeometry(0.11, 0)

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      const start = new THREE.Vector3(Math.cos(a) * 2.7, Math.sin(a * 2) * 0.7, Math.sin(a) * 2.4)
      const endShield = start.clone().normalize().multiplyScalar(1.38)
      const endCore = start.clone().normalize().multiplyScalar(0.42)

      const pathGeom = new THREE.BufferGeometry().setFromPoints([start, endCore])
      const pathMat = new THREE.LineBasicMaterial({
        color: 0xf43f5e,
        transparent: true,
        opacity: 0.35,
      })
      const line = new THREE.Line(pathGeom, pathMat)
      stage.add(line)

      const emitterMat = new THREE.MeshBasicMaterial({ color: 0xfb7185 })
      const emitter = new THREE.Mesh(emitterGeom, emitterMat)
      emitter.position.copy(start)
      stage.add(emitter)

      const packetMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e })
      const packet = new THREE.Mesh(packetGeom, packetMat)
      stage.add(packet)

      threatNodes.push({
        index: i,
        start,
        endShield,
        endCore,
        lineGeom: pathGeom,
        lineMat: pathMat,
        emitter,
        emitterMat,
        packet,
        packetMat,
      })
    }

    // Touch & pointer rotation
    let dragYaw = 0
    let dragPitch = 0
    let dragging = false
    let lastX = 0
    let lastY = 0
    let isVisible = true
    let rafId = 0

    const onDown = (e) => {
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
    }
    const onMove = (e) => {
      if (!dragging) return
      dragYaw += (e.clientX - lastX) * 0.01
      dragPitch = Math.max(-0.4, Math.min(0.4, dragPitch + (e.clientY - lastY) * 0.008))
      lastX = e.clientX
      lastY = e.clientY
    }
    const onUp = () => {
      dragging = false
    }

    container.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = Math.max(240, Math.floor(entry.contentRect.width))
      const h = Math.max(240, Math.floor(entry.contentRect.height))
      camera.aspect = w / h
      camera.position.z = w < 420 ? 6.6 : 6.0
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
      const prot = protectedRef.current
      const scen = scenarioRef.current

      if (!dragging) {
        dragYaw += 0.0025
        dragPitch *= 0.96
      }

      // Scenario-specific pitch bias for unmistakable scenario transition
      const scenarioPitchBias =
        scen === 'stolen-phone'
          ? 0.28
          : scen === 'tracking-device'
            ? -0.2
            : scen === 'malicious-link'
              ? 0.14
              : 0

      stage.rotation.y = dragYaw
      stage.rotation.x += (scenarioPitchBias + dragPitch - stage.rotation.x) * 0.08

      deviceMesh.rotation.y = Math.sin(t * 0.6) * 0.18
      deviceWire.rotation.y = deviceMesh.rotation.y

      // Dome transition between Exposed vs Sanctum Protected
      const targetDomeScale = prot ? 1.0 : 0.65
      domeMesh.scale.lerp(new THREE.Vector3(targetDomeScale, targetDomeScale, targetDomeScale), 0.1)
      domeMat.opacity += ((prot ? 0.34 : 0.05) - domeMat.opacity) * 0.1
      domeMesh.rotation.y = -t * 0.25
      shieldHorizonRing.rotation.z = t * 0.45
      shieldHorizonRing.scale.setScalar(prot ? 1 + Math.sin(t * 2.2) * 0.03 : 0.62)
      shieldHorizonMat.color.setHex(prot ? 0x22d3ee : 0xf43f5e)
      shieldHorizonMat.opacity += ((prot ? 0.48 : 0.22) - shieldHorizonMat.opacity) * 0.1
      threatDust.rotation.y = t * 0.03
      rim.color.setHex(prot ? 0x22d3ee : 0xf43f5e)

      for (const n of threatNodes) {
        const travel = (t * 0.65 + n.index * 0.17) % 1
        const dest = prot ? n.endShield : n.endCore
        n.packet.position.lerpVectors(n.start, dest, travel)

        const colorHex = prot && travel > 0.72 ? 0x22d3ee : prot ? 0xf59e0b : 0xf43f5e
        n.packetMat.color.setHex(colorHex)
        n.lineMat.color.setHex(prot ? 0x22d3ee : 0xf43f5e)
        n.lineMat.opacity = prot ? 0.22 : 0.42
        n.emitter.rotation.y = t * 1.4
        n.emitterMat.color.setHex(prot ? 0x38bdf8 : 0xfb7185)
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      container.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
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
      aria-label="Interactive 3D threat interception simulation"
      className="h-[280px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[340px] lg:h-[380px]"
    />
  )
}
