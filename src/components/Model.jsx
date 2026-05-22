import { useGLTF } from "@react-three/drei";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Model() {
  const group = useRef();

  const { scene } = useGLTF("/Jeep_Renegade_2016_fbx_Jeep_Renegade_2016.glb");

  useEffect(() => {
    const model = group.current;

    gsap.set(model.position, {
      x: 4,
      y: -2,
      z: -4,
    });

    gsap.to(model.position, {
      x: 0,
      scrollTrigger: {
        trigger: ".section-two",
        scrub: true,
      },
    });

    gsap.to(model.rotation, {
      y: Math.PI * 2,
      scrollTrigger: {
        trigger: ".section-three",
        scrub: true,
      },
    });
  }, []);

  return <primitive object={scene} ref={group} scale={1.5} />;
}