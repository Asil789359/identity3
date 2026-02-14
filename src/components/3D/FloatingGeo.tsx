import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloatingGeo() {
    const torusRef = useRef<THREE.Mesh>(null);
    const octRef = useRef<THREE.Mesh>(null);
    const icoRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        if (torusRef.current) {
            torusRef.current.rotation.x = t * 0.3;
            torusRef.current.rotation.y = t * 0.2;
            torusRef.current.position.y = Math.sin(t * 0.5) * 0.5 + 2;
        }
        if (octRef.current) {
            octRef.current.rotation.x = t * 0.4;
            octRef.current.rotation.z = t * 0.2;
            octRef.current.position.y = Math.sin(t * 0.7 + 1) * 0.4 - 2;
        }
        if (icoRef.current) {
            icoRef.current.rotation.y = t * 0.5;
            icoRef.current.rotation.z = t * 0.15;
            icoRef.current.position.x = Math.sin(t * 0.3) * 0.5;
        }
    });

    return (
        <>
            <mesh ref={torusRef} position={[-5, 2, -3]}>
                <torusGeometry args={[0.8, 0.25, 16, 50]} />
                <meshStandardMaterial
                    color="#00f5ff"
                    emissive="#00f5ff"
                    emissiveIntensity={0.4}
                    transparent
                    opacity={0.25}
                    wireframe
                />
            </mesh>

            <mesh ref={octRef} position={[5, -2, -4]}>
                <octahedronGeometry args={[0.7]} />
                <meshStandardMaterial
                    color="#b44aff"
                    emissive="#b44aff"
                    emissiveIntensity={0.4}
                    transparent
                    opacity={0.3}
                    wireframe
                />
            </mesh>

            <mesh ref={icoRef} position={[0, 0, -6]}>
                <icosahedronGeometry args={[1.2]} />
                <meshStandardMaterial
                    color="#ff2d95"
                    emissive="#ff2d95"
                    emissiveIntensity={0.3}
                    transparent
                    opacity={0.15}
                    wireframe
                />
            </mesh>
        </>
    );
}
