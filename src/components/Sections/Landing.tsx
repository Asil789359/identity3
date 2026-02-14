import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { motion } from 'framer-motion';
import ParticleField from '../3D/ParticleField';
import SkillSphere from '../3D/SkillSphere';
import FloatingGeo from '../3D/FloatingGeo';

export default function Landing() {
    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="landing" className="section-container relative overflow-hidden">
            {/* 3D Canvas Background */}
            <div className="absolute inset-0 z-0">
                <Canvas
                    camera={{ position: [0, 0, 8], fov: 60 }}
                    dpr={[1, 2]}
                    gl={{ antialias: true, alpha: true }}
                >
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.3} />
                        <pointLight position={[10, 10, 10]} intensity={0.5} color="#00f5ff" />
                        <pointLight position={[-10, -10, 5]} intensity={0.3} color="#b44aff" />
                        <ParticleField count={1500} spread={30} size={0.025} speed={0.2} />
                        <SkillSphere />
                        <FloatingGeo />
                    </Suspense>
                </Canvas>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
                {/* Subtitle */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-4"
                >
                    <span className="inline-block px-5 py-2 rounded-full text-sm font-mono tracking-widest uppercase"
                        style={{
                            background: 'rgba(0, 245, 255, 0.08)',
                            border: '1px solid rgba(0, 245, 255, 0.2)',
                            color: '#00f5ff',
                        }}
                    >
                        ◆ Full-Stack Developer & Engineer ◆
                    </span>
                </motion.div>

                {/* Main Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 1, delay: 0.4, type: 'spring', stiffness: 100 }}
                    className="font-display font-black text-6xl md:text-8xl lg:text-9xl mb-6 leading-none"
                >
                    <span className="gradient-text">IDENTITY</span>
                    <span className="text-white" style={{ textShadow: '0 0 30px rgba(0,245,255,0.3)' }}>³</span>
                </motion.h1>

                {/* Tagline with typing effect */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="font-body text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
                >
                    Crafting{' '}
                    <span className="text-neon-cyan font-semibold">immersive digital experiences</span>{' '}
                    at the intersection of{' '}
                    <span className="text-neon-purple font-semibold">design</span>,{' '}
                    <span className="text-neon-pink font-semibold">engineering</span>, and{' '}
                    <span className="text-neon-green font-semibold">innovation</span>.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="flex flex-wrap gap-4 justify-center"
                >
                    <button
                        onClick={() => scrollToSection('projects')}
                        className="btn-cosmic"
                    >
                        🚀 View Projects
                    </button>
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="btn-cosmic"
                        style={{
                            background: 'linear-gradient(135deg, rgba(180,74,255,0.15), rgba(255,45,149,0.15))',
                            borderColor: 'rgba(180,74,255,0.3)',
                            color: '#b44aff',
                        }}
                    >
                        ✉ Get In Touch
                    </button>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="flex flex-col items-center gap-2 cursor-pointer"
                        onClick={() => scrollToSection('about')}
                    >
                        <span className="text-xs font-mono text-gray-500 tracking-widest uppercase">Scroll</span>
                        <div className="w-5 h-8 rounded-full border border-gray-600 flex items-start justify-center p-1">
                            <motion.div
                                animate={{ y: [0, 12, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-1.5 h-1.5 rounded-full bg-neon-cyan"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
