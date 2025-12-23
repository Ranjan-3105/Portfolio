import React from "react";
import HeroText from "../Components/HeroText";
import ParallaxBackground from "../Components/ParallaxBackground";
import { Canvas, useFrame } from "@react-three/fiber";
import Astronaut from "../Components/Astronaut";
import { OrbitControls } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { damp3 } from "maath/easing";
import { Float } from "@react-three/drei";
import { Suspense } from "react";
import Loader from "../Components/Loader";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  return (
    <section className="flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space">
      <HeroText />
      <ParallaxBackground />
      <figure
        className="absolute inset-0 "
        style={{ width: "100vw", height: "100vh" }}
      >
        <Canvas camera={{ position: [0, 1, 3] }}>
          <Suspense fallback= {<Loader/>}>
          <Float>
            <Astronaut
              scale={isMobile && 0.3}
              position={isMobile && [0, -2.0, 0]}
              />
            {/* <OrbitControls /> // movement using mouse */}
          </Float>
          <Rig />
              </Suspense>
        </Canvas>
      </figure>
    </section>
  );
};

function Rig() {
  useFrame((state, delta) => {
    damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta
    );
  });
  return null;
}
export default Hero;
