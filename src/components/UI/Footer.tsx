import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <footer className="relative py-12 px-4 overflow-hidden">
            {/* Top separator */}
            <div className="glow-line w-full max-w-4xl mx-auto mb-12" />

            <div className="max-w-5xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {/* Brand */}
                    <div>
                        <h3 className="font-display font-bold text-2xl gradient-text mb-3">
                            IDENTITY³
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Crafting immersive digital experiences at the intersection of design,
                            engineering, and innovation.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-gray-400 mb-4">
                            Navigation
                        </h4>
                        <ul className="space-y-2">
                            {['About', 'Education', 'Resume', 'Projects', 'Contact'].map((link) => (
                                <li key={link}>
                                    <a
                                        href={`#${link.toLowerCase()}`}
                                        className="text-gray-500 text-sm hover:text-neon-cyan transition-colors duration-300"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Tech */}
                    <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-gray-400 mb-4">
                            Built With
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {['React', 'Three.js', 'TypeScript', 'Framer Motion', 'Tailwind', 'Vite'].map(
                                (tech) => (
                                    <span
                                        key={tech}
                                        className="px-2 py-1 rounded text-xs font-mono text-gray-500"
                                        style={{
                                            background: 'rgba(255,255,255,0.03)',
                                            border: '1px solid rgba(255,255,255,0.06)',
                                        }}
                                    >
                                        {tech}
                                    </span>
                                )
                            )}
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-600 text-xs font-mono">
                        © {new Date().getFullYear()} IDENTITY³. Built with ♥ and ☕
                    </p>
                    <motion.button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        whileHover={{ y: -3 }}
                        className="text-xs font-mono text-gray-500 hover:text-neon-cyan transition-colors flex items-center gap-1"
                    >
                        Back to Top ↑
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}
