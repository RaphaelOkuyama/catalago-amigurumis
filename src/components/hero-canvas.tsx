"use client";

import { useState, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useFBX, Stage } from "@react-three/drei";

const MODEL_PATH =
  "/norasmah-04-giraffe-crochet/source/NORASMAH-04_Giraffe%20Crochet.fbx";

function AmigurumiModel() {
  const fbx = useFBX(MODEL_PATH);
  return <primitive object={fbx} />;
}

export default function HeroCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <Canvas
      gl={{ alpha: true, antialias: true }}
      style={{
        width: "100%",
        height: "100%",
        background: "transparent",
        /*
         * touch-action: pan-y no canvas é a trava real no mobile.
         * O CSS touch-action é respeitado pelo browser ANTES do JS,
         * então mesmo que o R3F chame preventDefault(), o scroll
         * vertical acontece normalmente.
         */
        touchAction: isMobile ? "pan-y" : "none",
      }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(0x000000, 0);
        scene.background = null;
      }}
    >
      <Suspense fallback={null}>
        <Stage
          environment="studio"
          intensity={0.5}
          shadows={false}
          adjustCamera
        >
          <AmigurumiModel />
        </Stage>
      </Suspense>

      <OrbitControls
        makeDefault
        autoRotate
        autoRotateSpeed={2.5}
        enableZoom={false}
        enablePan={false}
        enableRotate={!isMobile}
      />
    </Canvas>
  );
}
