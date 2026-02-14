import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleFieldProps {
    count?: number;
    spread?: number;
    size?: number;
    color1?: string;
    color2?: string;
    speed?: number;
}

export default function ParticleField({
    count = 2000,
    spread = 25,
    size = 0.02,
    color1 = '#00f5ff',
    color2 = '#b44aff',
    speed = 0.3,
}: ParticleFieldProps) {
    const meshRef = useRef<THREE.Points>(null);
    const geoRef = useRef<THREE.BufferGeometry>(null);

    const { positions, colors, scales } = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const scales = new Float32Array(count);
        const c1 = new THREE.Color(color1);
        const c2 = new THREE.Color(color2);

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            positions[i3] = (Math.random() - 0.5) * spread;
            positions[i3 + 1] = (Math.random() - 0.5) * spread;
            positions[i3 + 2] = (Math.random() - 0.5) * spread;

            const t = Math.random();
            const color = c1.clone().lerp(c2, t);
            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;

            scales[i] = Math.random();
        }
        return { positions, colors, scales };
    }, [count, spread, color1, color2]);

    useEffect(() => {
        if (!geoRef.current) return;
        geoRef.current.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geoRef.current.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }, [positions, colors]);

    useFrame((state) => {
        if (!meshRef.current || !geoRef.current) return;
        const time = state.clock.elapsedTime * speed;
        const posAttr = geoRef.current.attributes.position;
        if (!posAttr) return;
        const arr = posAttr.array as Float32Array;

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            arr[i3 + 1] += Math.sin(time + scales[i] * 10) * 0.002;
            arr[i3] += Math.cos(time + scales[i] * 5) * 0.001;
        }
        posAttr.needsUpdate = true;
        meshRef.current.rotation.y = time * 0.05;
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry ref={geoRef} />
            <pointsMaterial
                size={size}
                vertexColors
                transparent
                opacity={0.8}
                sizeAttenuation
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}
