import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder, Text } from '@react-three/drei';
import * as THREE from 'three';

interface DoseProps {
    name: string;
    status: 'pending' | 'taken' | 'missed';
    position: [number, number, number];
}

function Bottle({ name, status, position }: DoseProps) {
    const meshRef = useRef<THREE.Group>(null);
    const [hovered, setHover] = useState(false);

    useFrame((state) => {
        if (meshRef.current) {
            // Subtle bobbing if pending
            if (status === 'pending') {
                meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
            }
        }
    });

    const color = status === 'taken' ? '#22c55e' : status === 'missed' ? '#ef4444' : '#f59e0b';

    return (
        <group position={position} ref={meshRef}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
            scale={hovered ? 1.1 : 1}>
            {/* Bottle Body */}
            <Cylinder args={[0.3, 0.3, 0.8, 32]}>
                <meshStandardMaterial color="#ffffff" transparent opacity={0.8} />
            </Cylinder>
            {/* Cap */}
            <Cylinder args={[0.32, 0.32, 0.2, 32]} position={[0, 0.5, 0]}>
                <meshStandardMaterial color={color} />
            </Cylinder>
            {/* Label */}
            <Text position={[0, 0, 0.35]} fontSize={0.15} color="black" anchorX="center" anchorY="middle">
                {name.split(' ')[0]}
            </Text>
            {/* Glow if pending */}
            {status === 'pending' && (
                <pointLight position={[0, 0, 0]} intensity={1} distance={2} color={color} />
            )}
        </group>
    );
}

export default function DoseVisualizer({ medicines }: { medicines: any[] }) {
    return (
        <group>
            {medicines.map((med, i) => (
                <Bottle
                    key={i}
                    name={med.name}
                    status={med.status}
                    position={[(i - (medicines.length - 1) / 2) * 1.5, 0, 0]}
                />
            ))}
        </group>
    );
}
