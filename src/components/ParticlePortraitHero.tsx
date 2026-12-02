"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ParticlePortraitHeroProps {
  imageSrc: string;
  alt: string;
}

export function ParticlePortraitHero({
  imageSrc,
  alt,
}: ParticlePortraitHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    try {
      const c = document.createElement("canvas");
      return !(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (fallbackMode) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight * 0.78;
    const isMobile = width < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    let animationId = 0;
    let pointsMesh: THREE.Points | null = null;
    let disposed = false;

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    const hoverWorld = new THREE.Vector2(99, 99);
    let hoverStrength = 0;
    let rippleStart = -10;
    const rippleOrigin = new THREE.Vector2(0, 0);

    const uniforms = {
      uTime: { value: 0 },
      uAssemble: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2) },
      uHover: { value: new THREE.Vector2(99, 99) },
      uHoverStrength: { value: 0 },
      uRippleOrigin: { value: new THREE.Vector2(0, 0) },
      uRippleAge: { value: -1 },
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    img.onload = () => {
      if (disposed) return;

      // Sample cropped portrait region (head + upper body) onto offscreen canvas
      const cols = isMobile ? 165 : 270;
      const rows = isMobile ? 195 : 315;
      const offscreen = document.createElement("canvas");
      offscreen.width = cols;
      offscreen.height = rows;
      const ctx = offscreen.getContext("2d");
      if (!ctx) {
        setFallbackMode(true);
        return;
      }

      const sx = img.width * 0.18;
      const sy = img.height * 0.36;
      const sw = img.width * 0.64;
      const sh = img.height * 0.62;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);

      const data = ctx.getImageData(0, 0, cols, rows).data;

      const positions: number[] = [];
      const scattered: number[] = [];
      const lumas: number[] = [];
      const seeds: number[] = [];

      const scaleX = 2.75;
      const scaleY = 3.25;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = (y * cols + x) * 4;
          const r = data[idx] / 255;
          const g = data[idx + 1] / 255;
          const b = data[idx + 2] / 255;
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;

          // Normalized [-1, 1] coordinates
          const nx = (x / cols) * 2 - 1;
          const ny = 1 - (y / rows) * 2;

          // Soft elliptical vignette to isolate subject from background trees/fence
          const ell = (nx * nx) / 0.72 + ((ny + 0.05) * (ny + 0.05)) / 0.88;
          const mask = Math.max(0, 1 - Math.pow(ell, 1.8));
          const finalLuma = luma * mask;

          if (finalLuma < 0.085) continue;

          const px = nx * (scaleX * 0.5);
          const py = ny * (scaleY * 0.5);
          const centerRelief = Math.max(0, 1 - Math.hypot(nx * 0.9, ny * 0.8));
          const pz = (finalLuma * 0.75 + centerRelief * 0.45) * 0.95 - 0.35;

          positions.push(px, py, pz);

          // Scattered initial positions for assembly transition
          const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
          const rand1 = seed - Math.floor(seed);
          const rand2 = ((seed * 1.7) % 1 + 1) % 1;
          const rand3 = ((seed * 3.1) % 1 + 1) % 1;
          scattered.push(
            (rand1 - 0.5) * 7.5,
            (rand2 - 0.5) * 6.5,
            (rand3 - 0.5) * 5.0 + 1.5
          );

          lumas.push(Math.min(1, finalLuma * 1.18));
          seeds.push(rand1);
        }
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
      );
      geometry.setAttribute(
        "aScatter",
        new THREE.Float32BufferAttribute(scattered, 3)
      );
      geometry.setAttribute(
        "aLuma",
        new THREE.Float32BufferAttribute(lumas, 1)
      );
      geometry.setAttribute(
        "aSeed",
        new THREE.Float32BufferAttribute(seeds, 1)
      );

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          attribute vec3 aScatter;
          attribute float aLuma;
          attribute float aSeed;

          uniform float uTime;
          uniform float uAssemble;
          uniform float uPixelRatio;
          uniform vec2 uHover;
          uniform float uHoverStrength;
          uniform vec2 uRippleOrigin;
          uniform float uRippleAge;

          varying float vAlpha;

          void main() {
            float ease = 1.0 - pow(1.0 - uAssemble, 3.0);
            vec3 pos = mix(aScatter, position, ease);

            // Subtle organic breathing
            pos.z += sin(uTime * 0.9 + aSeed * 6.2831) * 0.018 * ease;

            // Cursor halo displacement with gentle wobble
            float dHover = distance(pos.xy, uHover);
            float haloRadius = 0.72;
            float halo = smoothstep(haloRadius, 0.0, dHover) * uHoverStrength;
            vec2 dirHover = normalize(pos.xy - uHover + vec2(0.0001));
            float wobble = 1.0 + sin(uTime * 10.0 - dHover * 8.0) * 0.18;
            pos.xy += dirHover * halo * 0.22 * wobble;
            pos.z += halo * 0.28;

            // Click shockwave ripple
            float rippleBoost = 0.0;
            if (uRippleAge >= 0.0 && uRippleAge < 1.8) {
              float dRip = distance(pos.xy, uRippleOrigin);
              float waveFront = uRippleAge * 2.4;
              float band = exp(-pow((dRip - waveFront) * 4.5, 2.0));
              float decay = 1.0 - (uRippleAge / 1.8);
              pos.z += band * 0.42 * decay;
              pos.xy += normalize(pos.xy - uRippleOrigin + vec2(0.0001)) * band * 0.08 * decay;
              rippleBoost = band * decay * 0.6;
            }

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;

            float baseSize = mix(1.4, 3.2, aLuma) * uPixelRatio;
            gl_PointSize = baseSize * (4.6 / max(1.0, -mvPosition.z)) * (1.0 + halo * 0.35);

            vAlpha = clamp(aLuma * (0.55 + 0.45 * ease) + halo * 0.25 + rippleBoost, 0.0, 1.0);
          }
        `,
        fragmentShader: `
          varying float vAlpha;
          void main() {
            float d = distance(gl_PointCoord, vec2(0.5));
            if (d > 0.5) discard;
            float soft = smoothstep(0.5, 0.08, d);
            gl_FragColor = vec4(vec3(0.97), soft * vAlpha);
          }
        `,
      });

      pointsMesh = new THREE.Points(geometry, material);
      scene.add(pointsMesh);
    };

    img.onerror = () => {
      if (!disposed) setFallbackMode(true);
    };

    const toWorldXY = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      pointerTarget.set(nx, ny);
      hoverWorld.set(nx * 2.1, ny * 1.75);
      hoverStrength = 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      toWorldXY(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      pointerTarget.set(0, 0);
      hoverStrength = 0;
    };

    const handleClick = (e: MouseEvent) => {
      toWorldXY(e.clientX, e.clientY);
      rippleOrigin.copy(hoverWorld);
      rippleStart = performance.now() * 0.001;
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);
    container.addEventListener("click", handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight * 0.78;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const startTime = performance.now() * 0.001;
    const animate = () => {
      if (disposed) return;
      animationId = window.requestAnimationFrame(animate);

      const now = performance.now() * 0.001;
      const elapsed = now - startTime;

      uniforms.uTime.value = elapsed;
      uniforms.uAssemble.value = Math.min(1, elapsed / 1.5);

      pointerCurrent.lerp(pointerTarget, 0.06);
      uniforms.uHover.value.lerp(hoverWorld, 0.14);
      uniforms.uHoverStrength.value +=
        (hoverStrength - uniforms.uHoverStrength.value) * 0.08;

      if (rippleStart > 0) {
        const age = now - rippleStart;
        uniforms.uRippleOrigin.value.copy(rippleOrigin);
        uniforms.uRippleAge.value = age < 1.8 ? age : -1;
      }

      if (pointsMesh) {
        pointsMesh.rotation.y = pointerCurrent.x * 0.24;
        pointsMesh.rotation.x = -pointerCurrent.y * 0.14;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      container.removeEventListener("click", handleClick);
      if (pointsMesh) {
        pointsMesh.geometry.dispose();
        (pointsMesh.material as THREE.Material).dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [imageSrc, fallbackMode]);

  if (fallbackMode) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
        <img
          src={imageSrc}
          alt={alt}
          className="h-full max-h-[540px] w-auto object-cover object-[50%_70%] grayscale contrast-125 opacity-90"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={alt}
      className="h-full w-full cursor-crosshair select-none"
    />
  );
}
