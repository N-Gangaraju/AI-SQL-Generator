import React, { useRef, useState, useEffect } from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import {
    Float,
    Stars,
    ContactShadows,
    Sparkles,
    Text,
    RoundedBox,
    Environment
} from "@react-three/drei";

import * as THREE from "three";

import "./LoadingScreen.css";


// ==========================================
// 3D ROBOT
// ==========================================

function Robot() {

    const robot = useRef();
    const head = useRef();
    const leftArm = useRef();
    const rightArm = useRef();
    const chestLight = useRef();

    useFrame((state) => {

        const time = state.clock.elapsedTime;

        robot.current.position.y = Math.sin(time * 1.5) * 0.12;

        robot.current.rotation.y = Math.sin(time * 0.5) * 0.2;

        head.current.rotation.y = Math.sin(time) * 0.15;

        leftArm.current.rotation.z = Math.sin(time * 2) * 0.25;

        rightArm.current.rotation.z = Math.sin(time * 2) * -0.25;

        chestLight.current.material.emissiveIntensity =
            2 + Math.sin(time * 3) * 1.5;

    });

    return (

        <group ref={robot}>

            {/* ROBOT BODY */}

            <RoundedBox
                args={[1.15, 1.35, 0.75]}
                radius={0.2}
                smoothness={4}
                position={[0, 0, 0]}
            >

                <meshStandardMaterial
                    color="#dcecff"
                    metalness={0.85}
                    roughness={0.18}
                />

            </RoundedBox>


            {/* CHEST DISPLAY */}

            <mesh position={[0, 0.1, 0.39]}>

                <circleGeometry args={[0.22, 48]} />

                <meshStandardMaterial
                    color="#031c39"
                    emissive="#00bfff"
                    emissiveIntensity={1}
                />

            </mesh>


            {/* CHEST CORE */}

            <mesh position={[0, 0.1, 0.41]} ref={chestLight}>

                <sphereGeometry args={[0.105, 32, 32]} />

                <meshStandardMaterial
                    color="#00eaff"
                    emissive="#00cfff"
                    emissiveIntensity={3}
                />

            </mesh>


            {/* ROBOT HEAD */}

            <group ref={head} position={[0, 1.05, 0]}>

                <RoundedBox
                    args={[1.35, 0.95, 0.9]}
                    radius={0.22}
                    smoothness={5}
                >

                    <meshStandardMaterial
                        color="#f1f8ff"
                        metalness={0.8}
                        roughness={0.15}
                    />

                </RoundedBox>


                {/* FACE SCREEN */}

                <RoundedBox
                    args={[1.05, 0.55, 0.06]}
                    radius={0.13}
                    smoothness={4}
                    position={[0, 0.02, 0.46]}
                >

                    <meshStandardMaterial
                        color="#06172e"
                        emissive="#06172e"
                        emissiveIntensity={0.5}
                    />

                </RoundedBox>


                {/* LEFT EYE */}

                <mesh position={[-0.25, 0.07, 0.505]}>

                    <sphereGeometry args={[0.075, 32, 32]} />

                    <meshStandardMaterial
                        color="#00eaff"
                        emissive="#00dfff"
                        emissiveIntensity={5}
                    />

                </mesh>


                {/* RIGHT EYE */}

                <mesh position={[0.25, 0.07, 0.505]}>

                    <sphereGeometry args={[0.075, 32, 32]} />

                    <meshStandardMaterial
                        color="#00eaff"
                        emissive="#00dfff"
                        emissiveIntensity={5}
                    />

                </mesh>


                {/* ANTENNA */}

                <mesh position={[0, 0.57, 0]}>

                    <cylinderGeometry args={[0.025, 0.025, 0.22, 16]} />

                    <meshStandardMaterial color="#9bdcff" />

                </mesh>


                <mesh position={[0, 0.7, 0]}>

                    <sphereGeometry args={[0.07, 24, 24]} />

                    <meshStandardMaterial
                        color="#00eaff"
                        emissive="#00eaff"
                        emissiveIntensity={5}
                    />

                </mesh>

            </group>


            {/* LEFT ARM */}

            <group ref={leftArm} position={[-0.72, 0.3, 0]}>

                <mesh rotation={[0, 0, -0.25]}>

                    <capsuleGeometry args={[0.14, 0.65, 8, 24]} />

                    <meshStandardMaterial
                        color="#a9d9ff"
                        metalness={0.8}
                    />

                </mesh>

                <mesh position={[0, -0.45, 0]}>

                    <sphereGeometry args={[0.17, 24, 24]} />

                    <meshStandardMaterial color="#dcecff" />

                </mesh>

            </group>


            {/* RIGHT ARM */}

            <group ref={rightArm} position={[0.72, 0.3, 0]}>

                <mesh rotation={[0, 0, 0.25]}>

                    <capsuleGeometry args={[0.14, 0.65, 8, 24]} />

                    <meshStandardMaterial
                        color="#a9d9ff"
                        metalness={0.8}
                    />

                </mesh>

                <mesh position={[0, -0.45, 0]}>

                    <sphereGeometry args={[0.17, 24, 24]} />

                    <meshStandardMaterial color="#dcecff" />

                </mesh>

            </group>


            {/* ROBOT LEGS */}

            {[-0.32, 0.32].map((x) => (

                <group key={x} position={[x, -0.95, 0]}>

                    <mesh>

                        <capsuleGeometry args={[0.17, 0.55, 8, 24]} />

                        <meshStandardMaterial
                            color="#a9d9ff"
                            metalness={0.8}
                        />

                    </mesh>

                    <mesh position={[0, -0.36, 0.1]}>

                        <RoundedBox args={[0.38, 0.2, 0.55]} radius={0.08}>

                            <meshStandardMaterial color="#dcecff" />

                        </RoundedBox>

                    </mesh>

                </group>

            ))}

        </group>

    );

}


