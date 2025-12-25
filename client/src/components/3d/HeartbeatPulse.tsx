import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

export default function HeartbeatPulse() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            const time = state.clock.getElapsedTime();
            // Heartbeat pattern logic
            const scale = 1 + Math.sin(time * 3) * 0.05 + Math.sin(time * 10) * 0.02;
            meshRef.current.scale.set(scale, scale, scale);
        }
    });

    return (
        <group position={[0, 0, -5]}>
            <Sphere args={[3, 32, 32]} ref={meshRef}>
                <meshStandardMaterial color="#fca5a5" wireframe transparent opacity={0.1} />
            </Sphere>
        </group>
    );
}
