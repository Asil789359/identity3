import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
    isLoading: boolean;
}

export default function LoadingScreen({ isLoading }: LoadingScreenProps) {
    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="fixed inset-0 z-[100] flex items-center justify-center"
                    style={{ background: '#050510' }}
                >
                    <div className="text-center">
                        {/* Logo */}
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.6, type: 'spring' }}
                            className="mb-8"
                        >
                            <h1 className="font-display font-black text-5xl gradient-text">
                                IDENTITY³
                            </h1>
                        </motion.div>

                        {/* Loader ring */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="flex justify-center mb-6"
                        >
                            <div className="loader-ring" />
                        </motion.div>

                        {/* Loading text */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="font-mono text-xs text-gray-500 tracking-widest uppercase"
                        >
                            Initializing immersive experience...
                        </motion.p>
                    </div>

                    {/* Corner decorations */}
                    <div className="absolute top-8 left-8 w-12 h-12">
                        <div className="w-full h-px bg-gradient-to-r from-neon-cyan to-transparent" />
                        <div className="h-full w-px bg-gradient-to-b from-neon-cyan to-transparent" />
                    </div>
                    <div className="absolute bottom-8 right-8 w-12 h-12">
                        <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-l from-neon-purple to-transparent" />
                        <div className="absolute bottom-0 right-0 h-full w-px bg-gradient-to-t from-neon-purple to-transparent" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
