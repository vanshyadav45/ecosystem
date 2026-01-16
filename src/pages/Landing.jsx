import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Recycle, Zap, Globe, ShieldCheck, BarChart3, TrendingUp } from 'lucide-react';
import { Sticker, SectionHeader } from '../components/UI';
import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
                <Sticker icon={Leaf} top="15%" left="10%" size={60} rotate={-15} delay={0.2} />
                <Sticker icon={Recycle} bottom="20%" right="10%" size={50} rotate={20} delay={0.4} />
                <Sticker icon={Zap} top="30%" right="15%" size={40} rotate={10} delay={0.6} />

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto space-y-8 relative z-10"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        AI-Powered Sustainability for a Greener Future
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tighter">
                        Smart Data for a <br />
                        <span className="gradient-text">Zero-Waste</span> World
                    </h1>

                    <p className="text-text-muted text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
                        Harnessing Machine Learning to predict, classify, and optimize waste management for institutions and cities.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
                        <Link to="/dashboard" className="btn btn-primary text-lg px-10 py-4 w-full sm:w-auto">
                            Open AI Dashboard <ArrowRight size={20} />
                        </Link>
                        <Link to="/knowledge" className="btn btn-glass text-lg px-10 py-4 w-full sm:w-auto">
                            Search Knowledge Hub
                        </Link>
                    </div>
                </motion.div>

                {/* Hero Visual Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-20 w-full max-w-5xl px-4"
                >
                    <div className="glass-card p-4 md:p-8 rounded-[32px] border-t-white/10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <span className="text-sm text-text-muted">Total Waste Tracked</span>
                                    <span className="text-xl font-bold text-primary">12.4 Tons</span>
                                </div>
                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '75%' }}
                                        className="h-full bg-primary"
                                    ></motion.div>
                                </div>
                            </div>
                            <div className="space-y-4 border-l border-white/5 md:pl-6">
                                <div className="flex justify-between items-end">
                                    <span className="text-sm text-text-muted">Impact Score</span>
                                    <span className="text-xl font-bold text-secondary">A+</span>
                                </div>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <div key={i} className={`h-8 flex-grow rounded-sm ${i <= 4 ? 'bg-secondary/40' : 'bg-white/5'}`}></div>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4 border-l border-white/5 md:pl-6">
                                <div className="flex justify-between items-end">
                                    <span className="text-sm text-text-muted">AI Confidence</span>
                                    <span className="text-xl font-bold text-accent">98.2%</span>
                                </div>
                                <div className="grid grid-cols-6 gap-1">
                                    {Array.from({ length: 12 }).map((_, i) => (
                                        <div key={i} className={`h-4 rounded-sm ${Math.random() > 0.3 ? 'bg-primary/20' : 'bg-white/5'}`}></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Stats Section */}
            <section className="section bg-surface/50">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { label: 'Global Waste Reduction', val: '25%', icon: <Globe className="text-blue-400" /> },
                        { label: 'ML Prediction Accuracy', val: '94%', icon: <Zap className="text-yellow-400" /> },
                        { label: 'Carbon Saved (CO2)', val: '4.2k', icon: <Leaf className="text-emerald-400" /> },
                        { label: 'Campus Adoption', val: '120+', icon: <BarChart3 className="text-violet-400" /> },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card text-center"
                        >
                            <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center mx-auto mb-4">
                                {stat.icon}
                            </div>
                            <h3 className="text-3xl font-bold mb-1">{stat.val}</h3>
                            <p className="text-text-muted text-sm">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Problem/Solution Preview */}
            <section className="section">
                <SectionHeader
                    badge="The Platform"
                    title="From Messy Data to Clean Impact"
                    subtitle="We use advanced neural networks to streamline sustainability efforts for modern organizations."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="glass-card group hover:border-primary/30 transition-all">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <TrendingUp className="text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Predictive Analytics</h3>
                        <p className="text-text-muted leading-relaxed">
                            Forecast waste generation patterns based on footfall, events, and seasonal data to optimize collection routes.
                        </p>
                    </div>
                    <div className="glass-card group hover:border-secondary/30 transition-all">
                        <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Recycle className="text-secondary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Real-time Classification</h3>
                        <p className="text-text-muted leading-relaxed">
                            Automated sorting suggestions using computer vision to reduce contamination in recycling streams.
                        </p>
                    </div>
                    <div className="glass-card group hover:border-accent/30 transition-all">
                        <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <ShieldCheck className="text-accent" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Policy Simulation</h3>
                        <p className="text-text-muted leading-relaxed">
                            Predict the impact of new sustainability policies before implementing them across your campus or city.
                        </p>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="section pb-32">
                <div className="glass-card bg-gradient-to-br from-primary/20 to-secondary/10 p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                    <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to revolutionize your sustainability?</h2>
                    <p className="text-text-muted text-xl mb-12 max-w-2xl mx-auto">
                        Join 50+ universities and 12 cities using EcoSense AI to achieve their net-zero targets.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/dashboard" className="btn btn-primary px-12 py-4 text-xl font-bold">Launch Project</Link>
                        <Link to="/contact" className="btn btn-glass px-12 py-4 text-xl">Book a Demo</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
