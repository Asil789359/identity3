import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

const skills = [
    'React', 'TypeScript', 'Python', 'Node.js', 'Three.js',
    'FastAPI', 'Docker', 'AWS', 'PostgreSQL', 'GraphQL',
    'Rust', 'Go', 'TensorFlow', 'Kubernetes', 'Redis',
    'MongoDB', 'Next.js', 'WebGL', 'CI/CD', 'Linux',
];

export default function SkillSphere() {
    const groupRef = useRef<THREE.Group>(null);

    const skillPositions = useMemo(() => {
        return skills.map((skill, i) => {
            const phi = Math.acos(-1 + (2 * i) / skills.length);
            const theta = Math.sqrt(skills.length * Math.PI) * phi;
            const radius = 3;
            return {
                skill,
                position: [
                    radius * Math.cos(theta) * Math.sin(phi),
                    radius * Math.sin(theta) * Math.sin(phi),
                    radius * Math.cos(phi),
                ] as [number, number, number],
            };
        });
    }, []);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            {skillPositions.map(({ skill, position }, i) => (
                <Float
                    key={skill}
                    speed={1 + Math.random()}
                    rotationIntensity={0.2}
                    floatIntensity={0.3}
                >
                    <Text
                        position={position}
                        fontSize={0.18}
                        color={i % 3 === 0 ? '#00f5ff' : i % 3 === 1 ? '#b44aff' : '#ff2d95'}
                        anchorX="center"
                        anchorY="middle"
                        font="https://fonts.gstatic.com/s/outfit/v11/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC0C4G-EiAou6Y.woff2"
                        outlineWidth={0.005}
                        outlineColor="#000000"
                    >
                        {skill}
                    </Text>
                </Float>
            ))}
            {/* Central glowing sphere */}
            <mesh>
                <sphereGeometry args={[0.5, 32, 32]} />
                <meshStandardMaterial
                    color="#00f5ff"
                    emissive="#00f5ff"
                    emissiveIntensity={0.3}
                    transparent
                    opacity={0.15}
                    wireframe
                />
            </mesh>
            <mesh>
                <sphereGeometry args={[0.3, 16, 16]} />
                <meshStandardMaterial
                    color="#b44aff"
                    emissive="#b44aff"
                    emissiveIntensity={0.5}
                    transparent
                    opacity={0.3}
                />
            </mesh>
        </group>
    );
}
