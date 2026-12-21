"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { vertexShader, fragmentShader } from "./heroShader";

interface HeroCanvasProps {
  className?: string;
}

/**
 * Canvas WebGL da assinatura "Tinta Viva".
 * Implementação vanilla com Three.js — sem R3F — para controlar o loop de
 * renderização, o ajuste de DPR e a pausa por visibilidade.
 */
export default function HeroCanvas({ className }: HeroCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0xf3efe6, 1);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uRes: { value: new THREE.Vector2(1, 1) },
      uScroll: { value: 0 },
      uIntensity: { value: reduce ? 0.28 : 1 },
      uPaper: { value: new THREE.Color(0xf3efe6) },
      uInk: { value: new THREE.Color(0x1b1a18) },
      uBlue: { value: new THREE.Color(0x1212ff) },
      uPink: { value: new THREE.Color(0xff9fb0) },
      uOrange: { value: new THREE.Color(0xff4d00) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const targetMouse = { x: 0, y: 0 };
    const smoothMouse = { x: 0, y: 0 };
    let scrollSmooth = 0;
    let scrollTarget = 0;

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      const buf = renderer.getDrawingBufferSize(new THREE.Vector2());
      uniforms.uRes.value.set(buf.x, buf.y);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const onPointer = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const onScroll = () => {
      const rect = host.getBoundingClientRect();
      const total = rect.height || window.innerHeight;
      scrollTarget = Math.min(1, Math.max(0, -rect.top / total));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;
    let running = true;

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!running) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!visible) return;

      uniforms.uTime.value += reduce ? dt * 0.18 : dt;

      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.055;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.055;
      uniforms.uMouse.value.set(smoothMouse.x, smoothMouse.y);

      scrollSmooth += (scrollTarget - scrollSmooth) * 0.09;
      uniforms.uScroll.value = scrollSmooth;

      renderer.render(scene, camera);
    };
    loop();

    const onVisibility = () => {
      running = document.visibilityState === "visible";
      if (running) clock.getDelta();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      ro.disconnect();
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (failed) {
    return <div className={`hero-canvas hero-canvas--fallback ${className ?? ""}`} aria-hidden="true" />;
  }

  return <div ref={hostRef} className={`hero-canvas ${className ?? ""}`} aria-hidden="true" />;
}
