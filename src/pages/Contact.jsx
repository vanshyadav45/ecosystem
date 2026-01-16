import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, Github, Send, Globe, Zap, Target, Search, CheckCircle2, ArrowRight } from 'lucide-react';
import { SectionHeader } from '../components/UI';

const Contact = () => {
    const [formState, setFormState] = useState({ name: '', email: '', org: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormState({ name: '', email: '', org: '', message: '' });
        }, 2000);
    };

    const roadmap = [
        { quarter: "Q1 2026", title: "Regional Expansion", desc: "Scaling to 5 additional universities in the Tri-State area and deploying 2k+ sensors.", icon: <Globe className="text-blue-400" /> },
        { quarter: "Q2 2026", title: "EcoSense Marketplace", desc: "Integrating a circular marketplace where campus items can be shared, sold, or recycled.", icon: <Zap className="text-yellow-400" /> },
        { quarter: "Q3 2026", title: "Predictive Policy Engine", desc: "Drafting city-level waste policies using AI simulations of carbon footprints.", icon: <Target className="text-red-400" /> },
        { quarter: "Q4 2026", title: "Zero-Waste Certification", desc: "Launching a blockchain-verified sustainability certificate for institutions.", icon: <Search className="text-emerald-400" /> }
    ];

    return (
        <div className="section min-h-screen">
            <SectionHeader
                badge="Connect"
                title="Scaling the Impact"
                subtitle="Our vision is to bring zero-waste intelligence to every major institution globally. Join us on this journey."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="glass-card p-10 relative overflow-hidden"
                >
                    <AnimatePresence mode="wait">
                        {!isSubmitted ? (
                            <motion.div
                                key="form"
                                initial={{ opacity: 1 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                    <Mail className="text-primary" /> Get in Touch
                                </h3>
                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-text-muted uppercase">Full Name</label>
                                            <input
                                                required
                                                type="text"
                                                value={formState.name}
                                                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                                placeholder="John Doe"
                                                className="w-full glass bg-white/5 border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-text-muted uppercase">Email Address</label>
                                            <input
                                                required
                                                type="email"
                                                value={formState.email}
                                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                                placeholder="john@university.edu"
                                                className="w-full glass bg-white/5 border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-text-muted uppercase">Organization</label>
                                        <input
                                            type="text"
                                            value={formState.org}
                                            onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                                            placeholder="Sustainability Dept."
                                            className="w-full glass bg-white/5 border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-text-muted uppercase">Message</label>
                                        <textarea
                                            required
                                            rows="4"
                                            value={formState.message}
                                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                            placeholder="How can we help you achieve your goals?"
                                            className="w-full glass bg-white/5 border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                                        ></textarea>
                                    </div>
                                    <button
                                        disabled={isSubmitting}
                                        className="btn btn-primary w-full py-4 text-lg font-bold disabled:opacity-50"
                                    >
                                        {isSubmitting ? "Sending..." : "Send Message"} <Send size={18} />
                                    </button>
                                </form>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12"
                            >
                                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                                    <CheckCircle2 size={48} />
                                </div>
                                <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                                <p className="text-text-muted mb-8 text-lg leading-relaxed">
                                    Thank you for reaching out. Our team will get back to you within 24 hours to discuss your sustainability goals.
                                </p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="btn btn-glass px-8"
                                >
                                    Send another message
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Info & Vision */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="space-y-12"
                >
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold italic text-primary">Global Vision</h3>
                        <p className="text-text-muted leading-relaxed text-lg">
                            By 2030, we aim to eliminate 10 million tons of preventable landfill waste through democratized AI tools. Our platform is designed to scale horizontally across diverse urban environments.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-primary"><MapPin /></div>
                                <div>
                                    <div className="text-sm font-bold">Headquarters</div>
                                    <div className="text-xs text-text-muted">InnoTech Park, Block Green-4, Silicon Valley, CA</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-secondary"><Phone /></div>
                                <div>
                                    <div className="text-sm font-bold">Partnership Enquiries</div>
                                    <div className="text-xs text-text-muted">+1 (800) ECO-SENSE</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 glass-card border-dashed border-2 border-primary/20 bg-primary/5">
                        <h4 className="font-bold mb-4 flex items-center gap-2">
                            <Github size={18} /> Open Research
                        </h4>
                        <p className="text-sm text-text-muted mb-6">
                            We believe in transparent AI. Access our whitepapers and sanitized datasets on GitHub to contribute to the global sustainability movement.
                        </p>
                        <button className="text-primary font-bold text-sm flex items-center gap-2 hover:translate-x-1 transition-transform group">
                            Explore GitHub Repo <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </motion.div>
            </div>

            <div>
                <h3 className="text-3xl font-black mb-16 text-center">Product Roadmap</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {roadmap.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card relative pt-12 group hover:border-primary/50"
                        >
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-primary bg-surface shadow-xl group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <div className="text-center">
                                <div className="text-xs font-black text-primary uppercase mb-2">{item.quarter}</div>
                                <h4 className="text-lg font-bold mb-3">{item.title}</h4>
                                <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Contact;
