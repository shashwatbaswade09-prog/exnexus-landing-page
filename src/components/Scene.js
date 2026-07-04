import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Model } from './Model'
import { EffectComposer, Bloom, DepthOfField, Vignette } from '@react-three/postprocessing'
import { Environment, FogExp2 } from '@react-three/drei'
import { useEffect, useRef, useLayoutEffect } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function CameraController() {
  const { camera } = useThree()
  
  useLayoutEffect(() => {
    // Initial camera position (start of tunnel)
    camera.position.set(0, 1.5, 15)
    camera.rotation.set(0, 0, 0)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.scroll-content',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1, // Smooth scrubbing
      }
    })

    // Move camera through tunnel towards the monitor
    tl.to(camera.position, {
      z: 2, // move closer to monitor
      ease: 'power2.inOut',
    }, 0)
    
    return () => {
      tl.kill()
    }
  }, [camera])

  return null
}

function EmissiveLogoController() {
  const { scene } = useThree()
  
  useEffect(() => {
    // Find the N logo material. Assuming it's Material.004 based on the model inspection (or we can traverse)
    let logoMaterial = null;
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        // We might need to adjust this if Material.004 is not the logo
        if (child.material.name === 'Material.004') {
          logoMaterial = child.material
        }
      }
    })

    if (logoMaterial) {
      // Ensure it can emit light for Bloom
      logoMaterial.emissive = new THREE.Color('#FF6E00')
      logoMaterial.emissiveIntensity = 2.0
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.scroll-content',
          start: '50% center', // Start glowing more as we get closer
          end: 'bottom bottom',
          scrub: true,
        }
      })
      
      tl.to(logoMaterial, {
        emissiveIntensity: 10.0,
        ease: 'power2.in'
      })
    }
  }, [scene])

  return null
}

export default function Scene() {
  return (
    <Canvas
      gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }}
      dpr={[1, 2]}
    >
      <color attach="background" args={['#050505']} />
      <fogExp2 attach="fog" args={['#050505', 0.05]} />
      
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} />
      
      <Model />
      <CameraController />
      <EmissiveLogoController />

      <EffectComposer disableNormalPass>
        <Bloom 
          luminanceThreshold={1} 
          mipmapBlur 
          intensity={1.5} 
        />
        <DepthOfField 
          focusDistance={0.02} 
          focalLength={0.15} 
          bokehScale={2} 
        />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </Canvas>
  )
}
