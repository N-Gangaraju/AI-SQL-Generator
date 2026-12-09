import React, { useRef } from "react";
import { useGLTF, Center, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

function RobotModel() {
    const robotRef = useRef();

    const { scene } = useGLTF("/models/humanoid-robot.glb");

    useFrame((state, delta) => {
        if (robotRef.current) {
            robotRef.current.rotation.y += delta * 0.25;
            robotRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.08;
        }
    });

    return (
        <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.15}>
            <Center>
                <group ref={robotRef}>
                    <primitive object={scene} />
                </group>
            </Center>
        </Float>
    );
}

useGLTF.preload("/models/humanoid-robot.glb");

export default RobotModel;