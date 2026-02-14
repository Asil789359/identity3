import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../../hooks/useEffects';

const projects = [
    {
        title: 'NeuralVerse AI',
        description: 'AI-powered code generation platform with real-time collaboration. Features multi-model AI inference, live code preview, and team workspaces.',
        tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'OpenAI', 'WebSocket'],
        github: 'https://github.com',
        demo: 'https://demo.com',
        color: '#00f5ff',
        gradient: 'linear-gradient(135deg, #00f5ff20, #4d7cff20)',
        icon: '🤖',
        category: 'AI/ML',
    },
    {
        title: 'CryptoFlow',
        description: 'Real-time cryptocurrency analytics dashboard with predictive modeling. Tracks 500+ tokens with custom alerts and portfolio management.',
        tech: ['Next.js', 'D3.js', 'Node.js', 'Redis', 'PostgreSQL'],
        github: 'https://github.com',
        demo: 'https://demo.com',
        color: '#b44aff',
        gradient: 'linear-gradient(135deg, #b44aff20, #ff2d9520)',
        icon: '📊',
        category: 'FinTech',
    },
    {
        title: 'CloudForge',
        description: 'Infrastructure-as-Code platform with visual pipeline builder. Supports AWS, GCP, and Azure with one-click deployment templates.',
        tech: ['Go', 'React', 'Terraform', 'Docker', 'Kubernetes'],
        github: 'https://github.com',
        demo: 'https://demo.com',
        color: '#ff2d95',
        gradient: 'linear-gradient(135deg, #ff2d9520, #ff990020)',
        icon: '☁️',
        category: 'DevOps',
    },
    {
        title: 'MetaLearn',
        description: 'Adaptive learning platform using spaced repetition and AI tutoring. Personalized learning paths with progress analytics.',
        tech: ['React Native', 'Python', 'TensorFlow', 'Firebase', 'GraphQL'],
        github: 'https://github.com',
        demo: 'https://demo.com',
        color: '#00ff88',
        gradient: 'linear-gradient(135deg, #00ff8820, #00f5ff20)',
        icon: '🧠',
        category: 'EdTech',
    },
    {
        title: 'PixelForge 3D',
        description: 'Browser-based 3D modeling tool with real-time collaboration. Features procedural generation, physics simulation, and WebXR support.',
        tech: ['Three.js', 'WebGL', 'WASM', 'Rust', 'WebRTC'],
        github: 'https://github.com',
        demo: 'https://demo.com',
        color: '#4d7cff',
        gradient: 'linear-gradient(135deg, #4d7cff20, #b44aff20)',
        icon: '🎮',
        category: '3D/WebGL',
    },
    {
        title: 'EcoTrack',
        description: 'Carbon footprint tracking app with IoT sensor integration. Community challenges, sustainability scoring, and actionable insights.',
        tech: ['Flutter', 'Dart', 'Node.js', 'MongoDB', 'MQTT'],
        github: 'https://github.com',
        demo: 'https://demo.com',
        color: '#00ff88',
        gradient: 'linear-gradient(135deg, #00ff8820, #4d7cff20)',
        icon: '🌍',
        category: 'IoT',
    },
];

