"use client";

import { useEffect, useRef, useState } from "react";
import type * as THREE_NS from "three";
import { Mascot } from "@/components/site/mascot";

/**
 * Groby 3D — the BACK2GROW robot dinosaur, rendered live with three.js.
 *
 * Built from primitives with physically based materials (gunmetal shell, chrome trims,
 * glass visor with a green nebula behind it, glowing pill eyes), lit by a studio
 * environment map plus green/mint rim lights.
 *
 * Behaviour: floats and breathes, blinks (sometimes twice), waves on entry, tail sways,
 * head and eyes follow the pointer; with no pointer it glances around on its own.
 * Falls back to the flat SVG mascot when WebGL is unavailable.
 * Under prefers-reduced-motion it renders a single still frame.
 */

type T = typeof THREE_NS;

const LIME = 0x6ee827;
const MINT = 0x00cd92;

export function Mascot3D({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    // Don't compete with the first paint: wait for the page to finish loading and the
    // main thread to go idle, then pull in three.js. A still poster covers the gap.
    const whenIdle = () =>
      new Promise<void>((resolve) => {
        const idle = () =>
          "requestIdleCallback" in window
            ? (window as Window & { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback(() => resolve(), { timeout: 1500 })
            : setTimeout(resolve, 300);
        if (document.readyState === "complete") idle();
        else window.addEventListener("load", () => idle(), { once: true });
      });

    (async () => {
      await whenIdle();
      if (disposed) return;
      let THREE: T;
      try {
        THREE = await import("three");
      } catch {
        setFailed(true);
        return;
      }
      if (disposed) return;

      let renderer: THREE_NS.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setFailed(true);
        return;
      }

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Lighter rendering on modest phones/laptops
      const nav = navigator as Navigator & { deviceMemory?: number };
      const lowEnd = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowEnd ? 1.25 : 2));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.style.position = "absolute";
      renderer.domElement.style.inset = "0";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      // Virtual photo studio: dark cyclorama + softboxes => crisp product-shot reflections
      const envScene = new THREE.Scene();
      const envGeos: THREE_NS.BufferGeometry[] = [];
      const envMats: THREE_NS.Material[] = [];
      const cyc = new THREE.SphereGeometry(20, 32, 16);
      const cycMat = new THREE.MeshBasicMaterial({ color: 0x2c3030, side: THREE.BackSide });
      envGeos.push(cyc);
      envMats.push(cycMat);
      envScene.add(new THREE.Mesh(cyc, cycMat));
      const softbox = (w: number, h: number, x: number, y: number, z: number, color: number, power: number) => {
        const g = new THREE.PlaneGeometry(w, h);
        const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide });
        envGeos.push(g);
        envMats.push(m);
        const mesh = new THREE.Mesh(g, m);
        mesh.position.set(x, y, z);
        mesh.lookAt(0, 0, 0);
        envScene.add(mesh);
      };
      softbox(12, 3, 0, 9, 3, 0xffffff, 6); // overhead strip
      softbox(4, 10, -9, 1, 4, 0xffffff, 4); // key, left
      softbox(3, 9, 9, 0, 1, 0xdfffd6, 2); // fill, right
      softbox(5, 5, -2, 3, -10, 0x00cd92, 1.6); // mint rim behind
      softbox(14, 2.5, 0, -8, 5, 0x6ee827, 0.7); // green floor bounce
      const envTex = pmrem.fromScene(envScene, 0.02).texture;
      envGeos.forEach((g) => g.dispose());
      envMats.forEach((m) => m.dispose());
      scene.environment = envTex;
      scene.environmentIntensity = 1.25;

      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
      camera.position.set(0, -0.1, 10.4);
      camera.lookAt(0, -0.2, 0);

      // ---------- lights ----------
      const key = new THREE.DirectionalLight(0xffffff, 2.1);
      key.position.set(3, 4.5, 6);
      scene.add(key);
      const rimL = new THREE.DirectionalLight(LIME, 4.2);
      rimL.position.set(-5, 2.5, -3.5);
      scene.add(rimL);
      const rimR = new THREE.DirectionalLight(MINT, 3.2);
      rimR.position.set(5, -0.5, -3);
      scene.add(rimR);
      const fill = new THREE.DirectionalLight(0xbfffb0, 0.5);
      fill.position.set(0, -4, 4);
      scene.add(fill);

      // ---------- textures (drawn in code) ----------
      const disposables: { dispose: () => void }[] = [envTex, pmrem];

      const canvasTex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
        const cv = document.createElement("canvas");
        cv.width = w;
        cv.height = h;
        const ctx = cv.getContext("2d")!;
        draw(ctx);
        const tex = new THREE.CanvasTexture(cv);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        disposables.push(tex);
        return tex;
      };

      // Nebula behind the visor glass
      const nebula = canvasTex(1024, 512, (c) => {
        c.fillStyle = "#020805";
        c.fillRect(0, 0, 1024, 512);
        const blob = (x: number, y: number, r: number, col: string) => {
          const g = c.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, col);
          g.addColorStop(1, "rgba(0,0,0,0)");
          c.fillStyle = g;
          c.fillRect(0, 0, 1024, 512);
        };
        blob(380, 180, 260, "rgba(110,232,39,0.55)");
        blob(640, 320, 300, "rgba(0,205,146,0.50)");
        blob(520, 120, 160, "rgba(190,255,176,0.35)");
        blob(250, 360, 220, "rgba(20,90,40,0.6)");
        blob(800, 160, 200, "rgba(177,241,0,0.25)");
        // dark wisps
        for (let i = 0; i < 14; i++) {
          blob(Math.random() * 1024, Math.random() * 512, 60 + Math.random() * 120, "rgba(0,8,4,0.55)");
        }
        // stars
        for (let i = 0; i < 260; i++) {
          const r = Math.random() < 0.9 ? Math.random() * 1.2 + 0.3 : Math.random() * 2.2 + 1;
          c.fillStyle = `rgba(235,255,230,${0.35 + Math.random() * 0.65})`;
          c.beginPath();
          c.arc(Math.random() * 1024, Math.random() * 512, r, 0, Math.PI * 2);
          c.fill();
        }
      });

      // Soft radial sprite (glows + contact shadow)
      const radial = (inner: string, outer: string) =>
        canvasTex(256, 256, (c) => {
          const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
          g.addColorStop(0, inner);
          g.addColorStop(1, outer);
          c.fillStyle = g;
          c.fillRect(0, 0, 256, 256);
        });

      // Brushed-metal micro texture for the shell roughness
      const brushed = canvasTex(512, 512, (c) => {
        c.fillStyle = "#808080";
        c.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 2400; i++) {
          const v = 100 + Math.random() * 80;
          c.strokeStyle = `rgba(${v},${v},${v},0.35)`;
          c.beginPath();
          const y = Math.random() * 512;
          c.moveTo(0, y);
          c.lineTo(512, y + (Math.random() - 0.5) * 4);
          c.stroke();
        }
      });
      brushed.colorSpace = THREE.NoColorSpace;
      brushed.wrapS = brushed.wrapT = THREE.RepeatWrapping;
      brushed.repeat.set(2, 1);

      // Panel seams + rivets (bump map in the sphere's UV space)
      const panels = canvasTex(1024, 512, (c) => {
        c.fillStyle = "#808080";
        c.fillRect(0, 0, 1024, 512);
        c.strokeStyle = "#3c3c3c";
        c.lineWidth = 3;
        [150, 360].forEach((y) => {
          c.beginPath();
          c.moveTo(0, y);
          c.lineTo(1024, y);
          c.stroke();
        });
        for (let x = 0; x < 1024; x += 128) {
          c.beginPath();
          c.moveTo(x + 64, 150);
          c.lineTo(x + 64, 360);
          c.stroke();
        }
        c.fillStyle = "#b4b4b4";
        for (let x = 20; x < 1024; x += 64) {
          [138, 162, 348, 372].forEach((y) => {
            c.beginPath();
            c.arc(x, y, 3.2, 0, Math.PI * 2);
            c.fill();
          });
        }
      });
      panels.colorSpace = THREE.NoColorSpace;

      // Carbon-fiber twill for the crown band
      const carbon = canvasTex(64, 64, (c) => {
        c.fillStyle = "#101112";
        c.fillRect(0, 0, 64, 64);
        for (let y = 0; y < 64; y += 8) {
          for (let x = 0; x < 64; x += 8) {
            const odd = ((x + y) / 8) % 2 === 0;
            const g = c.createLinearGradient(x, y, odd ? x + 8 : x, odd ? y : y + 8);
            g.addColorStop(0, "#1a1c1e");
            g.addColorStop(0.5, "#3a3e42");
            g.addColorStop(1, "#141516");
            c.fillStyle = g;
            c.fillRect(x + 0.5, y + 0.5, 7, 7);
          }
        }
      });
      carbon.wrapS = carbon.wrapT = THREE.RepeatWrapping;
      carbon.repeat.set(36, 3);

      // ---------- materials ----------
      const mat = <M extends THREE_NS.Material>(m: M) => {
        disposables.push(m);
        return m;
      };
      const shell = mat(
        new THREE.MeshPhysicalMaterial({
          color: 0x3a3f42,
          metalness: 0.85,
          roughness: 0.34,
          roughnessMap: brushed,
          bumpMap: panels,
          bumpScale: 0.6,
          clearcoat: 1,
          clearcoatRoughness: 0.12,
          envMapIntensity: 1.1,
        }),
      );
      const shellDark = mat(
        new THREE.MeshPhysicalMaterial({ color: 0x15181a, metalness: 0.7, roughness: 0.45, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
      );
      const chrome = mat(new THREE.MeshPhysicalMaterial({ color: 0xd9dde0, metalness: 1, roughness: 0.14, envMapIntensity: 1.6 }));
      const visorMat = mat(
        new THREE.MeshPhysicalMaterial({
          color: 0x000000,
          emissive: 0xffffff,
          emissiveMap: nebula,
          emissiveIntensity: 1.15,
          metalness: 0,
          roughness: 0.25,
        }),
      );
      const glass = mat(
        new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          metalness: 0,
          roughness: 0.03,
          transparent: true,
          opacity: 0.2,
          clearcoat: 1,
          clearcoatRoughness: 0,
          iridescence: 0.9,
          iridescenceIOR: 1.35,
          iridescenceThicknessMinimum: 120,
          iridescenceThicknessMaximum: 420,
          envMapIntensity: 2.4,
          depthWrite: false,
        }),
      );
      const neonLime = mat(new THREE.MeshBasicMaterial({ color: new THREE.Color(LIME).multiplyScalar(1.6), toneMapped: false }));
      const eyeMat = mat(new THREE.MeshBasicMaterial({ color: new THREE.Color(0xf2fff0).multiplyScalar(3), toneMapped: false }));
      const carbonMat = mat(
        new THREE.MeshPhysicalMaterial({ map: carbon, color: 0xffffff, metalness: 0.35, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.06 }),
      );
      const eyeRimMat = mat(new THREE.MeshBasicMaterial({ color: new THREE.Color(LIME).multiplyScalar(2.2), toneMapped: false }));
      const crestMat = mat(
        new THREE.MeshPhysicalMaterial({
          color: LIME,
          emissive: LIME,
          emissiveIntensity: 0.35,
          metalness: 0.1,
          roughness: 0.25,
          clearcoat: 1,
          clearcoatRoughness: 0.05,
          sheen: 0.6,
          sheenColor: new THREE.Color(0xbeffb0),
        }),
      );

      const geo = <G extends THREE_NS.BufferGeometry>(g: G) => {
        disposables.push(g);
        return g;
      };

      // ---------- rig ----------
      const root = new THREE.Group();
      root.rotation.y = -0.38; // three-quarter pose shows crest + tail
      scene.add(root);
      const floatG = new THREE.Group();
      root.add(floatG);

      // contact shadow
      const shadow = new THREE.Mesh(
        geo(new THREE.PlaneGeometry(3.6, 1.1)),
        mat(new THREE.MeshBasicMaterial({ map: radial("rgba(0,0,0,0.7)", "rgba(0,0,0,0)"), transparent: true, depthWrite: false })),
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(0, -2.78, 0.1);
      root.add(shadow);


      // ---- head ----
      const headPivot = new THREE.Group();
      headPivot.position.set(0, 0.05, 0);
      floatG.add(headPivot);
      const head = new THREE.Group();
      head.position.set(0, 0.8, 0);
      head.scale.setScalar(1.12);
      headPivot.add(head);

      const S = new THREE.Vector3(1.12, 0.96, 1.0); // head shell scale
      const shellMesh = new THREE.Mesh(geo(new THREE.SphereGeometry(1, 128, 96)), shell);
      shellMesh.scale.copy(S);
      head.add(shellMesh);

      // front bands (layered partial spheres): neon strip < chrome frame < visor < glass
      const W = 2.25; // horizontal span (radians)
      const T0 = 0.31 * Math.PI; // top of visor (from north pole)
      const TL = 0.4 * Math.PI; // vertical span
      const band = (grow: number, radius: number, m: THREE_NS.Material) => {
        const g = geo(new THREE.SphereGeometry(1, 128, 64, Math.PI / 2 - (W + grow) / 2, W + grow, T0 - grow / 2, TL + grow));
        const mesh = new THREE.Mesh(g, m);
        mesh.scale.copy(S).multiplyScalar(radius);
        head.add(mesh);
        return mesh;
      };
      band(0.3, 1.018, neonLime);
      band(0.2, 1.03, chrome);
      band(0, 1.042, visorMat);
      band(0, 1.06, glass);

      // eyes: pills living on the visor surface
      const eyeGeo = geo(new THREE.CapsuleGeometry(0.115, 0.3, 8, 24));
      const eyes = [-1, 1].map(() => {
        const e = new THREE.Mesh(eyeGeo, eyeMat);
        head.add(e);
        return e;
      });
      // lime halo ring behind each white eye core (reads like a real LED)
      const eyeRims = eyes.map(() => {
        const r = new THREE.Mesh(eyeGeo, eyeRimMat);
        head.add(r);
        return r;
      });
      const eyeGlowMat = mat(
        new THREE.SpriteMaterial({ map: radial("rgba(170,255,140,0.95)", "rgba(110,232,39,0)"), transparent: true, depthWrite: false }),
      );
      const eyeGlows = eyes.map(() => {
        const s = new THREE.Sprite(eyeGlowMat);
        s.scale.set(0.6, 0.8, 1);
        head.add(s);
        return s;
      });
      const onSurface = (phi: number, theta: number, r: number) =>
        new THREE.Vector3(-Math.cos(phi) * Math.sin(theta) * S.x * r, Math.cos(theta) * S.y * r, Math.sin(phi) * Math.sin(theta) * S.z * r);

      // crest plates along the head's midline (dino!)
      const crestGeo = geo(new THREE.SphereGeometry(1, 48, 32));
      const crest = [
        { t: 0.12, s: 0.3 },
        { t: -0.3, s: 0.42 },
        { t: -0.72, s: 0.38 },
        { t: -1.1, s: 0.28 },
      ].map(({ t, s }) => {
        const p = new THREE.Vector3(0, Math.cos(t) * S.y, Math.sin(t) * S.z);
        const n = p.clone().normalize();
        const m = new THREE.Mesh(crestGeo, crestMat);
        m.scale.set(0.085, s, s * 0.7);
        m.position.copy(p.multiplyScalar(0.98));
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
        head.add(m);
        return m;
      });

      // carbon-fiber crown band with chrome edges (helmet look)
      const crown = new THREE.Mesh(geo(new THREE.SphereGeometry(1, 128, 24, 0, Math.PI * 2, 0.2 * Math.PI, 0.075 * Math.PI)), carbonMat);
      crown.scale.copy(S).multiplyScalar(1.012);
      head.add(crown);
      [0.2, 0.275].forEach((th) => {
        const edge = new THREE.Mesh(geo(new THREE.TorusGeometry(Math.sin(th * Math.PI), 0.012, 8, 128)), chrome);
        edge.rotation.x = Math.PI / 2;
        edge.position.y = Math.cos(th * Math.PI) * S.y * 1.014;
        edge.scale.set(S.x * 1.014, S.z * 1.014, 1);
        head.add(edge);
      });

      // chin module: chrome ring, vents and two small headlights
      const chinY = -0.62;
      const chinR = Math.sqrt(1 - (chinY / S.y) ** 2);
      const chin = new THREE.Mesh(geo(new THREE.TorusGeometry(chinR, 0.045, 16, 128)), chrome);
      chin.rotation.x = Math.PI / 2;
      chin.position.y = chinY;
      chin.scale.set(S.x * 1.02, S.z * 1.02, 1);
      head.add(chin);
      const alongNormal = (m: THREE_NS.Object3D, x: number, y: number, push: number) => {
        const z = Math.sqrt(Math.max(0, 1 - (x / S.x) ** 2 - (y / S.y) ** 2)) * S.z;
        const n = new THREE.Vector3(x / (S.x * S.x), y / (S.y * S.y), z / (S.z * S.z)).normalize();
        m.position.set(x, y, z).addScaledVector(n, push);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
        head.add(m);
      };
      const lampGeo = geo(new THREE.CylinderGeometry(0.075, 0.085, 0.05, 32));
      lampGeo.rotateX(Math.PI / 2);
      const lensGeo = geo(new THREE.CircleGeometry(0.055, 32));
      for (const side of [-1, 1]) {
        alongNormal(new THREE.Mesh(lampGeo, chrome), side * 0.56, -0.66, 0.0);
        alongNormal(new THREE.Mesh(lensGeo, eyeRimMat), side * 0.56, -0.66, 0.028);
      }
      const ventGeo = geo(new THREE.CapsuleGeometry(0.018, 0.16, 4, 12));
      ventGeo.rotateZ(Math.PI / 2);
      [-0.69, -0.75].forEach((vy) => alongNormal(new THREE.Mesh(ventGeo, shellDark), 0, vy, 0.0));

      // side "ear" modules
      for (const side of [-1, 1]) {
        const pod = new THREE.Group();
        pod.position.set(side * 1.08, 0.02, -0.05);
        pod.rotation.z = (side * Math.PI) / 2;
        const body = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.27, 0.3, 0.2, 64)), chrome);
        const cap = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.19, 0.19, 0.22, 64)), shellDark);
        const ring = new THREE.Mesh(geo(new THREE.TorusGeometry(0.2, 0.022, 16, 64)), neonLime);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = side > 0 ? -0.11 : 0.11;
        pod.add(body, cap, ring);
        head.add(pod);
      }

      // smile on the visor, under the eyes
      const smileCurve = new THREE.CatmullRomCurve3(
        [-0.2, -0.1, 0, 0.1, 0.2].map((u) => {
          const phi = Math.PI / 2 - u * 1.1;
          const theta = Math.PI / 2 + 0.3 + Math.abs(u) ** 2 * -1.6;
          return onSurface(phi, theta, 1.07);
        }),
      );
      const smile = new THREE.Mesh(geo(new THREE.TubeGeometry(smileCurve, 40, 0.024, 12)), eyeMat);
      head.add(smile);

      // antenna
      const antenna = new THREE.Group();
      antenna.position.set(0.42, 0.86, -0.15);
      antenna.rotation.z = -0.35;
      const stalk = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.025, 0.035, 0.42, 16)), chrome);
      stalk.position.y = 0.21;
      const bulb = new THREE.Mesh(geo(new THREE.SphereGeometry(0.075, 24, 24)), neonLime);
      bulb.position.y = 0.46;
      const bulbGlow = new THREE.Sprite(eyeGlowMat);
      bulbGlow.scale.set(0.55, 0.55, 1);
      bulbGlow.position.y = 0.46;
      antenna.add(stalk, bulb, bulbGlow);
      head.add(antenna);

      // ---- neck collar ----
      const collar = new THREE.Mesh(geo(new THREE.TorusGeometry(0.5, 0.085, 24, 96)), chrome);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = -0.33;
      floatG.add(collar);
      const neck = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.44, 0.5, 0.42, 64)), shellDark);
      neck.position.y = -0.4;
      floatG.add(neck);
      const neckLight = new THREE.Mesh(geo(new THREE.TorusGeometry(0.47, 0.018, 12, 96)), neonLime);
      neckLight.rotation.x = Math.PI / 2;
      neckLight.position.y = -0.5;
      floatG.add(neckLight);

      // ---- body ----
      const bodyG = new THREE.Group();
      bodyG.position.y = -1.35;
      floatG.add(bodyG);
      const torso = new THREE.Mesh(geo(new THREE.SphereGeometry(1, 96, 64)), shell);
      torso.scale.set(0.86, 0.82, 0.74);
      bodyG.add(torso);

      // chest plate with the BACK2GROW isotype, drawn from the brand SVG
      const chestTex = canvasTex(512, 512, (c) => {
        c.fillStyle = "#030a05";
        c.fillRect(0, 0, 512, 512);
        const g = c.createRadialGradient(256, 256, 0, 256, 256, 256);
        g.addColorStop(0, "rgba(0,205,146,0.35)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = g;
        c.fillRect(0, 0, 512, 512);
      });
      fetch("/brand/logo-isotype.svg")
        .then((r) => r.text())
        .then((svg) => {
          const vb = svg.match(/viewBox="([^"]+)"/)?.[1].split(/\s+/).map(Number);
          const ds = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
          const cv = chestTex.image as HTMLCanvasElement;
          const c = cv.getContext("2d");
          if (!vb || !ds.length || !c) return;
          const [x0, y0, w, h] = vb;
          const k = 250 / Math.max(w, h);
          c.save();
          c.translate(256 - (w * k) / 2 - x0 * k, 256 - (h * k) / 2 - y0 * k);
          c.scale(k, k);
          c.fillStyle = "#6EE827";
          c.shadowColor = "#6EE827";
          c.shadowBlur = 18 / k;
          ds.forEach((d) => c.fill(new Path2D(d)));
          c.restore();
          chestTex.needsUpdate = true;
        })
        .catch(() => {});
      const chestMat = mat(new THREE.MeshPhysicalMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: chestTex, emissiveIntensity: 1.2, roughness: 0.2, clearcoat: 1 }));
      const chest = new THREE.Mesh(geo(new THREE.SphereGeometry(1, 64, 48, Math.PI / 2 - 0.42, 0.84, 0.36 * Math.PI, 0.28 * Math.PI)), chestMat);
      chest.scale.set(0.86 * 1.012, 0.82 * 1.012, 0.74 * 1.012);
      bodyG.add(chest);
      const chestRim = new THREE.Mesh(geo(new THREE.SphereGeometry(1, 64, 48, Math.PI / 2 - 0.5, 1.0, 0.33 * Math.PI, 0.34 * Math.PI)), chrome);
      chestRim.scale.set(0.86 * 1.006, 0.82 * 1.006, 0.74 * 1.006);
      bodyG.add(chestRim);

      // back plates on the body
      [0.15, -0.25].forEach((t, i) => {
        const p = new THREE.Vector3(0, Math.cos(Math.PI * 0.62 + t) * 0.82 * 0.2 + 0.2 - i * 0.35, -0.72);
        const m = new THREE.Mesh(crestGeo, crestMat);
        m.scale.set(0.05, 0.2 - i * 0.04, 0.17);
        m.position.copy(p);
        m.rotation.x = -1.2;
        bodyG.add(m);
      });

      // arms (pivot at shoulder)
      const capsule = geo(new THREE.CapsuleGeometry(0.13, 0.36, 8, 24));
      const handGeo = geo(new THREE.SphereGeometry(0.16, 32, 24));
      const makeArm = (side: number) => {
        const pivot = new THREE.Group();
        pivot.position.set(side * 0.78, 0.25, 0.05);
        const upper = new THREE.Mesh(capsule, shell);
        upper.position.y = -0.3;
        const hand = new THREE.Mesh(handGeo, chrome);
        hand.position.y = -0.62;
        const cuff = new THREE.Mesh(geo(new THREE.TorusGeometry(0.135, 0.02, 12, 48)), neonLime);
        cuff.rotation.x = Math.PI / 2;
        cuff.position.y = -0.48;
        pivot.add(upper, cuff, hand);
        pivot.rotation.z = side * 0.42;
        bodyG.add(pivot);
        return pivot;
      };
      const armL = makeArm(-1);
      const armR = makeArm(1);

      // legs
      for (const side of [-1, 1]) {
        const leg = new THREE.Mesh(geo(new THREE.CapsuleGeometry(0.17, 0.22, 8, 24)), shellDark);
        leg.position.set(side * 0.38, -0.86, 0.05);
        const foot = new THREE.Mesh(geo(new THREE.SphereGeometry(1, 32, 24)), shell);
        foot.scale.set(0.26, 0.13, 0.34);
        foot.position.set(side * 0.38, -1.15, 0.14);
        const toe = new THREE.Mesh(geo(new THREE.TorusGeometry(0.2, 0.016, 10, 48, Math.PI)), neonLime);
        toe.position.set(side * 0.38, -1.15, 0.2);
        toe.rotation.x = -Math.PI / 2;
        bodyG.add(leg, foot, toe);
      }

      // tail: chain of segments, each nested so the sway propagates
      const tailRoot = new THREE.Group();
      tailRoot.position.set(-0.55, -0.6, -0.35);
      tailRoot.rotation.y = 1.25;
      bodyG.add(tailRoot);
      const tailSegs: THREE_NS.Group[] = [];
      let parent: THREE_NS.Object3D = tailRoot;
      const segGeo = geo(new THREE.SphereGeometry(1, 48, 32));
      for (let i = 0; i < 6; i++) {
        const g = new THREE.Group();
        g.position.set(0, i === 0 ? 0 : 0.06, i === 0 ? 0 : -0.3 + i * 0.015);
        const r = 0.34 - i * 0.045;
        const ball = new THREE.Mesh(segGeo, i % 2 ? shell : shellDark);
        ball.scale.set(r, r * 0.9, r * 1.15);
        g.add(ball);
        if (i % 2 === 0) {
          const fin = new THREE.Mesh(crestGeo, crestMat);
          fin.scale.set(0.035, r * 0.75, r * 0.55);
          fin.position.y = r * 0.85;
          g.add(fin);
        }
        parent.add(g);
        tailSegs.push(g);
        parent = g;
      }

      // ---------- sizing ----------
      const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(() => {
        resize();
        if (reduce) renderer.render(scene, camera);
      });
      ro.observe(host);

      // ---------- interaction ----------
      const target = new THREE.Vector2(0, 0); // where Groby looks (-1..1)
      const look = new THREE.Vector2(0, 0);
      let lastPointer = -1e9;
      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.32;
        target.set(
          THREE.MathUtils.clamp((e.clientX - cx) / (window.innerWidth * 0.45), -1, 1),
          THREE.MathUtils.clamp((e.clientY - cy) / (window.innerHeight * 0.45), -1, 1),
        );
        lastPointer = performance.now();
      };
      if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

      // ---------- animation ----------
      const timer = new THREE.Timer();
      let tOffset = 0;
      let nextBlink = 1.8;
      let blinkT = -1;
      let doubleBlink = false;
      let nextGlance = 2.5;
      let visible = true;
      let raf = 0;

      const placeEyes = (t: number, blink: number, squint: number) => {
        const baseTheta = Math.PI / 2 - 0.02 + look.y * 0.14;
        const basePhi = Math.PI / 2 - look.x * 0.22;
        eyes.forEach((e, i) => {
          const phi = basePhi + (i === 0 ? 0.27 : -0.27);
          const p = onSurface(phi, baseTheta, 1.068);
          e.position.copy(p);
          // face outward but keep the pill upright (no tilted "angry" eyes)
          const n = new THREE.Vector3(p.x / (S.x * S.x), p.y / (S.y * S.y), p.z / (S.z * S.z)).normalize();
          const xAxis = new THREE.Vector3(0, 1, 0).cross(n).normalize();
          const yAxis = n.clone().cross(xAxis);
          e.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, yAxis, n));
          const open = Math.max(0.08, (1 - blink) * (1 - squint * 0.35));
          e.scale.set(0.78, open * 0.86, 0.3);
          const rim = eyeRims[i];
          rim.position.copy(onSurface(phi, baseTheta, 1.064));
          rim.quaternion.copy(e.quaternion);
          rim.scale.set(1.05, open * 1.04, 0.2);
          const g = eyeGlows[i];
          g.position.copy(onSurface(phi, baseTheta, 1.1));
          (g.material as THREE_NS.SpriteMaterial).opacity = 0.35 + 0.2 * Math.sin(t * 2.1) ** 2;
        });
      };

      const frame = () => {
        timer.update();
        const dt = Math.min(timer.getDelta(), 0.05);
        const t = timer.getElapsed() + tOffset;

        // idle glances when nobody moves the pointer
        if (performance.now() - lastPointer > 2500 && t > nextGlance) {
          const opts = [
            [0, 0],
            [-0.7, -0.15],
            [0.7, -0.1],
            [0.2, 0.35],
            [-0.3, 0.2],
          ];
          const [gx, gy] = opts[Math.floor(Math.random() * opts.length)];
          target.set(gx, gy);
          nextGlance = t + 1.6 + Math.random() * 2.4;
        }
        const k = 1 - Math.exp(-dt * 6);
        look.lerp(target, k);

        // blink scheduler
        if (t > nextBlink && blinkT < 0) {
          blinkT = 0;
          doubleBlink = Math.random() < 0.3;
        }
        let blink = 0;
        if (blinkT >= 0) {
          blinkT += dt;
          const d = 0.16;
          const ph = blinkT / d;
          blink = ph < 1 ? Math.sin(ph * Math.PI) : 0;
          if (ph >= 1) {
            if (doubleBlink) {
              doubleBlink = false; // short pause, then blink again
              blinkT = -1;
              nextBlink = t + 0.12;
            } else {
              blinkT = -1;
              nextBlink = t + 2.5 + Math.random() * 3;
            }
          }
        }
        const squint = Math.max(0, Math.sin(t * 0.37)) ** 12; // occasional happy squint

        // entry: rise in + wave
        const intro = Math.min(1, t / 1.1);
        const ease = 1 - Math.pow(1 - intro, 3);
        root.position.y = -0.25 * (1 - ease);
        root.scale.setScalar(0.94 + 0.06 * ease);

        // float + breathe
        floatG.position.y = Math.sin(t * 1.5) * 0.07;
        floatG.rotation.z = Math.sin(t * 0.9) * 0.025;
        torso.scale.set(0.86 + Math.sin(t * 2.2) * 0.008, 0.82 + Math.sin(t * 2.2) * 0.012, 0.74);
        shadow.scale.setScalar(1 - Math.sin(t * 1.5) * 0.06);
        (shadow.material as THREE_NS.MeshBasicMaterial).opacity = 0.85 - Math.sin(t * 1.5) * 0.12;

        // head follows gaze
        headPivot.rotation.y = 0.3 + look.x * 0.42; // face the visitor
        headPivot.rotation.x = look.y * 0.22 + Math.sin(t * 1.1) * 0.02;
        headPivot.rotation.z = -look.x * 0.06 + Math.sin(t * 0.7) * 0.03;
        bodyG.rotation.y = look.x * 0.12;

        placeEyes(t, blink, squint);

        // antenna bob + crest glow
        antenna.rotation.z = -0.35 + Math.sin(t * 3.1) * 0.08;
        crestMat.emissiveIntensity = 0.3 + 0.25 * (0.5 + 0.5 * Math.sin(t * 2));
        visorMat.emissiveIntensity = 1.05 + 0.15 * Math.sin(t * 1.3);
        nebula.offset.x = Math.sin(t * 0.08) * 0.04; // nebula drifts slowly behind the glass
        crest.forEach((c, i) => (c.rotation.z = Math.sin(t * 2 + i) * 0.04));

        // arms: wave twice on entry, then a relaxed sway
        const waveT = t - 0.9;
        if (waveT > 0 && waveT < 2.6) {
          const a = Math.sin((waveT / 2.6) * Math.PI);
          armR.rotation.z = 0.42 + a * 2.1;
          armR.rotation.x = -a * 0.25;
          armR.children[2].rotation.z = Math.sin(waveT * 11) * 0.5 * a;
          armR.rotation.y = Math.sin(waveT * 11) * 0.25 * a;
        } else {
          armR.rotation.z = 0.42 + Math.sin(t * 1.4) * 0.05;
          armR.rotation.x = 0;
          armR.rotation.y = 0;
        }
        armL.rotation.z = -0.42 - Math.sin(t * 1.4 + 0.6) * 0.05;

        // tail wave travels down the chain
        tailSegs.forEach((s, i) => {
          s.rotation.y = Math.sin(t * 2.2 - i * 0.6) * 0.16;
          s.rotation.x = Math.sin(t * 1.6 - i * 0.5) * 0.05 - 0.14;
        });

        renderer.render(scene, camera);
      };

      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (visible) frame();
      };

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) timer.update(); // avoid a jump after being hidden
      });
      io.observe(host);

      if (reduce) {
        // one calm, finished pose
        tOffset = 4;
        frame();
      } else {
        loop();
      }
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        timer.dispose();
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
      if (disposed) cleanup();
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  if (failed) return <Mascot className={className} />;

  return (
    <div
      ref={hostRef}
      className={`relative aspect-[1/1.08] w-full [&>canvas]:transition-opacity [&>canvas]:duration-500 ${
        ready ? "[&>canvas]:opacity-100" : "[&>canvas]:opacity-0"
      } ${className}`}
      role="img"
      aria-label="Groby, la mascota de BACK2GROW: un robot dinosaurio que saluda y te sigue con la mirada"
    >
      {/* Instant still of Groby while the 3D engine loads in the background */}
      <img
        src="/brand/groby-poster.webp"
        alt=""
        width={520}
        height={562}
        fetchPriority="high"
        decoding="async"
        className={`pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
      />
    </div>
  );
}
