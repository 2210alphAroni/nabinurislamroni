import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Canvas3DProps {
  interactive?: boolean;
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!(window.WebGLRenderingContext && gl);
  } catch (e) {
    return false;
  }
}

export const Canvas3D: React.FC<Canvas3DProps> = ({ interactive = true }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mountContainer = mountRef.current;
    if (!mountContainer) return;

    let cleanup: (() => void) | undefined;

    try {
      if (!isWebGLAvailable()) {
        throw new Error('WebGL is not supported in this environment');
      }

      // Test WebGL support & attempt renderer creation
      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });

      // Scene setup
      const scene = new THREE.Scene();
      
      // Camera setup
      const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 15;

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mountContainer.appendChild(renderer.domElement);

      // Particle System (Constellation Grid)
      const particleCount = 180;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const cyanColor = new THREE.Color('#0ea5e9');
      const purpleColor = new THREE.Color('#8b5cf6');
      const amberColor = new THREE.Color('#f59e0b');

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 35;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 35;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

        const mixedColor = Math.random() > 0.5 ? cyanColor : (Math.random() > 0.5 ? purpleColor : amberColor);
        colors[i * 3] = mixedColor.r;
        colors[i * 3 + 1] = mixedColor.g;
        colors[i * 3 + 2] = mixedColor.b;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMaterial = new THREE.PointsMaterial({
        size: 0.18,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending
      });

      const particles = new THREE.Points(geometry, particleMaterial);
      scene.add(particles);

      // 3D Wireframe Polyhedron 1 (Icosahedron)
      const icoGeometry = new THREE.IcosahedronGeometry(2.5, 1);
      const icoMaterial = new THREE.MeshBasicMaterial({
        color: 0x0ea5e9,
        wireframe: true,
        transparent: true,
        opacity: 0.35
      });
      const icoMesh = new THREE.Mesh(icoGeometry, icoMaterial);
      icoMesh.position.set(-6, 3, -2);
      scene.add(icoMesh);

      // 3D Wireframe Polyhedron 2 (Octahedron)
      const octaGeometry = new THREE.OctahedronGeometry(2, 0);
      const octaMaterial = new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        wireframe: true,
        transparent: true,
        opacity: 0.4
      });
      const octaMesh = new THREE.Mesh(octaGeometry, octaMaterial);
      octaMesh.position.set(7, -3, -1);
      scene.add(octaMesh);

      // 3D Torus Knot Floating Central Ring
      const torusGeometry = new THREE.TorusKnotGeometry(1.8, 0.4, 64, 8);
      const torusMaterial = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        wireframe: true,
        transparent: true,
        opacity: 0.25
      });
      const torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
      torusMesh.position.set(0, -1, -5);
      scene.add(torusMesh);

      // Mouse Movement Tracking
      let mouseX = 0;
      let mouseY = 0;
      let targetX = 0;
      let targetY = 0;

      const handleMouseMove = (e: MouseEvent) => {
        if (!interactive) return;
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      window.addEventListener('mousemove', handleMouseMove);

      // Resize Handler
      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', handleResize);

      // Animation Loop
      let animationFrameId: number;
      const clock = new THREE.Clock();

      const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        // Smooth camera motion towards target mouse position
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        camera.position.x = targetX * 1.5;
        camera.position.y = -targetY * 1.5;
        camera.lookAt(scene.position);

        // Rotate objects
        icoMesh.rotation.x = elapsedTime * 0.2;
        icoMesh.rotation.y = elapsedTime * 0.25;

        octaMesh.rotation.x = -elapsedTime * 0.3;
        octaMesh.rotation.y = elapsedTime * 0.15;

        torusMesh.rotation.x = elapsedTime * 0.15;
        torusMesh.rotation.z = elapsedTime * 0.1;

        // Rotate particle cloud gently
        particles.rotation.y = elapsedTime * 0.03;

        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();

      cleanup = () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);

        if (mountContainer.contains(renderer.domElement)) {
          mountContainer.removeChild(renderer.domElement);
        }

        geometry.dispose();
        particleMaterial.dispose();
        icoGeometry.dispose();
        icoMaterial.dispose();
        octaGeometry.dispose();
        octaMaterial.dispose();
        torusGeometry.dispose();
        torusMaterial.dispose();
        renderer.dispose();
      };

    } catch (err) {
      console.warn('WebGL context creation failed, falling back to 2D Canvas background:', err);

      // Fallback 2D Canvas implementation
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.position = 'absolute';
      canvas.style.inset = '0';

      mountContainer.appendChild(canvas);

      const numParticles = 60;
      const particles: Array<{
        x: number;
        y: number;
        vx: number;
        vy: number;
        radius: number;
        color: string;
      }> = [];

      const colors = ['rgba(14, 165, 233, ', 'rgba(139, 92, 246, ', 'rgba(245, 158, 11, '];

      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          radius: Math.random() * 2 + 1,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }

      let animId: number;

      const render2D = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 130) {
              const alpha = (1 - dist / 130) * 0.25;
              ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }

        // Draw particles
        for (let p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}0.7)`;
          ctx.fill();
        }

        animId = requestAnimationFrame(render2D);
      };

      render2D();

      const handleResize2D = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };

      window.addEventListener('resize', handleResize2D);

      cleanup = () => {
        window.removeEventListener('resize', handleResize2D);
        cancelAnimationFrame(animId);
        if (mountContainer.contains(canvas)) {
          mountContainer.removeChild(canvas);
        }
      };
    }

    return () => {
      if (cleanup) cleanup();
    };
  }, [interactive]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-80"
      aria-hidden="true"
    />
  );
};
