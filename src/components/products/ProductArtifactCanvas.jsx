import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import {
  buildLayerArtifact,
  createAdaptiveRenderer,
  createAmbientParticleField,
  createStudioEnvironment,
  disposeObject3D,
} from '../../utils/sanctum3d'

/**
 * Interactive Three.js 3D viewer displaying the bespoke architectural structure for any selected Sanctum product module.
 */
export default function ProductArtifactCanvas({ moduleId = 'guardient', onFallback }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const renderer = createAdaptiveRenderer(container, onFallback)
    if (!renderer) return

    const isCompact = (container.clientWidth || window.innerWidth) < 640
    const detailLevel = isCompact ? 'low' : 'high'
    const width = container.clientWidth || 320
    const height = container.clientHeight || 280
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.setSize(width, height, false)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.environment = createStudioEnvironment(renderer)
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40)

    const studioDust = createAmbientParticleField(isCompact ? 24 : 46, 6, 0x38bdf8)
    scene.add(studioDust)
    camera.position.set(0, 0.65, isCompact ? 3.5 : 3.2)
    camera.lookAt(0, 0, 0)

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.72))
    const key = new THREE.DirectionalLight(0xffffff, 2.3)
    key.position.set(3, 5, 4)
    scene.add(key)

    const rimCyan = new THREE.PointLight(0x22d3ee, 3.0, 8)
    rimCyan.position.set(-2.2, 1.5, 1.8)
    scene.add(rimCyan)

    const rimBlue = new THREE.DirectionalLight(0x3b82f6, 1.5)
    rimBlue.position.set(3, -3, -3)
    scene.add(rimBlue)

    const rig = new THREE.Group()
    scene.add(rig)

    const mats = {
      obsidian: new THREE.MeshPhysicalMaterial({
        color: 0x0f1826,
        metalness: 0.92,
        roughness: 0.16,
        clearcoat: 0.72,
        envMapIntensity: 1.55,
      }),
      frame: new THREE.MeshPhysicalMaterial({
        color: 0x223045,
        metalness: 0.94,
        roughness: 0.18,
        envMapIntensity: 1.65,
      }),
      wire: new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.75,
      }),
      accent: new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.88,
      }),
    }

    const artifact = buildLayerArtifact(moduleId, mats, detailLevel)
    artifact.scale.setScalar(1.38)
    rig.add(artifact)

    // Precision Base Azimuth Gimbal
    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.012, 8, isCompact ? 40 : 72),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.28 }),
    )
    baseRing.rotation.x = Math.PI / 2
    baseRing.position.y = -0.78
    rig.add(baseRing)

    // Touch & Drag Rotation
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
      dragYaw += (e.clientX - lastX) * 0.014
      dragPitch = Math.max(-0.55, Math.min(0.55, dragPitch + (e.clientY - lastY) * 0.01))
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
      const w = Math.max(220, Math.floor(entry.contentRect.width))
      const h = Math.max(220, Math.floor(entry.contentRect.height))
      camera.aspect = w / h
      camera.position.z = w < 380 ? 3.5 : 3.2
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
      if (!dragging) {
        dragYaw += 0.0045
        dragPitch *= 0.96
      }

      artifact.rotation.y = dragYaw
      artifact.rotation.x = 0.14 + dragPitch
      artifact.position.y = Math.sin(t * 1.1) * 0.045
      baseRing.rotation.z = t * 0.2
      studioDust.rotation.y = t * 0.025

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
  }, [moduleId, onFallback])

  return (
    <div
      ref={mountRef}
      aria-label={`Interactive 3D representation for ${moduleId}`}
      className="h-[250px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[290px]"
    />
  )
}
