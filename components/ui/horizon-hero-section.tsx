'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { ShaderMaterial, OrbitControls, Stars } from '@react-three/drei';

const HorizonHeroSection = () => {
  const groupRef = useRef<THREE.Group>(null);
  const rendererRef = useRef<THREE.WebGLRenderer>(null);
  const sceneRef = useRef<THREE.Scene>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useEffect(() => {
    // Initialize Three.js scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Create camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    cameraRef.current = camera;

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x0a0a0a);
    rendererRef.current = renderer;

    // Add stars
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.1,
      transparent: true,
      opacity: 0.8
    });

    const starsVertices = [];
    for (let i = 0; i < 5000; i++) {
      const x = THREE.MathUtils.randFloatSpread(2000);
      const y = THREE.MathUtils.randFloatSpread(2000);
      const z = THREE.MathUtils.randFloatSpread(2000);
      starsVertices.push(x, y, z);
    }

    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // Create nebula plane
    const nebulaGeometry = new THREE.PlaneGeometry(8000, 4000, 100, 100);
    const nebulaMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        varying vec2 vUv;

        void main() {
          float x = vUv.x * 10.0 + time;
          float y = vUv.y * 10.0 + time;
          float noise = sin(x) * cos(y) * 0.5 + 0.5;

          vec3 color = vec3(
            0.2 + 0.8 * sin(time * 0.5) * noise,
            0.3 + 0.7 * cos(time * 0.3) * noise,
            0.5 + 0.5 * sin(time * 0.7) * noise
          );

          gl_FragColor = vec4(color, 0.5);
        }
      `
    });

    const nebula = new THREE.Mesh(nebulaGeometry, nebulaMaterial);
    nebula.rotation.x = -Math.PI / 2;
    nebula.position.z = -100;
    scene.add(nebula);

    // Create mountain layers
    const mountainColors = [
      new THREE.Color(0x1a0033),
      new THREE.Color(0x330055),
      new THREE.Color(0x4d0077),
      new THREE.Color(0x660099)
    ];

    for (let i = 0; i < 4; i++) {
      const mountainsGeometry = new THREE.ShapeGeometry(
        new THREE.Shape()
          .moveTo(-1000, 0)
          .quadraticCurveTo(-750, 300 * (4 - i), -500, 0)
          .quadraticCurveTo(-250, 300 * (4 - i), 0, 0)
          .quadraticCurveTo(250, 300 * (4 - i), 500, 0)
          .quadraticCurveTo(750, 300 * (4 - i), 1000, 0)
          .close()
      );

      const mountainsMaterial = new THREE.MeshBasicMaterial({
        color: mountainColors[i],
        transparent: true,
        opacity: 0.8 - i * 0.1
      });

      const mountains = new THREE.Mesh(mountainsGeometry, mountainsMaterial);
      mountains.rotation.x = -Math.PI / 2;
      mountains.position.z = -200 - i * 100;
      scene.add(mountains);
    }

    // Create background sphere for atmospheric effect
    const atmosphereGeometry = new THREE.SphereGeometry(500, 64, 64);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normal;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        uniform float time;

        void main() {
          float intensity = abs(dot(vNormal, vec3(0, 0, 1))) * 0.5 + 0.5;
          float pulse = sin(time * 0.5) * 0.5 + 0.5;

          vec3 color = vec3(
            0.1 + 0.3 * pulse,
            0.2 + 0.4 * pulse,
            0.8 + 0.2 * pulse
          );

          gl_FragColor = vec4(color, intensity);
        }
      `
    });

    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    atmosphere.position.z = -300;
    scene.add(atmosphere);

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0x202020);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    // Add to DOM
    const container = document.getElementById('hero-container');
    if (container) {
      container.appendChild(renderer.domElement);
    }

    // Handle resize
    const handleResize = () => {
      if (cameraRef.current && rendererRef.current) {
        cameraRef.current.aspect = window.innerWidth / window.innerHeight;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      if (sceneRef.current && cameraRef.current && rendererRef.current) {
        if (nebulaMaterial.uniforms.time.value !== undefined) {
          nebulaMaterial.uniforms.time.value += 0.01;
        }

        if (atmosphereMaterial.uniforms.time.value !== undefined) {
          atmosphereMaterial.uniforms.time.value += 0.005;
        }

        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      if (sceneRef.current) {
        sceneRef.current.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose();
            if (object.material instanceof THREE.Material) {
              object.material.dispose();
            }
          }
        });
      }
    };
  }, []);

  return (
    <div id="hero-container" style={{ width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 0 }} />
  );
};

export default HorizonHeroSection;
