import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import {
  createAdaptiveRenderer,
  createAmbientParticleField,
  createGuardientScreenTexture,
  createRoundedRectShape,
  createStudioEnvironment,
  disposeObject3D,
  normalizePlanarUVs,
} from '../../utils/sanctum3d'

/**
 * Interactive Three.js Android Hardware Rig displaying real swappable Guardient screens, metallic rails, and rear camera island.
 */
export default function GuardientPhoneCanvas({
  screenIndex = 0,
  cameraPreset = 'front',
  onFallback,
}) {
  const mountRef = useRef(null)
  const screenMatRef = useRef(null)
  const rendererRef = useRef(null)
  const initialScreenRef = useRef(screenIndex)
  const presetRef = useRef(cameraPreset)

  useEffect(() => {
    presetRef.current = cameraPreset
  }, [cameraPreset])

  useEffect(() => {
    const mat = screenMatRef.current
    const renderer = rendererRef.current
    if (!mat) return
    const prevMap = mat.map
    mat.map = createGuardientScreenTexture(screenIndex, renderer)
    mat.needsUpdate = true
    if (prevMap) prevMap.dispose()
  }, [screenIndex])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const renderer = createAdaptiveRenderer(container, onFallback)
    if (!renderer) return
    rendererRef.current = renderer

    const isCompact = (container.clientWidth || window.innerWidth) < 640
    const width = container.clientWidth || 320
    const height = container.clientHeight || 390
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.setSize(width, height, false)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.environment = createStudioEnvironment(renderer)
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40)

    const studioStars = createAmbientParticleField(isCompact ? 26 : 52, 8, 0x38bdf8)
    scene.add(studioStars)
    const camPos = new THREE.Vector3(0, 0, isCompact ? 7.8 : 7.0)
    camera.position.copy(camPos)
    camera.lookAt(0, 0, 0)

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.78))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
    keyLight.position.set(4, 6, 5)
    scene.add(keyLight)

    const cyanEdge = new THREE.DirectionalLight(0x22d3ee, 2.6)
    cyanEdge.position.set(-5, 2, -2)
    scene.add(cyanEdge)

    const rig = new THREE.Group()
    scene.add(rig)

    // Precision Anodized Smartphone Chassis
    const w = 1.72
    const h = 3.34
    const chassisGeom = new THREE.ExtrudeGeometry(createRoundedRectShape(w, h, 0.25), {
      depth: 0.13,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.032,
      bevelSegments: isCompact ? 3 : 5,
    })
    chassisGeom.center()

    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: 0x111a29,
      metalness: 0.94,
      roughness: 0.17,
      clearcoat: 0.78,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.5,
    })
    rig.add(new THREE.Mesh(chassisGeom, chassisMat))

    // Machined titanium side hardware keys
    const sideBtnMat = new THREE.MeshPhysicalMaterial({
      color: 0x253348,
      metalness: 0.96,
      roughness: 0.16,
      envMapIntensity: 1.7,
    })
    const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.34, 0.048), sideBtnMat)
    powerBtn.position.set(w / 2 + 0.034, 0.42, 0)
    const volUpBtn = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.24, 0.048), sideBtnMat)
    volUpBtn.position.set(-w / 2 - 0.034, 0.56, 0)
    const volDnBtn = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.24, 0.048), sideBtnMat)
    volDnBtn.position.set(-w / 2 - 0.034, 0.24, 0)
    rig.add(powerBtn, volUpBtn, volDnBtn)

    // Rear Camera Module Bar + Sapphire Lenses (visible on rotation or Edge view)
    const camBar = new THREE.Mesh(
      new THREE.BoxGeometry(1.42, 0.44, 0.045),
      new THREE.MeshPhysicalMaterial({ color: 0x070a10, metalness: 0.92, roughness: 0.16 }),
    )
    camBar.position.set(0, 1.05, -0.095)
    rig.add(camBar)

    const lensGeom = new THREE.CylinderGeometry(0.11, 0.11, 0.025, 20)
    const lensMat = new THREE.MeshBasicMaterial({ color: 0x020617 })
    const lensRimMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.45 })
    for (let i = 0; i < 2; i++) {
      const lx = -0.35 + i * 0.34
      const lens = new THREE.Mesh(lensGeom, lensMat)
      lens.rotation.x = Math.PI / 2
      lens.position.set(lx, 1.05, -0.12)
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.01, 8, 24), lensRimMat)
      rim.position.set(lx, 1.05, -0.125)
      rig.add(lens, rim)
    }

    // Perimeter Bezel Outline
    const bezelPts = createRoundedRectShape(1.64, 3.26, 0.21).getPoints(isCompact ? 32 : 48)
    const bezelLine = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(bezelPts.map((p) => new THREE.Vector3(p.x, p.y, 0.098))),
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.36 }),
    )
    rig.add(bezelLine)

    // Guardient Display Glass Plane
    const sw = 1.54
    const sh = 3.06
    const screenGeom = new THREE.ShapeGeometry(
      createRoundedRectShape(sw, sh, 0.18),
      isCompact ? 16 : 24,
    )
    normalizePlanarUVs(screenGeom, sw, sh)
    const screenMat = new THREE.MeshBasicMaterial({
      map: createGuardientScreenTexture(initialScreenRef.current, renderer),
    })
    screenMatRef.current = screenMat
    const screenMesh = new THREE.Mesh(screenGeom, screenMat)
    screenMesh.position.z = 0.097
    rig.add(screenMesh)

    // Reflective Clearcoat Display Glaze Plane
    const glassOverlay = new THREE.Mesh(
      screenGeom,
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.09,
        roughness: 0.06,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.85,
      }),
    )
    glassOverlay.position.z = 0.1
    rig.add(glassOverlay)

    // Interactive Touch & Mouse 360 Rotation
    let yaw = -0.18
    let pitch = 0.04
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
      yaw += (e.clientX - lastX) * 0.015
      pitch = Math.max(-0.55, Math.min(0.55, pitch + (e.clientY - lastY) * 0.01))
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
      const h = Math.max(300, Math.floor(entry.contentRect.height))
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

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      const t = clock.getElapsedTime()
      const preset = presetRef.current

      if (!dragging) {
        const targetYaw =
          preset === 'angle' ? -0.58 : preset === 'edge' ? 2.45 : -0.12 + Math.sin(t * 0.45) * 0.08
        const targetPitch = preset === 'angle' ? 0.14 : preset === 'edge' ? 0.06 : 0.04
        yaw += (targetYaw - yaw) * 0.06
        pitch += (targetPitch - pitch) * 0.06
      }

      const targetZoom = preset === 'angle' ? 6.1 : preset === 'edge' ? 6.4 : isCompact ? 7.6 : 6.9
      camPos.z += (targetZoom - camPos.z) * 0.08
      camera.position.copy(camPos)

      rig.rotation.y = yaw
      rig.rotation.x = pitch
      rig.position.y = Math.sin(t * 0.85) * 0.04
      studioStars.rotation.y = t * 0.02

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

      screenMatRef.current = null
      rendererRef.current = null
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
      aria-label="Interactive 3D Guardient smartphone hardware view"
      className="h-[340px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[400px] lg:h-[440px]"
    />
  )
}