// ==========================================
// 3D DATABASE
// ==========================================

function Database() {

    const database = useRef();

    const ringOne = useRef();

    const ringTwo = useRef();

    useFrame((state) => {

        const time = state.clock.elapsedTime;

        database.current.rotation.y = time * 0.5;

        ringOne.current.rotation.z = time * 0.7;

        ringTwo.current.rotation.z = -time * 0.9;

    });

    return (

        <group position={[0, -2.1, 0]}>

            <group ref={database}>

                {/* DATABASE BODY */}

                <mesh>

                    <cylinderGeometry args={[0.7, 0.7, 0.85, 64]} />

                    <meshStandardMaterial
                        color="#075985"
                        metalness={0.85}
                        roughness={0.2}
                        emissive="#0284c7"
                        emissiveIntensity={0.7}
                    />

                </mesh>


                {/* DATABASE TOP */}

                <mesh position={[0, 0.44, 0]}>

                    <cylinderGeometry args={[0.7, 0.7, 0.12, 64]} />

                    <meshStandardMaterial
                        color="#38bdf8"
                        emissive="#0ea5e9"
                        emissiveIntensity={2}
                    />

                </mesh>


                {/* DATABASE LOWER LAYERS */}

                {[-0.25, 0, 0.25].map((y) => (

                    <mesh key={y} position={[0, y, 0]}>

                        <torusGeometry args={[0.7, 0.025, 12, 64]} />

                        <meshStandardMaterial
                            color="#00eaff"
                            emissive="#00eaff"
                            emissiveIntensity={3}
                        />

                    </mesh>

                ))}

            </group>


            {/* FIRST ENERGY RING */}

            <mesh ref={ringOne} rotation={[Math.PI / 2, 0.3, 0]}>

                <torusGeometry args={[1.15, 0.025, 16, 100]} />

                <meshStandardMaterial
                    color="#00eaff"
                    emissive="#00eaff"
                    emissiveIntensity={4}
                />

            </mesh>


            {/* SECOND ENERGY RING */}

            <mesh
                ref={ringTwo}
                rotation={[Math.PI / 2.5, 0.8, 0]}
            >

                <torusGeometry args={[1.4, 0.018, 16, 100]} />

                <meshStandardMaterial
                    color="#8b5cf6"
                    emissive="#8b5cf6"
                    emissiveIntensity={4}
                />

            </mesh>

        </group>

    );

}


// ==========================================
// FLOATING SQL TEXT
// ==========================================

function FloatingSQL({ position, message }) {

    const item = useRef();

    useFrame((state) => {

        const time = state.clock.elapsedTime;

        item.current.position.y =
            position[1] + Math.sin(time * 1.5 + position[0]) * 0.12;

        item.current.rotation.y = Math.sin(time * 0.5) * 0.12;

    });

    return (

        <Float speed={1.5} rotationIntensity={0.1}>

            <group ref={item} position={position}>

                <Text
                    fontSize={0.16}
                    color="#67e8f9"
                    anchorX="center"
                    anchorY="middle"
                >

                    {message}

                </Text>

            </group>

        </Float>

    );

}


