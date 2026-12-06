"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ServicesWheelFlat from "./ServicesWheel";

/**
 * Services hero graphic in real 3D (three.js): seven extruded hexagon cells on a ring, one per service.
 * The ring turns by itself; the cell that reaches the marker at the top is the active (amber) one.
 * Hover or focus a number to pause and show that service; click to open its page.
 */

const SERVICES = [
  { title: "Web Application Development", text: "Scalable web products, architected from the ground up with no templates.", href: "/services/web-application-development" },
  { title: "Backend Systems", text: "APIs, databases and the systems that power your product behind the scenes.", href: "/services/backend-system-development" },
  { title: "E-Commerce Solutions", text: "Conversion-focused stores built for speed, mobile performance and sales.", href: "/services/ecommerce-solutions" },
  { title: "WordPress Solutions", text: "Bespoke themes and plugins. Clean code, zero bloat, lightweight setups.", href: "/services/wordpress-solutions" },
  { title: "Website Enhancements & Integrations", text: "Upgrades and integrations that make the site you already have work harder.", href: "/services/website-enhancements-integrations" },
  { title: "Graphic Design", text: "Brand identities, UI/UX and visual systems that stay consistent everywhere.", href: "/services/graphic-design" },
  { title: "SEO & Optimization", text: "Entity-based SEO and technical optimization for long-term visibility.", href: "/services/seo-optimization" },
];

const N = SERVICES.length;
const STEP = (Math.PI * 2) / N;
const AMBER = 0xf4af00;
const COLORS = [0x161616, 0xffd25a, 0x050505, 0xf4af00, 0x2b2b2b];
const RING = 2.75;
const SECONDS_PER_SERVICE = 4.6;
const DWELL = 0.55;

