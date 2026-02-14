import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useEffects';

export default function Contact() {
    const { setRef: setTitleRef, isInView: titleInView } = useInView(0.3);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSending, setIsSending] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
            newErrors.email = 'Invalid email format';
        if (!formData.message.trim()) newErrors.message = 'Message is required';
        else if (formData.message.length < 10)
            newErrors.message = 'Message must be at least 10 characters';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSending(true);
        // Simulating API call
        await new Promise((res) => setTimeout(res, 1500));
        setIsSending(false);
        setIsSent(true);
        setFormData({ name: '', email: '', message: '' });

        setTimeout(() => setIsSent(false), 4000);
    };

    const contactInfo = [
        { icon: '📧', label: 'Email', value: 'hello@identity3.dev', color: '#00f5ff' },
        { icon: '📍', label: 'Location', value: 'India', color: '#b44aff' },
        { icon: '💼', label: 'Status', value: 'Open to Opportunities', color: '#00ff88' },
        { icon: '🕐', label: 'Response Time', value: '< 24 hours', color: '#ff2d95' },
    ];

    return (
        <section id="contact" className="section-container cosmic-bg">
            <div className="max-w-5xl mx-auto w-full">
                {/* Section Header */}
                <motion.div
                    ref={setTitleRef}
                    initial={{ opacity: 0, y: 40 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-neon-blue font-mono text-sm tracking-widest uppercase">
                        05 — Contact
                    </span>
                    <h2 className="font-display font-bold text-4xl md:text-6xl mt-4 gradient-text">
                        Let's Connect
                    </h2>
                    <p className="text-gray-400 mt-4 max-w-md mx-auto">
                        Have a project in mind? Let's build something extraordinary together.
                    </p>
                    <div className="glow-line w-24 mx-auto mt-6" />
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Left: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="space-y-4 mb-8">
                            {contactInfo.map((info, i) => (
                                <motion.div
                                    key={info.label}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    whileHover={{ x: 5 }}
                                    className="glass-panel p-4 flex items-center gap-4"
                                >
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                                        style={{
                                            background: `${info.color}10`,
                                            border: `1px solid ${info.color}25`,
                                        }}
                                    >
                                        {info.icon}
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono uppercase tracking-wider text-gray-500">
                                            {info.label}
                                        </p>
                                        <p className="font-body text-white text-sm">{info.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Social links bottom */}
                        <div className="glass-panel p-6">
                            <p className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-4">
                                Find me on
                            </p>
                            <div className="flex gap-3">
                                {[
                                    { name: 'GitHub', icon: '◈', color: '#e0e0ff' },
                                    { name: 'LinkedIn', icon: '◆', color: '#4d7cff' },
                                    { name: 'Twitter', icon: '◇', color: '#00f5ff' },
                                    { name: 'Discord', icon: '●', color: '#b44aff' },
                                ].map((social) => (
                                    <motion.a
                                        key={social.name}
                                        href="#"
                                        whileHover={{ scale: 1.15, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-11 h-11 rounded-xl flex items-center justify-center text-base cursor-pointer transition-all"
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

                    {/* Right: Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <form onSubmit={handleSubmit} className="glass-panel-strong p-8 relative overflow-hidden">
                            {/* Decorative glow */}
                            <div className="absolute -top-20 -left-20 w-40 h-40 rounded-full"
                                style={{ background: 'radial-gradient(circle, rgba(180,74,255,0.1) 0%, transparent 70%)' }}
                            />

                            <div className="relative z-10 space-y-5">
                                {/* Name */}
                                <div>
                                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl text-sm font-body text-white placeholder-gray-600 outline-none transition-all focus:ring-1"
                                        style={{
                                            background: 'rgba(255,255,255,0.04)',
                                            border: `1px solid ${errors.name ? '#ff2d95' : 'rgba(255,255,255,0.1)'}`,
                                        }}
                                        placeholder="John Doe"
                                    />
                                    {errors.name && (
                                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs mt-1 text-neon-pink">
                                            {errors.name}
                                        </motion.p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl text-sm font-body text-white placeholder-gray-600 outline-none transition-all focus:ring-1"
                                        style={{
                                            background: 'rgba(255,255,255,0.04)',
                                            border: `1px solid ${errors.email ? '#ff2d95' : 'rgba(255,255,255,0.1)'}`,
                                        }}
                                        placeholder="john@example.com"
                                    />
                                    {errors.email && (
                                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs mt-1 text-neon-pink">
                                            {errors.email}
                                        </motion.p>
                                    )}
                                </div>

                                {/* Message */}
                                <div>
                                    <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                                        Your Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={5}
                                        className="w-full px-4 py-3 rounded-xl text-sm font-body text-white placeholder-gray-600 outline-none transition-all resize-none focus:ring-1"
                                        style={{
                                            background: 'rgba(255,255,255,0.04)',
                                            border: `1px solid ${errors.message ? '#ff2d95' : 'rgba(255,255,255,0.1)'}`,
                                        }}
                                        placeholder="Tell me about your project..."
                                    />
                                    {errors.message && (
                                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs mt-1 text-neon-pink">
                                            {errors.message}
                                        </motion.p>
                                    )}
                                </div>

                                {/* Submit */}
                                <motion.button
                                    type="submit"
                                    disabled={isSending}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-cosmic w-full py-4 text-center relative overflow-hidden disabled:opacity-70"
                                >
                                    {isSending ? (
                                        <motion.span
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                            className="inline-block"
                                        >
                                            ◌
                                        </motion.span>
                                    ) : isSent ? (
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="text-neon-green"
                                        >
                                            ✓ Message Sent Successfully!
                                        </motion.span>
                                    ) : (
                                        '🚀 Send Message'
                                    )}
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