// ==========================================
// COMPLETE 3D ENVIRONMENT
// ==========================================

function Scene() {

    return (

        <>

            <ambientLight intensity={1.2} />

            <directionalLight
                position={[3, 5, 5]}
                intensity={3}
            />

            <pointLight
                position={[-3, 2, 3]}
                color="#00c8ff"
                intensity={25}
            />

            <pointLight
                position={[3, -2, -3]}
                color="#8b5cf6"
                intensity={15}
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
                scale={8}
                size={2}
                speed={0.4}
                color="#38bdf8"
            />


            <Float speed={1.5} rotationIntensity={0.15}>

                <group scale={1.5} position={[0, 0.2, 0]}>

                    <Robot />

                </group>

            </Float>


            <Database />


            <FloatingSQL
                position={[-2.2, 1.5, 0]}
                message="SELECT * FROM AI"
            />


            <FloatingSQL
                position={[2.2, 1.1, 0]}
                message="CREATE QUERY"
            />


            <FloatingSQL
                position={[-2, -1, 0]}
                message="DATABASE"
            />


            <FloatingSQL
                position={[2, -1, 0]}
                message="GENERATE SQL"
            />


            <ContactShadows
                position={[0, -2.9, 0]}
                opacity={0.5}
                scale={5}
                blur={2}
            />


            <Environment preset="city" />

        </>

    );

}


// ==========================================
// MAIN LOADING SCREEN
// ==========================================

function ThreeDLoadingScreen() {

    const [progress, setProgress] = useState(0);

    const quotes = [

        "Turning natural language into powerful SQL.",

        "Your database. Your questions. AI-powered answers.",

        "Making complex queries simple.",

        "Let AI do the query thinking."

    ];

    const [quoteIndex, setQuoteIndex] = useState(0);


    useEffect(() => {

        const startTime = Date.now();

        const progressTimer = setInterval(() => {

            const elapsed = Date.now() - startTime;

            const percentage = Math.min(
                Math.floor((elapsed / 6000) * 100),
                100
            );

            setProgress(percentage);

        }, 50);


        const quoteTimer = setInterval(() => {

            setQuoteIndex((previous) =>
                (previous + 1) % quotes.length
            );

        }, 1800);


        return () => {

            clearInterval(progressTimer);

            clearInterval(quoteTimer);

        };

    }, []);


    return (

        <div className="loading-screen">


            {/* BACKGROUND GLOW */}

            <div className="loading-background-glow"></div>


            {/* BRAND HEADER */}

            <div className="loading-brand">

                <div className="brand-icon">✦</div>

                <span>AI-SQL-GENERATOR</span>

            </div>


            {/* 3D SCENE */}

            <div className="three-scene">

                <Canvas
                    camera={{
                        position: [0, 0.2, 8],
                        fov: 42
                    }}

                    gl={{
                        antialias: true,
                        alpha: true
                    }}

                    dpr={[1, 1.5]}

                >

                    <Scene />

                </Canvas>

            </div>


            {/* LOADING INFORMATION */}

            <div className="loading-information">

                <h1>
                    AI-SQL<span>Generator</span>
                </h1>


                <p className="loading-tagline">

                    ASK <span>•</span> GENERATE <span>•</span> EXPLORE

                </p>


                <div className="loading-quote" key={quoteIndex}>

                    "{quotes[quoteIndex]}"

                </div>


                {/* PROGRESS BAR */}

                <div className="loading-progress-container">

                    <div className="loading-progress-info">

                        <span>INITIALIZING AI ENGINE</span>

                        <span>{progress}%</span>

                    </div>


                    <div className="loading-progress-track">

                        <div
                            className="loading-progress-fill"
                            style={{ width: `${progress}%` }}
                        ></div>

                    </div>

                </div>


                {/* LOADING SYMBOL */}

                <div className="loading-status">

                    <div className="loading-spinner"></div>

                    <span>
                        Preparing your intelligent SQL workspace...
                    </span>

                </div>


                <div className="loading-footer">

                    POWERED BY AI • BUILT FOR DEVELOPERS

                </div>

            </div>

        </div>

    );

}

export default ThreeDLoadingScreen;