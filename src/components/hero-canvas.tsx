"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useFBX, Stage } from "@react-three/drei";

/* Espaço codificado como %20 para funcionar como URL de fetch */
const MODEL_PATH =
  "/norasmah-04-giraffe-crochet/source/NORASMAH-04_Giraffe%20Crochet.fbx";

function AmigurumiModel() {
  const fbx = useFBX(MODEL_PATH);
  return <primitive object={fbx} />;
}

export default function HeroCanvas() {
  return (
    <Canvas
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(0x000000, 0);
        scene.background = null;
      }}
    >
      {/*
       * Stage ajusta câmera ao tamanho real do FBX.
       * environment="studio" ativa iluminação HDR que exibe
       * os materiais e a textura NORASMAH_04.png corretamente.
       */}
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
        autoRotateSpeed={1.5}
        enableZoom={false}
        enablePan={false}
      />
    </Canvas>
  );
}