export default function ServicesWheel3D() {
  const [hover, setHover] = useState<number | null>(null);
  const [auto, setAuto] = useState(0);
  const [failed, setFailed] = useState(false);
  const active = hover ?? auto;

  const mount = useRef<HTMLDivElement>(null);
  const nodeEls = useRef<(HTMLAnchorElement | null)[]>([]);
  const live = useRef({ hover: null as number | null, auto: 0 });
  live.current.hover = hover;
  live.current.auto = auto;

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      let THREE: any;
      try {
        THREE = await import("three");
      } catch {
        if (!disposed) setFailed(true);
        return;
      }
      if (disposed) return;

      let renderer: any;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setFailed(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      const canvas: HTMLCanvasElement = renderer.domElement;
      canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
      host.prepend(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
      camera.position.set(0, 0, 19.5);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x9a9a9a, 1.0));
      const sun = new THREE.DirectionalLight(0xffffff, 2.6);
      sun.position.set(-4, 7, 9);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.camera.left = -7;
      sun.shadow.camera.right = 7;
      sun.shadow.camera.top = 7;
      sun.shadow.camera.bottom = -7;
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 30;
      sun.shadow.bias = -0.0004;
      sun.shadow.radius = 5;
      scene.add(sun);

      const tilt = new THREE.Group();
      tilt.rotation.x = -0.14;
      tilt.rotation.y = -0.16;
      scene.add(tilt);

      // --- plate
      const plateMat = new THREE.MeshStandardMaterial({ color: 0xf1f1ee, roughness: 0.85, metalness: 0 });
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 0.32, 96), plateMat);
      plate.rotation.x = Math.PI / 2;
      plate.position.z = -0.17;
      plate.receiveShadow = true;
      tilt.add(plate);
      const lipMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
      const lip = new THREE.Mesh(new THREE.TorusGeometry(4.62, 0.07, 16, 120), lipMat);
      lip.position.z = 0.01;
      tilt.add(lip);

      // --- wheel
      const wheel = new THREE.Group();
      tilt.add(wheel);

      const shape = new THREE.Shape();
      {
        const t = 0.24;
        const v = Array.from({ length: 6 }, (_, k) => {
          const a = Math.PI / 2 + (Math.PI / 3) * k;
          return [Math.cos(a), Math.sin(a)];
        });
        v.forEach((p, k) => {
          const prev = v[(k + 5) % 6];
          const next = v[(k + 1) % 6];
          const p1 = [p[0] + (prev[0] - p[0]) * t, p[1] + (prev[1] - p[1]) * t];
          const p2 = [p[0] + (next[0] - p[0]) * t, p[1] + (next[1] - p[1]) * t];
          if (k === 0) shape.moveTo(p1[0], p1[1]);
          else shape.lineTo(p1[0], p1[1]);
          shape.quadraticCurveTo(p[0], p[1], p2[0], p2[1]);
        });
        shape.closePath();
      }
      const cellGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.42,
        bevelEnabled: true,
        bevelThickness: 0.09,
        bevelSize: 0.09,
        bevelSegments: 5,
        curveSegments: 10,
      });
      cellGeo.translate(0, 0, 0.0);

      const cells: any[] = [];
      const anchors: any[] = [];
      const color = new THREE.Color();
      for (let i = 0; i < N; i++) {
        const th = Math.PI / 2 - i * STEP;
        const mat = new THREE.MeshPhysicalMaterial({
          color: COLORS[i % COLORS.length],
          roughness: 0.38,
          metalness: 0.05,
          clearcoat: 0.7,
          clearcoatRoughness: 0.25,
        });
        const mesh = new THREE.Mesh(cellGeo, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.position.set(RING * Math.cos(th), RING * Math.sin(th), 0.04);
        mesh.userData = { lift: 0, scale: 1, color: new THREE.Color(COLORS[i % COLORS.length]) };
        wheel.add(mesh);
        cells.push(mesh);

        const anchor = new THREE.Object3D();
        anchor.position.set(4.0 * Math.cos(th), 4.0 * Math.sin(th), 0.25);
        wheel.add(anchor);
        anchors.push(anchor);
      }

      // --- hub with text on top
      const hubMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 1.78, 0.5, 72), hubMat);
      hub.rotation.x = Math.PI / 2;
      hub.position.z = 0.25;
      hub.castShadow = true;
      hub.receiveShadow = true;
      tilt.add(hub);

      const tex = document.createElement("canvas");
      tex.width = tex.height = 1024;
      const ctx = tex.getContext("2d")!;
      const texture = new THREE.CanvasTexture(tex);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      const face = new THREE.Mesh(
        new THREE.CircleGeometry(1.74, 72),
        new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false })
      );
      face.position.z = 0.505;
      tilt.add(face);

      const wrap = (text: string, maxW: number) => {
        const words = text.split(" ");
        const lines: string[] = [];
        let line = "";
        for (const w of words) {
          const test = line ? `${line} ${w}` : w;
          if (ctx.measureText(test).width > maxW && line) {
            lines.push(line);
            line = w;
          } else line = test;
        }
        if (line) lines.push(line);
        return lines;
      };
      const drawHub = (idx: number, dark: boolean) => {
        const s = SERVICES[idx];
        const font = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
        ctx.clearRect(0, 0, 1024, 1024);
        ctx.fillStyle = dark ? "#ffffff" : "#161616";
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        ctx.font = `700 104px ${font}`;
        const t = wrap(s.title, 700);
        ctx.font = `400 60px ${font}`;
        const d = wrap(s.text, 700);
        const total = t.length * 116 + 28 + d.length * 74;
        let y = 512 - total / 2 + 92;
        ctx.font = `700 104px ${font}`;
        t.forEach((l) => {
          ctx.fillText(l, 512, y);
          y += 116;
        });
        y += 12;
        ctx.globalAlpha = 0.78;
        ctx.font = `400 60px ${font}`;
        d.forEach((l) => {
          ctx.fillText(l, 512, y);
          y += 74;
        });
        ctx.globalAlpha = 1;
        texture.needsUpdate = true;
      };

      // --- marker
      const marker = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.5, 4),
        new THREE.MeshStandardMaterial({ color: AMBER, roughness: 0.35 })
      );
      marker.rotation.z = Math.PI;
      marker.position.set(0, 5.1, 0.7);
      marker.castShadow = true;
      tilt.add(marker);

      // --- sizing
      const resize = () => {
        const w = host.clientWidth || 1;
        const h = host.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      // --- pointer parallax
      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      const onLeave = () => {
        mouse.tx = 0;
        mouse.ty = 0;
      };
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let dark = document.documentElement.getAttribute("data-bs-theme") === "dark";
      let shownIdx = -1;
      let lastActive = -1;
      let popStart = 0;
      let spin = 0;
      let clock = 0;
      let last = performance.now();
      let raf = 0;
      const v3 = new THREE.Vector3();

      const applyTheme = () => {
        plateMat.color.set(dark ? 0x1b1b1b : 0xf1f1ee);
        lipMat.color.set(dark ? 0x2a2a2a : 0xffffff);
        hubMat.color.set(dark ? 0x242424 : 0xffffff);
        shownIdx = -1;
      };
      applyTheme();
      const mo = new MutationObserver(() => {
        const d = document.documentElement.getAttribute("data-bs-theme") === "dark";
        if (d !== dark) {
          dark = d;
          applyTheme();
        }
      });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-bs-theme"] });

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        const { hover: hv, auto: au } = live.current;

        if (hv === null && !reduced) {
          clock += dt;
          const p = clock / SECONDS_PER_SERVICE;
          const k = Math.floor(p);
          const f = p - k;
          const m = f < DWELL ? 0 : (f - DWELL) / (1 - DWELL);
          spin = (k + m * m * (3 - 2 * m)) * STEP;
          const idx = ((Math.round(spin / STEP) % N) + N) % N;
          if (idx !== au) setAuto(idx);
        }
        wheel.rotation.z = spin;

        const act = hv ?? au;
        if (act !== lastActive) {
          lastActive = act;
          popStart = now;
        }
        const t = (now - popStart) / 1000;
        const pop = 0.2 * Math.exp(-5 * t) * Math.cos(9 * t);
        cells.forEach((c, i) => {
          const on = i === act;
          c.userData.lift += ((on ? 0.34 : 0) - c.userData.lift) * Math.min(1, dt * 9);
          c.userData.scale += ((on ? 1.12 : 1) - c.userData.scale) * Math.min(1, dt * 9);
          const s = c.userData.scale + (on ? pop : 0);
          c.scale.set(s, s, 1 + c.userData.lift * 0.4);
          c.position.z = 0.04 + c.userData.lift;
          const base = COLORS[(i + au) % COLORS.length];
          color.set(on ? AMBER : base);
          c.material.color.lerp(color, Math.min(1, dt * 8));
        });

        if (shownIdx !== act) {
          shownIdx = act;
          drawHub(act, dark);
        }

        mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4);
        mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4);
        tilt.rotation.x = -0.14 + mouse.y * 0.1;
        tilt.rotation.y = -0.16 + mouse.x * 0.16;

        renderer.render(scene, camera);

        // place the clickable numbers over their 3D anchors
        scene.updateMatrixWorld();
        anchors.forEach((a, i) => {
          const el = nodeEls.current[i];
          if (!el) return;
          a.getWorldPosition(v3);
          v3.project(camera);
          el.style.left = `${(v3.x * 0.5 + 0.5) * 100}%`;
          el.style.top = `${(-v3.y * 0.5 + 0.5) * 100}%`;
        });
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        mo.disconnect();
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerleave", onLeave);
        cellGeo.dispose();
        cells.forEach((c) => c.material.dispose());
        plate.geometry.dispose();
        plateMat.dispose();
        lip.geometry.dispose();
        lipMat.dispose();
        hub.geometry.dispose();
        hubMat.dispose();
        face.geometry.dispose();
        face.material.dispose();
        texture.dispose();
        marker.geometry.dispose();
        marker.material.dispose();
        renderer.dispose();
        canvas.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  if (failed) return <ServicesWheelFlat />;

  return (
    <div className="sw3d" ref={mount}>
      <style>{`
        .sw3d { position: relative; width: 100%; max-width: 660px; aspect-ratio: 1; margin: 0 auto; }
        .sw3d canvas { filter: drop-shadow(0 26px 24px rgba(0,0,0,.16)); }
        [data-bs-theme="dark"] .sw3d canvas { filter: drop-shadow(0 26px 24px rgba(0,0,0,.5)); }
        .sw3d__node {
          position: absolute; width: 8%; aspect-ratio: 1; transform: translate(-50%, -50%);
          display: flex; align-items: center; justify-content: center; border-radius: 50%;
          background: #fff; color: #161616; font-weight: 700; font-size: clamp(.7rem, 1.7vw, 1rem); text-decoration: none;
          box-shadow: 0 2px 0 rgba(0,0,0,.12), 0 10px 16px -4px rgba(0,0,0,.35);
          transition: transform .2s ease, background .2s ease;
        }
        [data-bs-theme="dark"] .sw3d__node { background: #242424; color: #fff; }
        .sw3d__node:hover, .sw3d__node:focus-visible, .sw3d__node.is-on { transform: translate(-50%, -50%) scale(1.16); background: #F4AF00; color: #161616; outline: none; }
        .sw3d__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
      `}</style>

      {SERVICES.map((s, i) => (
        <Link
          key={s.href}
          href={s.href}
          ref={(el) => {
            nodeEls.current[i] = el;
          }}
          className={`sw3d__node${active === i ? " is-on" : ""}`}
          style={{ left: "50%", top: "50%" }}
          aria-label={s.title}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(null)}
          onFocus={() => setHover(i)}
          onBlur={() => setHover(null)}
        >
          {i + 1}
        </Link>
      ))}
      <span className="sw3d__sr" aria-live="polite">
        {SERVICES[active].title}. {SERVICES[active].text}
      </span>
    </div>
  );
}
