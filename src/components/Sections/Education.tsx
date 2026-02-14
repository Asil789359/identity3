import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useEffects';

const educationData = [
  
    {
        year: '2023-2027',
        degree: 'Bachelor of Engineering',
        institution: 'Mahendra  Institute of Technology',
        description: 'Computer Science & Engineering. Built 15+ full-stack projects.',
        grade: 'CGPA: 8.2/10',
        icon: '🏛️',
        color: '#b44aff',
    },
    {
        year: '2021-2023',
        degree: 'Higher Secondary Education',
        institution: 'sri lathangi vidya mandir',
        description: 'biomathematics',
        icon: '📚',
        color: '#ff2d95',
    },
    {
        year: '2020-2021',
        degree: 'Secondary Education',
        institution: 'sri lathangi vidya mandir',
        description: 'STEM focus. First exposure to programming through Python. Won inter-school science competition.',
        grade: '72%',
        icon: '🔬',
        color: '#00ff88',
    },
];

const certifications = [
    { name: 'AWS Solutions Architect', issuer: 'Amazon', color: '#ff9900' },
    { name: 'Google Cloud Professional', issuer: 'Google', color: '#4285f4' },
    { name: 'Meta Front-End Developer', issuer: 'Meta', color: '#00f5ff' },
    { name: 'TensorFlow Developer', issuer: 'Google', color: '#ff6f00' },
];

export default function Education() {
    const { setRef: setTitleRef, isInView: titleInView } = useInView(0.3);

    return (
        <section id="education" className="section-container relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(180,74,255,0.06) 0%, transparent 70%)' }}
                />
                <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)' }}
                />
            </div>

            <div className="max-w-5xl mx-auto w-full relative z-10">
                {/* Section Header */}
                <motion.div
                    ref={setTitleRef}
                    initial={{ opacity: 0, y: 40 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-neon-purple font-mono text-sm tracking-widest uppercase">
                        02 — Education
                    </span>
                    <h2 className="font-display font-bold text-4xl md:text-6xl mt-4 gradient-text">
                        Learning Journey
                    </h2>
                    <div className="glow-line w-24 mx-auto mt-6" />
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-px"
                        style={{
                            background: 'linear-gradient(180deg, transparent 0%, #00f5ff 15%, #b44aff 50%, #ff2d95 85%, transparent 100%)',
                        }}
                    />

                    <div className="space-y-12">
                        {educationData.map((item, i) => {
                            const isLeft = i % 2 === 0;
                            return (
                                <TimelineItem key={item.year} item={item} index={i} isLeft={isLeft} />
                            );
                        })}
                    </div>
                </div>

                {/* Certifications */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mt-20"
                >
                    <h3 className="font-display font-semibold text-2xl text-center text-white mb-8">
                        <span className="text-neon-cyan">✦</span> Certifications
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {certifications.map((cert, i) => (
                            <motion.div
                                key={cert.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="glass-panel p-5 text-center cursor-default"
                            >
                                <div className="w-10 h-10 mx-auto mb-3 rounded-lg flex items-center justify-center text-lg"
                                    style={{
                                        background: `${cert.color}15`,
                                        border: `1px solid ${cert.color}30`,
                                    }}
                                >
                                    🏅
                                </div>
                                <p className="font-mono text-xs font-semibold" style={{ color: cert.color }}>
                                    {cert.name}
                                </p>
                                <p className="text-gray-500 text-xs mt-1">{cert.issuer}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function TimelineItem({
    item,
    index,
    isLeft,
}: {
    item: (typeof educationData)[0];
    index: number;
    isLeft: boolean;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            className={`relative flex items-center gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
        >
            {/* Timeline dot */}
            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                <div
                    className="w-4 h-4 rounded-full border-2"
                    style={{
                        borderColor: item.color,
                        background: '#050510',
                        boxShadow: `0 0 12px ${item.color}60`,
                    }}
                />
            </div>

            {/* Spacer for mobile */}
            <div className="w-12 md:hidden flex-shrink-0" />

            {/* Content card */}
            <div className={`flex-1 ${isLeft ? 'md:pr-12' : 'md:pl-12'} md:w-1/2`}>
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-panel p-6 relative overflow-hidden group"
                >
                    {/* Glow effect on hover */}
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                            background: `radial-gradient(circle at ${isLeft ? '100%' : '0%'} 50%, ${item.color}08 0%, transparent 60%)`,
                        }}
                    />

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-3">
                            <span className="font-mono text-xs px-3 py-1 rounded-full"
                                style={{
                                    background: `${item.color}15`,
                                    color: item.color,
                                    border: `1px solid ${item.color}30`,
                                }}
                            >
                                {item.year}
                            </span>
                            <span className="text-xl">{item.icon}</span>
                        </div>
                        <h4 className="font-display font-semibold text-lg text-white mb-1">
                            {item.degree}
                        </h4>
                        <p className="font-mono text-xs mb-3" style={{ color: item.color }}>
                            {item.institution}
                        </p>
                        <p className="text-gray-400 text-sm leading-relaxed mb-3">
                            {item.description}
                        </p>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono"
                            style={{
                                background: 'rgba(0,255,136,0.08)',
                                color: '#00ff88',
                                border: '1px solid rgba(0,255,136,0.2)',
                            }}
                        >
                            {item.grade}
                        </span>
                    </div>
                </motion.div>
            </div>

            {/* Empty spacer for the other side on desktop */}
            <div className="hidden md:block flex-1 md:w-1/2" />
        </motion.div>
    );
}