const categories = ['All', ...new Set(projects.map((p) => p.category))];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);
    const { setRef: setTitleRef, isInView: titleInView } = useInView(0.3);

    const filtered = activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    return (
        <section id="projects" className="section-container relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px]"
                style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 60%)' }}
            />

            <div className="max-w-6xl mx-auto w-full relative z-10">
                {/* Section Header */}
                <motion.div
                    ref={setTitleRef}
                    initial={{ opacity: 0, y: 40 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <span className="text-neon-green font-mono text-sm tracking-widest uppercase">
                        04 — Projects
                    </span>
                    <h2 className="font-display font-bold text-4xl md:text-6xl mt-4 gradient-text">
                        Featured Work
                    </h2>
                    <div className="glow-line w-24 mx-auto mt-6" />
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((cat) => (
                        <motion.button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-4 py-2 rounded-full text-sm font-mono transition-all duration-300 ${activeCategory === cat
                                    ? 'text-cosmic-900'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                            style={{
                                background: activeCategory === cat
                                    ? 'linear-gradient(135deg, #00f5ff, #b44aff)'
                                    : 'rgba(255,255,255,0.05)',
                                border: `1px solid ${activeCategory === cat ? 'transparent' : 'rgba(255,255,255,0.1)'
                                    }`,
                            }}
                        >
                            {cat}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <motion.div
                                key={project.title}
                                layout
                                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: -30 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                onClick={() => setSelectedProject(project)}
                                className="project-card glass-panel cursor-pointer group relative overflow-hidden"
                            >
                                {/* Card header gradient */}
                                <div className="h-40 relative overflow-hidden rounded-t-[19px]"
                                    style={{ background: project.gradient }}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <motion.span
                                            className="text-6xl"
                                            whileHover={{ scale: 1.2, rotate: 10 }}
                                            transition={{ type: 'spring', stiffness: 300 }}
                                        >
                                            {project.icon}
                                        </motion.span>
                                    </div>
                                    {/* Category badge */}
                                    <span
                                        className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-mono"
                                        style={{
                                            background: 'rgba(0,0,0,0.5)',
                                            backdropFilter: 'blur(10px)',
                                            color: project.color,
                                            border: `1px solid ${project.color}40`,
                                        }}
                                    >
                                        {project.category}
                                    </span>
                                </div>

                                {/* Card content */}
                                <div className="p-5">
                                    <h4 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-neon-cyan transition-colors">
                                        {project.title}
                                    </h4>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                                        {project.description}
                                    </p>

                                    {/* Tech tags */}
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {project.tech.slice(0, 4).map((t) => (
                                            <span
                                                key={t}
                                                className="px-2 py-0.5 rounded text-xs font-mono"
                                                style={{
                                                    background: `${project.color}10`,
                                                    color: `${project.color}cc`,
                                                }}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                        {project.tech.length > 4 && (
                                            <span className="px-2 py-0.5 rounded text-xs font-mono text-gray-500">
                                                +{project.tech.length - 4}
                                            </span>
                                        )}
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-3">
                                        <a
                                            href={project.github}
                                            onClick={(e) => e.stopPropagation()}
                                            className="px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all hover:scale-105"
                                            style={{
                                                background: 'rgba(255,255,255,0.05)',
                                                border: '1px solid rgba(255,255,255,0.1)',
                                                color: '#a0a0d0',
                                            }}
                                        >
                                            ◈ GitHub
                                        </a>
                                        <a
                                            href={project.demo}
                                            onClick={(e) => e.stopPropagation()}
                                            className="px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all hover:scale-105"
                                            style={{
                                                background: `${project.color}15`,
                                                border: `1px solid ${project.color}30`,
                                                color: project.color,
                                            }}
                                        >
                                            ▶ Live Demo
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Project Modal */}
                <AnimatePresence>
                    {selectedProject && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4"
                            onClick={() => setSelectedProject(null)}
                        >
                            {/* Backdrop */}
                            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

                            {/* Modal */}
                            <motion.div
                                initial={{ scale: 0.8, y: 50 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.8, y: 50 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                                onClick={(e) => e.stopPropagation()}
                                className="glass-panel-strong max-w-2xl w-full max-h-[80vh] overflow-y-auto relative z-10"
                            >
                                {/* Header */}
                                <div className="h-48 relative overflow-hidden rounded-t-[19px]"
                                    style={{ background: selectedProject.gradient }}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-8xl">{selectedProject.icon}</span>
                                    </div>
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                                    >
                                        ✕
                                    </button>
                                </div>

                                <div className="p-8">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-display font-bold text-2xl text-white">
                                            {selectedProject.title}
                                        </h3>
                                        <span
                                            className="px-3 py-1 rounded-full text-xs font-mono"
                                            style={{
                                                background: `${selectedProject.color}15`,
                                                color: selectedProject.color,
                                                border: `1px solid ${selectedProject.color}30`,
                                            }}
                                        >
                                            {selectedProject.category}
                                        </span>
                                    </div>

                                    <p className="text-gray-400 leading-relaxed mb-6">
                                        {selectedProject.description}
                                    </p>

                                    <div className="mb-6">
                                        <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-3">
                                            Tech Stack
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.tech.map((t) => (
                                                <span
                                                    key={t}
                                                    className="px-3 py-1.5 rounded-lg text-sm font-mono"
                                                    style={{
                                                        background: `${selectedProject.color}10`,
                                                        color: selectedProject.color,
                                                        border: `1px solid ${selectedProject.color}25`,
                                                    }}
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <a
                                            href={selectedProject.github}
                                            className="btn-cosmic flex-1 text-center"
                                        >
                                            ◈ View Source
                                        </a>
                                        <a
                                            href={selectedProject.demo}
                                            className="btn-cosmic flex-1 text-center"
                                            style={{
                                                background: `linear-gradient(135deg, ${selectedProject.color}20, ${selectedProject.color}10)`,
                                                borderColor: `${selectedProject.color}40`,
                                                color: selectedProject.color,
                                            }}
                                        >
                                            ▶ Live Demo
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
