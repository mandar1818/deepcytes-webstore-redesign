import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import {
  createAdaptiveRenderer,
  createAmbientParticleField,
  createStudioEnvironment,
  disposeObject3D,
} from '../../utils/sanctum3d'

/**
 * Interactive Three.js Spatial Privacy Containment Environment for the Why Sanctum page.
 */
export default function SpatialPrivacyCanvas({ containmentActive = true, onFallback }) {
  const mountRef = useRef(null)
  const containmentRef = useRef(containmentActive)

  useEffect(() => {
    containmentRef.current = containmentActive
  }, [containmentActive])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const renderer = createAdaptiveRenderer(container, onFallback)
    if (!renderer) return

    const isCompact = (container.clientWidth || window.innerWidth) < 640
    const width = container.clientWidth || 340
    const height = container.clientHeight || 300
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.setSize(width, height, false)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.environment = createStudioEnvironment(renderer)
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40)

    const spatialDust = createAmbientParticleField(isCompact ? 26 : 56, 7.5, 0x38bdf8)
    scene.add(spatialDust)
    camera.position.set(0, 0.9, isCompact ? 6.4 : 5.8)
    camera.lookAt(0, 0, 0)

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.7))
    const key = new THREE.DirectionalLight(0xffffff, 2.0)
    key.position.set(4, 5, 4)
    scene.add(key)

    const coreLight = new THREE.PointLight(0x22d3ee, 3.0, 9)
    scene.add(coreLight)

    const rig = new THREE.Group()
    scene.add(rig)

    // Protected Inner Core
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.65, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0x0f1928,
        metalness: 0.92,
        roughness: 0.16,
        clearcoat: 0.7,
        envMapIntensity: 1.6,
      }),
    )
    const coreWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.72, 0)),
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.85 }),
    )
    rig.add(core, coreWire)

    // 4 Nested Architectural Privacy Boundary Shells (representing the 4 Sanctum Principles)
    const shells = []
    const shellRadii = [1.05, 1.45, 1.85, 2.25]
    for (let i = 0; i < shellRadii.length; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x22d3ee : 0x3b82f6,
        transparent: true,
        opacity: 0.35,
      })
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(shellRadii[i], 0.012, 8, isCompact ? 40 : 80),
        mat,
      )
      ring.rotation.set(i * 0.55 + 0.4, i * 0.4, 0)
      rig.add(ring)
      shells.push({ mesh: ring, mat, idx: i })
    }

    let dragYaw = 0
    let dragging = false
    let lastX = 0
    let isVisible = true
    let rafId = 0

    const onDown = (e) => {
      dragging = true
      lastX = e.clientX
    }
    const onMove = (e) => {
      if (!dragging) return
      dragYaw += (e.clientX - lastX) * 0.012
      lastX = e.clientX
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
      camera.position.z = w < 420 ? 6.4 : 5.8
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
      const active = containmentRef.current

      if (!dragging) dragYaw += 0.003
      rig.rotation.y = dragYaw
      core.rotation.y = t * 0.4
      coreWire.rotation.y = t * 0.4
      spatialDust.rotation.y = -t * 0.02

      coreLight.color.setHex(active ? 0x22d3ee : 0xf43f5e)

      for (const s of shells) {
        const dir = s.idx % 2 === 0 ? 1 : -1
        s.mesh.rotation.z += 0.004 * dir
        s.mesh.rotation.x += 0.002 * dir
        const targetScale = active ? 1 : 0.72 + s.idx * 0.04
        s.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08)
        s.mat.color.setHex(active ? (s.idx % 2 === 0 ? 0x22d3ee : 0x3b82f6) : 0xf43f5e)
        s.mat.opacity += ((active ? 0.42 : 0.25) - s.mat.opacity) * 0.08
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
      aria-label="Interactive 3D Sanctum spatial containment shell visualization"
      className="h-[280px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[340px]"
    />
  )
}
