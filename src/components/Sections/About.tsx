import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useEffects';

const personalInfo = {
    name: 'Mohammed',
    title: 'Full-Stack Developer & Software Engineer',
    bio: `Passionate technologist with expertise in building scalable systems, 
  immersive web experiences, and AI-powered applications. I bridge the gap 
  between cutting-edge frontend design and robust backend architecture.`,
    location: '📍 India',
    experience: '3+ Years',
    specialization: 'Full-Stack, AI/ML, 3D Web',
    email: 'hello@identity3.dev',
};

const skills = [
    { name: 'React / Next.js', level: 95, color: '#00f5ff' },
    { name: 'TypeScript', level: 92, color: '#4d7cff' },
    { name: 'Python / FastAPI', level: 90, color: '#00ff88' },
    { name: 'Three.js / WebGL', level: 85, color: '#b44aff' },
    { name: 'Node.js', level: 88, color: '#00f5ff' },
    { name: 'Docker / DevOps', level: 82, color: '#ff2d95' },
    { name: 'PostgreSQL', level: 87, color: '#4d7cff' },
    { name: 'AWS / Cloud', level: 80, color: '#00ff88' },
];

const socials = [
    { name: 'GitHub', icon: '◈', url: '#', color: '#e0e0ff' },
    { name: 'LinkedIn', icon: '◆', url: '#', color: '#4d7cff' },
    { name: 'Twitter', icon: '◇', url: '#', color: '#00f5ff' },
    { name: 'Portfolio', icon: '★', url: '#', color: '#b44aff' },
];

export default function About() {
    const { setRef: setTitleRef, isInView: titleInView } = useInView(0.3);
    const { setRef: setContentRef, isInView: contentInView } = useInView(0.2);

    return (
        <section id="about" className="section-container cosmic-bg">
            <div className="max-w-6xl mx-auto w-full">
                {/* Section Header */}
                <motion.div
                    ref={setTitleRef}
                    initial={{ opacity: 0, y: 40 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-neon-cyan font-mono text-sm tracking-widest uppercase">
                        01 — About Me
                    </span>
                    <h2 className="font-display font-bold text-4xl md:text-6xl mt-4 gradient-text">
                        Who Am I?
                    </h2>
                    <div className="glow-line w-24 mx-auto mt-6" />
                </motion.div>

                <div ref={setContentRef} className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left: Personal Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={contentInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="glass-panel-strong p-8 relative overflow-hidden">
                            {/* Decorative corner glow */}
                            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full"
                                style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.15) 0%, transparent 70%)' }}
                            />

                            {/* Avatar placeholder */}
                            <div className="w-24 h-24 rounded-full mx-auto mb-6 relative">
                                <div className="w-full h-full rounded-full"
                                    style={{
                                        background: 'linear-gradient(135deg, #00f5ff, #b44aff, #ff2d95)',
                                        padding: '3px',
                                    }}
                                >
                                    <div className="w-full h-full rounded-full bg-cosmic-900 flex items-center justify-center">
                                        <span className="text-3xl">👨‍💻</span>
                                    </div>
                                </div>
                                {/* Online indicator */}
                                <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-cosmic-900" />
                            </div>

                            <h3 className="font-display font-bold text-2xl text-center text-white mb-1">
                                {personalInfo.name}
                            </h3>
                            <p className="text-neon-cyan text-center font-mono text-sm mb-4">
                                {personalInfo.title}
                            </p>

                            <p className="text-gray-400 text-center text-sm leading-relaxed mb-6">
                                {personalInfo.bio}
                            </p>

                            {/* Info chips */}
                            <div className="flex flex-wrap gap-3 justify-center mb-6">
                                {[
                                    { label: personalInfo.location },
                                    { label: `⚡ ${personalInfo.experience}` },
                                    { label: `🎯 ${personalInfo.specialization}` },
                                ].map((chip) => (
                                    <span
                                        key={chip.label}
                                        className="px-3 py-1.5 rounded-full text-xs font-mono"
                                        style={{
                                            background: 'rgba(0,245,255,0.06)',
                                            border: '1px solid rgba(0,245,255,0.15)',
                                            color: '#a0a0d0',
                                        }}
                                    >
                                        {chip.label}
                                    </span>
                                ))}
                            </div>

                            {/* Social links */}
                            <div className="flex justify-center gap-4">
                                {socials.map((social) => (
                                    <motion.a
                                        key={social.name}
                                        href={social.url}
                                        whileHover={{ scale: 1.2, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg cursor-pointer transition-colors duration-300"
                                        style={{
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            color: social.color,
                                        }}
                                        title={social.name}
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Skills */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={contentInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className="glass-panel p-8">
                            <h3 className="font-display font-semibold text-xl text-white mb-6 flex items-center gap-2">
                                <span className="text-neon-cyan">⚡</span> Technical Skills
                            </h3>

                            <div className="space-y-5">
                                {skills.map((skill, i) => (
                                    <motion.div
                                        key={skill.name}
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={contentInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                                    >
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-mono text-sm text-gray-300">{skill.name}</span>
                                            <span className="font-mono text-xs" style={{ color: skill.color }}>
                                                {skill.level}%
                                            </span>
                                        </div>
                                        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={contentInView ? { width: `${skill.level}%` } : { width: 0 }}
                                                transition={{ duration: 1.2, delay: 0.6 + i * 0.1, ease: 'easeOut' }}
                                                className="h-full rounded-full"
                                                style={{
                                                    background: `linear-gradient(90deg, ${skill.color}33, ${skill.color})`,
                                                    boxShadow: `0 0 10px ${skill.color}40`,
                                                }}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
