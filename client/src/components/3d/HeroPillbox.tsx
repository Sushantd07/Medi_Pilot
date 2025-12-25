import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export default function HeroPillbox() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
        }
    });

    return (
        <Float floatIntensity={2} rotationIntensity={0.5}>
            <group ref={groupRef} rotation={[0.2, 0, 0]}>
                {/* Main Box */}
                <RoundedBox args={[2, 1, 3]} radius={0.1} smoothness={4}>
                    <meshStandardMaterial color="#f0f9ff" roughness={0.2} metalness={0.1} />
                </RoundedBox>

                {/* Lid */}
                <RoundedBox args={[2.05, 0.2, 3.05]} radius={0.05} smoothness={4} position={[0, 0.5, -0.05]}>
                    <meshStandardMaterial color="#3b82f6" roughness={0.2} />
                </RoundedBox>

                {/* Cross Icon */}
                <mesh position={[0, 0.61, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <planeGeometry args={[0.8, 0.8]} />
                    <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
                </mesh>

                {/* Decorative Plus shape geometry for better 3D look */}
                <group position={[0, 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.8, 0.2, 0.05]} />
                    <meshStandardMaterial color="white" />
                </group>
                <group position={[0, 0.62, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
                    <boxGeometry args={[0.8, 0.2, 0.05]} />
                    <meshStandardMaterial color="white" />
                </group>
            </group>
        </Float>
    );
}
