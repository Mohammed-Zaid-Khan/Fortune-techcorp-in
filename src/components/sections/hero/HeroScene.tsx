"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/** Shared, mutable animation state (written by GSAP in Hero.tsx, read every frame). */
export interface SceneState {
  /** 0 to 1: intro sequence (point of light, lines emerge, structure forms). */
  intro: number;
  /** 0 to 1: pinned-scroll progress (object recedes and expands). */
  scroll: number;
  /** -1 to 1 pointer position. */
  px: number;
  py: number;
}

const ACCENT = "#fff500";
const ICE = "#faf9f5";

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function setDraw(g: THREE.BufferGeometry, p: number) {
  const n = g.getAttribute("position").count;
  g.setDrawRange(0, Math.floor((n * p) / 2) * 2);
}

function Structure({ state, detail }: { state: RefObject<SceneState>; detail: 0 | 1 }) {
  const root = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const outer = useRef<THREE.LineSegments>(null);
  const inner = useRef<THREE.LineSegments>(null);
  const spokes = useRef<THREE.LineSegments>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const nodeMat = useRef<THREE.MeshBasicMaterial>(null);
  const core = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const aspect = useThree((s) => s.viewport.aspect);

  const geo = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(2.1, detail);
    const outerGeo = new THREE.WireframeGeometry(ico);
    const innerGeo = new THREE.WireframeGeometry(new THREE.OctahedronGeometry(1.15, 1));

    // Unique vertices of the outer shell become nodes.
    const pos = ico.getAttribute("position");
    const seen = new Map<string, THREE.Vector3>();
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      seen.set(`${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`, v);
    }
    const verts = [...seen.values()];

    // Spokes tie the shell to the inner structure.
    const pts: number[] = [];
    verts.forEach((v, i) => {
      if (i % 2 === 0) pts.push(v.x, v.y, v.z, v.x * 0.55, v.y * 0.55, v.z * 0.55);
    });
    const spokeGeo = new THREE.BufferGeometry();
    spokeGeo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    ico.dispose();
    return { outerGeo, innerGeo, spokeGeo, verts };
  }, [detail]);

  useEffect(() => {
    const mesh = nodes.current;
    if (!mesh) return;
    const d = new THREE.Object3D();
    geo.verts.forEach((v, i) => {
      d.position.copy(v);
      d.updateMatrix();
      mesh.setMatrixAt(i, d.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [geo]);

  useEffect(
    () => () => {
      geo.outerGeo.dispose();
      geo.innerGeo.dispose();
      geo.spokeGeo.dispose();
    },
    [geo],
  );

  useFrame((three, dt) => {
    const s = state.current;
    const r = root.current;
    const sp = spin.current;
    if (!s || !r || !sp) return;

    const wide = aspect > 1.25;
    r.position.x += ((wide ? 2.35 : 0) - r.position.x) * 0.08;
    r.position.y += ((wide ? 0 : 1.35) - r.position.y) * 0.08;
    r.position.z = -s.scroll * 5.5;
    r.scale.setScalar((0.88 + s.intro * 0.12) * (1 + s.scroll * 0.7));
    r.rotation.y += (s.px * 0.5 - r.rotation.y) * 0.04;
    r.rotation.x += (-s.py * 0.3 - r.rotation.x) * 0.04;
    sp.rotation.y += dt * 0.14;
    sp.rotation.x += dt * 0.05;

    const fade = 1 - s.scroll * 0.75;
    const t = three.clock.elapsedTime;

    setDraw(geo.outerGeo, smooth(0.14, 0.85, s.intro));
    setDraw(geo.innerGeo, smooth(0.4, 1, s.intro));
    setDraw(geo.spokeGeo, smooth(0.3, 0.95, s.intro));

    const mat = (o: THREE.Object3D | null) => (o as THREE.LineSegments | null)?.material as THREE.LineBasicMaterial | undefined;
    const om = mat(outer.current);
    const im = mat(inner.current);
    const sm = mat(spokes.current);
    if (om) om.opacity = 0.55 * fade;
    if (im) im.opacity = 0.9 * fade;
    if (sm) sm.opacity = 0.3 * fade;

    const nm = nodeMat.current;
    if (nm) nm.opacity = smooth(0.45, 0.9, s.intro) * fade;

    if (core.current) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.1;
      core.current.scale.setScalar(smooth(0, 0.1, s.intro) * pulse);
    }
    if (halo.current) {
      halo.current.scale.setScalar(0.4 + smooth(0, 0.25, s.intro) * 2.6);
      (halo.current.material as THREE.MeshBasicMaterial).opacity = 0.1 * smooth(0, 0.15, s.intro) * fade;
    }
  });

  return (
    <group ref={root}>
      <mesh ref={core}>
        <sphereGeometry args={[0.09, 20, 20]} />
        <meshBasicMaterial color={ICE} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0} depthWrite={false} />
      </mesh>
      <group ref={spin}>
        <lineSegments ref={outer} geometry={geo.outerGeo}>
          <lineBasicMaterial color={ACCENT} transparent opacity={0} />
        </lineSegments>
        <lineSegments ref={inner} geometry={geo.innerGeo}>
          <lineBasicMaterial color={ICE} transparent opacity={0} />
        </lineSegments>
        <lineSegments ref={spokes} geometry={geo.spokeGeo}>
          <lineBasicMaterial color={ACCENT} transparent opacity={0} />
        </lineSegments>
        <instancedMesh key={geo.verts.length} ref={nodes} args={[undefined, undefined, geo.verts.length]}>
          <sphereGeometry args={[0.05, 10, 10]} />
          <meshBasicMaterial ref={nodeMat} color={ICE} transparent opacity={0} />
        </instancedMesh>
      </group>
    </group>
  );
}

interface HeroSceneProps {
  state: RefObject<SceneState>;
  /** 1 on desktop, 0 on tablet (fewer vertices). */
  detail: 0 | 1;
  /** Render loop runs only while the hero is on screen. */
  active: boolean;
  onReady: () => void;
}

export default function HeroScene({ state, detail, active, onReady }: HeroSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady()}
    >
      <Structure state={state} detail={detail} />
    </Canvas>
  );
}
