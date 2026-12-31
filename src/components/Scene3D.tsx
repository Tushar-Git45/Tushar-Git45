import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Scene3DProps {
  pulseTrigger: number;
}

const FRESNEL_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRESNEL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform vec3 uCoreColor;
  uniform vec3 uRimColor;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.4);

    float wave = 0.5 + 0.5 * sin(vLocalPos.y * 5.0 - uTime * 2.2 + sin(vLocalPos.x * 4.0 + uTime));
    float scanline = smoothstep(0.92, 1.0, sin(vLocalPos.y * 18.0 - uTime * 3.0));
    float pulseBoost = uPulse * 0.65;

    vec3 color = mix(uCoreColor, uRimColor, clamp(fresnel * 1.15 + wave * 0.14 + scanline * 0.25 + pulseBoost, 0.0, 1.0));
    float alpha = clamp(0.42 + fresnel * 0.55 + scanline * 0.18 + uPulse * 0.2, 0.0, 0.96);
    gl_FragColor = vec4(color, alpha);
  }
`;

export default function Scene3D({ pulseTrigger }: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef(0);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (pulseTrigger > 0) {
      pulseRef.current = 1.0;
    }
  }, [pulseTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050506, 0.055);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.2, 8.2);

    // Lighting for metallic obsidian facets
    const ambientLight = new THREE.AmbientLight(0x2b0a0d, 1.1);
    scene.add(ambientLight);

    const redKeyLight = new THREE.PointLight(0xff1e2d, 26, 22, 1.5);
    redKeyLight.position.set(4, 3, 5);
    scene.add(redKeyLight);

    const whiteRimLight = new THREE.PointLight(0xf5f5f7, 12, 22, 1.6);
    whiteRimLight.position.set(-5, 4, 2);
    scene.add(whiteRimLight);

    const deepUnderLight = new THREE.PointLight(0x991b1b, 16, 18, 1.8);
    deepUnderLight.position.set(0, -4, 3);
    scene.add(deepUnderLight);

    // Core hero assembly
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner Fresnel Shader Core
    const shaderMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uCoreColor: { value: new THREE.Color(0x160305) },
        uRimColor: { value: new THREE.Color(0xff1e2d) },
      },
      vertexShader: FRESNEL_VERT,
      fragmentShader: FRESNEL_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const innerCoreGeo = new THREE.IcosahedronGeometry(1.08, 4);
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, shaderMat);
    coreGroup.add(innerCoreMesh);

    // 2. Faceted Obsidian Crystal Shell
    const obsidianGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0f,
      emissive: 0x260407,
      emissiveIntensity: 0.7,
      metalness: 0.88,
      roughness: 0.24,
      transparent: true,
      opacity: 0.68,
      flatShading: true,
    });
    const obsidianMesh = new THREE.Mesh(obsidianGeo, obsidianMat);
    coreGroup.add(obsidianMesh);

    const obsidianEdgesGeo = new THREE.EdgesGeometry(obsidianGeo);
    const obsidianEdgesMat = new THREE.LineBasicMaterial({
      color: 0xff2a38,
      transparent: true,
      opacity: 0.62,
    });
    const obsidianEdges = new THREE.LineSegments(obsidianEdgesGeo, obsidianEdgesMat);
    obsidianMesh.add(obsidianEdges);

    // 3. Outer Geodesic Wireframe + Glowing Vertex Nodes
    const latticeGeo = new THREE.IcosahedronGeometry(2.12, 1);
    const latticeWireGeo = new THREE.EdgesGeometry(latticeGeo);
    const latticeWireMat = new THREE.LineBasicMaterial({
      color: 0xdc2626,
      transparent: true,
      opacity: 0.24,
    });
    const latticeWire = new THREE.LineSegments(latticeWireGeo, latticeWireMat);
    coreGroup.add(latticeWire);

    const vertexPositions = latticeGeo.attributes.position.array;
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(vertexPositions.slice(), 3));
    const nodeMat = new THREE.PointsMaterial({
      color: 0xff4757,
      size: 0.08,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const latticeNodes = new THREE.Points(nodeGeo, nodeMat);
    latticeWire.add(latticeNodes);

    // 4. Orbital Telemetry Rings
    const ring1Geo = new THREE.TorusGeometry(2.68, 0.014, 12, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xff1e2d,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, 0.2, 0);
    coreGroup.add(ring1);

    // Tick-marked ring segments
    const tickVertices: number[] = [];
    const tickRadiusInner = 2.96;
    const tickRadiusOuter = 3.12;
    const tickCount = 72;
    for (let i = 0; i < tickCount; i++) {
      if (i % 5 === 0) continue; // telemetry gaps
      const angle = (i / tickCount) * Math.PI * 2;
      const major = i % 6 === 0 ? 0.09 : 0;
      tickVertices.push(
        Math.cos(angle) * tickRadiusInner,
        0,
        Math.sin(angle) * tickRadiusInner,
        Math.cos(angle) * (tickRadiusOuter + major),
        0,
        Math.sin(angle) * (tickRadiusOuter + major)
      );
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickVertices, 3));
    const tickMat = new THREE.LineBasicMaterial({
      color: 0xfca5a5,
      transparent: true,
      opacity: 0.28,
    });
    const tickRing = new THREE.LineSegments(tickGeo, tickMat);
    tickRing.rotation.set(Math.PI * 0.14, 0, -Math.PI * 0.18);
    coreGroup.add(tickRing);

    const ring3Geo = new THREE.TorusGeometry(3.48, 0.01, 10, 140);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0x991b1b,
      transparent: true,
      opacity: 0.35,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(-Math.PI * 0.28, Math.PI * 0.2, 0);
    coreGroup.add(ring3);

    // 5. Orbiting Data Satellites (Octahedrons)
    const satGeo = new THREE.OctahedronGeometry(0.085, 0);
    const satMat = new THREE.MeshBasicMaterial({
      color: 0xff3b4a,
      blending: THREE.AdditiveBlending,
    });
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; tilt: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const sat = new THREE.Mesh(satGeo, satMat);
      const radius = 2.55 + (i % 3) * 0.44;
      const speed = 0.25 + i * 0.07;
      const phase = (i / 6) * Math.PI * 2;
      const tilt = (i % 2 === 0 ? 1 : -1) * (0.28 + i * 0.08);
      coreGroup.add(sat);
      satellites.push({ mesh: sat, radius, speed, phase, tilt });
    }

    // 6. Click Shockwave Ring
    const shockGeo = new THREE.RingGeometry(1.1, 1.24, 64);
    const shockMat = new THREE.MeshBasicMaterial({
      color: 0xff1e2d,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shockWave = new THREE.Mesh(shockGeo, shockMat);
    coreGroup.add(shockWave);

    // 7. Ambient Particle Field
    const particleCount = 520;
    const particlePos = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const cRed = new THREE.Color(0xff1e2d);
    const cCrimson = new THREE.Color(0x991b1b);
    const cSilver = new THREE.Color(0xd4d4d8);

    for (let i = 0; i < particleCount; i++) {
      const r = 4.2 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      particlePos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 2;

      const pick = Math.random();
      const chosen = pick < 0.42 ? cRed : pick < 0.78 ? cCrimson : cSilver;
      particleColors[i * 3] = chosen.r;
      particleColors[i * 3 + 1] = chosen.g;
      particleColors[i * 3 + 2] = chosen.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // 8. Perspective Crimson Radar Floor Grid
    const gridSize = 36;
    const gridDiv = 30;
    const gridVertices: number[] = [];
    const gridColors: number[] = [];
    const half = gridSize / 2;
    const step = gridSize / gridDiv;
    for (let i = 0; i <= gridDiv; i++) {
      const offset = -half + i * step;
      const fade = 1 - Math.abs(offset) / half;
      const alphaR = 0.85 * fade * fade;
      const alphaG = 0.06 * fade;
      const alphaB = 0.08 * fade;

      // X line
      gridVertices.push(-half, 0, offset, half, 0, offset);
      gridColors.push(alphaR * 0.25, 0, 0, alphaR, alphaG, alphaB);
      // Z line
      gridVertices.push(offset, 0, -half, offset, 0, half);
      gridColors.push(alphaR * 0.25, 0, 0, alphaR, alphaG, alphaB);
    }
    const floorGeo = new THREE.BufferGeometry();
    floorGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridVertices, 3));
    floorGeo.setAttribute('color', new THREE.Float32BufferAttribute(gridColors, 3));
    const floorMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const floorGrid = new THREE.LineSegments(floorGeo, floorMat);
    floorGrid.position.set(0, -3.7, -3.5);
    scene.add(floorGrid);

    // Interaction state
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollTarget = 0;
    let scrollSmooth = 0;
    let shockProgress = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      const tag = (e.target as HTMLElement | null)?.closest('a, button, input, textarea, select');
      if (!tag) {
        pulseRef.current = 1.0;
      }
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('resize', onResize);
    updateScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = (elapsed: number, delta: number) => {
      const isNarrow = window.innerWidth < 1024;
      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;
      scrollSmooth += (scrollTarget - scrollSmooth) * 0.06;

      // Scroll-choreographed core target transform
      let targetX = isNarrow ? 0 : 2.15;
      let targetY = isNarrow ? 0.55 : 0.05;
      let targetZ = isNarrow ? -2.2 : 0;
      let targetScale = isNarrow ? 0.72 : 1.04;

      if (scrollSmooth < 0.22) {
        const t = scrollSmooth / 0.22;
        targetX = isNarrow ? 0 : 2.15 - t * 4.45;
        targetY = isNarrow ? 0.55 : 0.05 - t * 0.15;
        targetZ = isNarrow ? -2.2 - t * 1.4 : -t * 1.5;
        targetScale = isNarrow ? 0.72 - t * 0.12 : 1.04 - t * 0.16;
      } else if (scrollSmooth < 0.52) {
        const t = (scrollSmooth - 0.22) / 0.3;
        targetX = isNarrow ? 0 : -2.3 + t * 4.85;
        targetY = isNarrow ? 0.3 : -0.1 + t * 0.2;
        targetZ = isNarrow ? -3.6 : -1.5 - t * 1.3;
        targetScale = isNarrow ? 0.6 : 0.88;
      } else if (scrollSmooth < 0.76) {
        const t = (scrollSmooth - 0.52) / 0.24;
        targetX = isNarrow ? 0 : 2.55 - t * 2.55;
        targetY = isNarrow ? 0.2 : 0.1 + t * 0.1;
        targetZ = isNarrow ? -4.2 : -2.8 - t * 1.1;
        targetScale = isNarrow ? 0.56 : 0.88 + t * 0.16;
      } else {
        const t = (scrollSmooth - 0.76) / 0.24;
        targetX = isNarrow ? 0 : t * 2.0;
        targetY = isNarrow ? 0.3 : 0.2 + t * 0.12;
        targetZ = isNarrow ? -3.5 : -3.9 + t * 2.1;
        targetScale = isNarrow ? 0.62 : 1.04 - t * 0.2;
      }

      coreGroup.position.x += (targetX + smoothX * 0.35 - coreGroup.position.x) * 0.06;
      coreGroup.position.y += (targetY + smoothY * 0.28 + Math.sin(elapsed * 0.9) * 0.12 - coreGroup.position.y) * 0.06;
      coreGroup.position.z += (targetZ - coreGroup.position.z) * 0.06;

      const s = coreGroup.scale.x + (targetScale - coreGroup.scale.x) * 0.06;
      coreGroup.scale.setScalar(s);

      // Gently soften background wireframe intensity when scrolled past Hero for crisp readability
      const fadeFactor = Math.max(0.48, 1 - Math.min(1, scrollSmooth * 2.4) * 0.52);
      obsidianEdgesMat.opacity = 0.62 * fadeFactor;
      latticeWireMat.opacity = 0.24 * fadeFactor;
      ring1Mat.opacity = 0.55 * fadeFactor;
      tickMat.opacity = 0.28 * fadeFactor;
      floorMat.opacity = 0.34 * Math.max(0.55, fadeFactor);

      // Rotations
      obsidianMesh.rotation.y = elapsed * 0.22 + scrollSmooth * Math.PI * 1.6;
      obsidianMesh.rotation.x = elapsed * 0.11 + smoothY * 0.25;

      latticeWire.rotation.y = -elapsed * 0.14 - scrollSmooth * Math.PI;
      latticeWire.rotation.z = elapsed * 0.08 + smoothX * 0.2;

      ring1.rotation.z = elapsed * 0.28;
      tickRing.rotation.y = -elapsed * 0.16;
      ring3.rotation.z = -elapsed * 0.12;

      // Orbiting satellites
      for (const sat of satellites) {
        const a = elapsed * sat.speed + sat.phase;
        sat.mesh.position.set(
          Math.cos(a) * sat.radius,
          Math.sin(a * 1.5) * Math.sin(sat.tilt) * sat.radius * 0.72,
          Math.sin(a) * sat.radius
        );
        sat.mesh.rotation.x += delta * 1.8;
        sat.mesh.rotation.y += delta * 1.4;
      }

      // Pulse shockwave handling
      if (pulseRef.current > 0.01) {
        if (pulseRef.current > 0.95) shockProgress = 0.01;
        pulseRef.current = Math.max(0, pulseRef.current - delta * 1.9);
      }
      if (shockProgress > 0) {
        shockProgress += delta * 1.55;
        const scale = 1 + shockProgress * 3.4;
        shockWave.scale.setScalar(scale);
        shockWave.lookAt(camera.position);
        shockMat.opacity = Math.max(0, (1 - shockProgress) * 0.72);
        if (shockProgress >= 1) {
          shockProgress = 0;
          shockMat.opacity = 0;
        }
      }

      // Shader uniforms
      shaderMat.uniforms.uTime.value = elapsed;
      shaderMat.uniforms.uPulse.value = pulseRef.current;

      // Particles & subtle floor drift
      particles.rotation.y = elapsed * 0.025 + smoothX * 0.04;
      particles.rotation.x = smoothY * 0.03;
      floorGrid.position.z = -3.5 + ((elapsed * 0.45 + scrollSmooth * 4) % 1.2);
      floorGrid.rotation.z = smoothX * -0.025;

      // Subtle camera parallax
      camera.position.x += (smoothX * 0.45 - camera.position.x) * 0.04;
      camera.position.y += (0.2 + smoothY * 0.28 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -1.2);

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame(1.4, 0.016);
    } else {
      const animate = () => {
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;
        renderFrame(elapsed, delta);
        rafId = requestAnimationFrame(animate);
      };
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="scene-canvas-wrapper" aria-hidden="true">
        <div
          style={{
            position: 'absolute',
            right: '8%',
            top: '22%',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,30,45,0.28) 0%, rgba(127,29,29,0.12) 45%, transparent 72%)',
            filter: 'blur(28px)',
          }}
        />
      </div>
    );
  }

  return <div ref={containerRef} className="scene-canvas-wrapper" aria-hidden="true" />;
}
