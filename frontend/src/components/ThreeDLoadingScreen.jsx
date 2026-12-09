import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

import {
    useGLTF,
    Center,
    Float,
    Bounds,
    ContactShadows,
    Stars,
    Sparkles,
    Environment
} from "@react-three/drei";

import "./LoadingScreen.css";


function RobotModel() {

    const robotRef = useRef();

    const { scene } = useGLTF("/models/humanoid-robot.glb");

    useFrame((state, delta) => {

        if (robotRef.current) {

            robotRef.current.rotation.y += delta * 0.18;

            robotRef.current.position.y =
                Math.sin(state.clock.elapsedTime * 1.2) * 0.08;

        }

    });

    return (

        <Float
            speed={1.2}
            rotationIntensity={0.04}
            floatIntensity={0.12}
        >

            <Bounds fit clip margin={1.5}>

                <group ref={robotRef}>

                    <Center>
                        <primitive object={scene.clone()} />
                    </Center>

                </group>

            </Bounds>

        </Float>

    );
}


function LoadingScene() {

    return (

        <>

            <ambientLight intensity={1.2} />

            <directionalLight
                position={[5, 8, 5]}
                intensity={2.5}
            />

            <pointLight
                position={[-4, 3, 2]}
                color="#00eaff"
                intensity={25}
            />

            <pointLight
                position={[4, 2, -3]}
                color="#7040ff"
                intensity={20}
            />

            <Stars
                radius={80}
                depth={50}
                count={1800}
                factor={4}
                fade
            />

            <Sparkles
                count={100}
                scale={6}
                size={3}
                speed={0.4}
                color="#00eaff"
            />

            <Suspense fallback={null}>

                <Environment preset="city" />

                <RobotModel />

                <ContactShadows
                    position={[0, -2.5, 0]}
                    opacity={0.5}
                    scale={8}
                    blur={2.5}
                />

            </Suspense>

        </>

    );

}


function ThreeDLoadingScreen() {

    return (

        <div className="loading-screen">

            <div className="loading-background-glow"></div>

            <div className="loading-brand">
                <span className="brand-razz">RAZZ</span>
                <span className="brand-stock">AI</span>
            </div>

            <div className="robot-canvas">

                <Canvas
                    camera={{ position: [0, 0, 7], fov: 45 }}
                    dpr={[1, 1.5]}
                    gl={{ antialias: true, alpha: true }}
                >

                    <LoadingScene />

                </Canvas>

            </div>

            <div className="loading-content">

                <div className="loading-status">
                    <span className="status-dot"></span>
                    SYSTEM INITIALIZING
                </div>

                <h1>
                    AI INTELLIGENCE
                    <span> ACTIVATING</span>
                </h1>

                <p>
                    Initializing your intelligent SQL assistant...
                </p>

                <div className="loading-progress">
                    <div className="loading-progress-bar"></div>
                </div>

                <div className="loading-footer">
                    POWERED BY ARTIFICIAL INTELLIGENCE
                </div>

            </div>

        </div>

    );

}

export default ThreeDLoadingScreen;