import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../../hooks/useEffects';

const experiences = [
    {
        title: 'Senior Software Engineer',
        company: 'Tech Corp',
        period: '2023 – Present',
        type: 'Full-time',
        description: 'Leading the frontend architecture team, building scalable micro-frontend systems with React and TypeScript. Optimized performance by 40% across all products.',
        achievements: [
            'Architected micro-frontend system serving 2M+ users',
            'Reduced bundle size by 55% through code splitting',
            'Mentored 8 junior developers',
            'Implemented CI/CD pipeline reducing deploy time by 70%',
        ],
        tech: ['React', 'TypeScript', 'AWS', 'Docker', 'GraphQL'],
        color: '#00f5ff',
    },
    {
        title: 'Full-Stack Developer',
        company: 'StartupX',
        period: '2022 – 2023',
        type: 'Full-time',
        description: 'Built end-to-end features for a fintech SaaS platform. Implemented real-time data visualization and payment processing systems.',
        achievements: [
            'Built real-time analytics dashboard',
            'Integrated Stripe payment processing',
            'Developed RESTful APIs with FastAPI',
            'Achieved 99.9% uptime for critical services',
        ],
        tech: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis'],
        color: '#b44aff',
    },
    {
        title: 'Software Engineering Intern',
        company: 'BigTech Inc.',
        period: '2021 – 2022',
        type: 'Internship',
        description: 'Worked on cloud infrastructure automation and developed internal tools that improved team productivity by 30%.',
        achievements: [
            'Automated cloud infrastructure provisioning',
            'Built internal CLI tools used by 50+ engineers',
            'Contributed to open-source monitoring tools',
        ],
        tech: ['Go', 'Kubernetes', 'Terraform', 'Python'],
        color: '#ff2d95',
    },
];

export default function Resume() {
    const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
    const { setRef: setTitleRef, isInView: titleInView } = useInView(0.3);

    return (
        <section id="resume" className="section-container cosmic-bg">
            <div className="max-w-5xl mx-auto w-full">
                {/* Section Header */}
                <motion.div
                    ref={setTitleRef}
                    initial={{ opacity: 0, y: 40 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-neon-pink font-mono text-sm tracking-widest uppercase">
                        03 — Resume
                    </span>
                    <h2 className="font-display font-bold text-4xl md:text-6xl mt-4 gradient-text">
                        Experience
                    </h2>
                    <div className="glow-line w-24 mx-auto mt-6" />
                </motion.div>

                {/* Download Resume Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn-cosmic inline-flex items-center gap-2"
                    >
                        <span>📄</span>
                        <span>Download Full Resume</span>
                        <motion.span
                            animate={{ y: [0, 3, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            ↓
                        </motion.span>
                    </motion.button>
                </motion.div>

                {/* Experience Cards */}
                <div className="space-y-6">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={exp.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                        >
                            <div
                                className={`glass-panel overflow-hidden transition-all duration-500 cursor-pointer ${expandedIdx === i ? 'neon-border' : ''
                                    }`}
                                onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}
                            >
                                {/* Header */}
                                <div className="p-6 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold"
                                            style={{
                                                background: `${exp.color}12`,
                                                border: `1px solid ${exp.color}30`,
                                                color: exp.color,
                                            }}
                                        >
                                            {exp.company[0]}
                                        </div>
                                        <div>
                                            <h4 className="font-display font-semibold text-white text-lg">
                                                {exp.title}
                                            </h4>
                                            <p className="font-mono text-sm" style={{ color: exp.color }}>
                                                {exp.company}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-mono"
                                            style={{
                                                background: 'rgba(255,255,255,0.05)',
                                                color: '#a0a0d0',
                                                border: '1px solid rgba(255,255,255,0.1)',
                                            }}
                                        >
                                            {exp.period}
                                        </span>
                                        <motion.span
                                            animate={{ rotate: expandedIdx === i ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="text-gray-400 text-xl"
                                        >
                                            ▾
                                        </motion.span>
                                    </div>
                                </div>

                                {/* Expandable content */}
                                <AnimatePresence>
                                    {expandedIdx === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 pb-6 border-t border-white/5 pt-4">
                                                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                                    {exp.description}
                                                </p>

                                                {/* Achievements */}
                                                <div className="mb-4">
                                                    <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">
                                                        Key Achievements
                                                    </p>
                                                    <ul className="space-y-2">
                                                        {exp.achievements.map((ach) => (
                                                            <li key={ach} className="flex items-start gap-2 text-sm text-gray-300">
                                                                <span style={{ color: exp.color }}>▹</span>
                                                                {ach}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Tech stack tags */}
                                                <div className="flex flex-wrap gap-2">
                                                    {exp.tech.map((t) => (
                                                        <span
                                                            key={t}
                                                            className="px-3 py-1 rounded-full text-xs font-mono"
                                                            style={{
                                                                background: `${exp.color}10`,
                                                                color: exp.color,
                                                                border: `1px solid ${exp.color}25`,
                                                            }}
                                                        >
                                                            {t}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
                >
                    {[
                        { label: 'Years Exp.', value: '3+', color: '#00f5ff' },
                        { label: 'Projects', value: '25+', color: '#b44aff' },
                        { label: 'Companies', value: '3', color: '#ff2d95' },
                        { label: 'Hackathons', value: '10+', color: '#00ff88' },
                    ].map((stat) => (
                        <div key={stat.label} className="glass-panel p-5 text-center">
                            <motion.p
                                className="font-display font-bold text-3xl md:text-4xl"
                                style={{ color: stat.color }}
                            >
                                {stat.value}
                            </motion.p>
                            <p className="font-mono text-xs text-gray-500 mt-1 uppercase tracking-wider">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
