import { motion } from 'framer-motion';
import { useActiveSection, useScrollProgress } from '../../hooks/useEffects';

const sections = [
    { id: 'landing', label: 'Home', icon: '◆' },
    { id: 'about', label: 'About', icon: '◇' },
    { id: 'education', label: 'Education', icon: '▽' },
    { id: 'resume', label: 'Resume', icon: '◈' },
    { id: 'projects', label: 'Projects', icon: '⬡' },
    { id: 'contact', label: 'Contact', icon: '●' },
];

export default function Navigation() {
    const activeSection = useActiveSection(sections.map((s) => s.id));
    const scrollProgress = useScrollProgress();

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            {/* Progress bar */}
            <div className="fixed top-0 left-0 right-0 z-50 h-[2px]">
                <motion.div
                    className="h-full"
                    style={{
                        width: `${scrollProgress * 100}%`,
                        background: 'linear-gradient(90deg, #00f5ff, #b44aff, #ff2d95)',
                    }}
                />
            </div>

            {/* Side navigation dots */}
            <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4">
                {sections.map((section) => (
                    <motion.button
                        key={section.id}
                        onClick={() => scrollTo(section.id)}
                        whileHover={{ scale: 1.3 }}
                        className="group relative flex items-center"
                    >
                        {/* Label tooltip */}
                        <span
                            className="absolute right-8 px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap 
                         opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{
                                background: 'rgba(0,0,0,0.8)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: activeSection === section.id ? '#00f5ff' : '#a0a0d0',
                            }}
                        >
                            {section.label}
                        </span>

                        {/* Dot */}
                        <div
                            className={`nav-dot ${activeSection === section.id ? 'active' : ''}`}
                        />
                    </motion.button>
                ))}
            </nav>

            {/* Mobile bottom nav */}
            <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
                <div
                    className="flex justify-around py-3 px-2"
                    style={{
                        background: 'rgba(5,5,16,0.9)',
                        backdropFilter: 'blur(20px)',
                        borderTop: '1px solid rgba(255,255,255,0.06)',
                    }}
                >
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            onClick={() => scrollTo(section.id)}
                            className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg transition-all ${activeSection === section.id ? 'scale-110' : ''
                                }`}
                        >
                            <span
                                className="text-sm"
                                style={{
                                    color: activeSection === section.id ? '#00f5ff' : '#666',
                                }}
                            >
                                {section.icon}
                            </span>
                            <span
                                className="text-[10px] font-mono"
                                style={{
                                    color: activeSection === section.id ? '#00f5ff' : '#555',
                                }}
                            >
                                {section.label}
                            </span>
                        </button>
                    ))}
                </div>
            </nav>
        </>
    );
}
