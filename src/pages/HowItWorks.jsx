import React from 'react';
import { motion } from 'framer-motion';
import { Database, Cpu, Search, CheckCircle2, Waves, ArrowDown, Activity, Sparkles } from 'lucide-react';
import { SectionHeader } from '../components/UI';

const HowItWorks = () => {
    const steps = [
        {
            title: "Data Acquisition",
            desc: "Sensors, IoT bins, and footfall trackers gather real-time data on waste levels and disposal patterns across the campus.",
            icon: <Database className="text-blue-400" />,
            tag: "Sensors & IoT"
        },
        {
            title: "Preprocessing & Cleaning",
            desc: "Raw data is normalized, missing values are imputed using KNN techniques, and noise is filtered to ensure high-quality ML inputs.",
            icon: <Waves className="text-cyan-400" />,
            tag: "Feature Eng."
        },
        {
            title: "ML Model Processing",
            desc: "Our ensemble models (XGBoost + LSTM) analyze temporal patterns and spatial correlations to predict future waste generation.",
            icon: <Cpu className="text-purple-400" />,
            tag: "Neural Networks"
        },
        {
            title: "Computer Vision Sorting",
            desc: "Image recognition models classify waste types (paper, plastic, organic) with 94%+ accuracy for optimized sorting guidance.",
            icon: <Search className="text-emerald-400" />,
            tag: "CNN & Yolov8"
        },
        {
            title: "Insight Generation",
            desc: "The AI dashboard presents actionable recommendations, optimized routes, and behavioral nudges for administrators.",
            icon: <Activity className="text-orange-400" />,
            tag: "Bio-Feedback"
        }
    ];

    return (
        <div className="section min-h-screen">
            <SectionHeader
                badge="The Technology"
                title="Inside the AI Engine"
                subtitle="Our multi-layered machine learning pipeline transforms raw environmental data into sustainable actions."
            />

            <div className="relative max-w-4xl mx-auto py-12">
                {/* Progress Line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/50 via-secondary/50 to-primary/50 hidden md:block -translate-x-1/2"></div>

                {steps.map((step, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 }}
                        className={`flex flex-col md:flex-row items-center gap-12 mb-24 relative z-10 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                    >
                        <div className="flex-1 text-center md:text-right">
                            {i % 2 === 1 ? (
                                <div className="md:text-left">
                                    <span className="text-xs font-bold text-primary px-3 py-1 rounded-full bg-primary/10 mb-4 inline-block">{step.tag}</span>
                                    <h3 className="text-2xl font-black mb-4">{step.title}</h3>
                                    <p className="text-text-muted leading-relaxed">{step.desc}</p>
                                </div>
                            ) : (
                                <>
                                    <span className="text-xs font-bold text-primary px-3 py-1 rounded-full bg-primary/10 mb-4 inline-block">{step.tag}</span>
                                    <h3 className="text-2xl font-black mb-4">{step.title}</h3>
                                    <p className="text-text-muted leading-relaxed">{step.desc}</p>
                                </>
                            )}
                        </div>

                        <div className="w-16 h-16 rounded-full bg-surface border-4 border-white/10 flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                            {step.icon}
                        </div>

                        <div className="flex-1 hidden md:block">
                            {/* Spacer for alternating layout */}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="glass-card text-center p-12 overflow-hidden relative"
                >
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 animate-pulse"></div>
                    <Sparkles className="text-accent mx-auto mb-6" size={40} />
                    <h3 className="text-3xl font-bold mb-6">Continuous Learning</h3>
                    <p className="text-text-muted max-w-2xl mx-auto text-lg mb-8">
                        Our models are updated weekly based on real-world feedback loops and drift detection algorithms, ensuring reliability as campus behaviors evolve.
                    </p>
                    <div className="flex justify-center gap-4">
                        <div className="glass px-6 py-3 rounded-2xl flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-primary" />
                            <span className="text-sm font-semibold">Active Learning</span>
                        </div>
                        <div className="glass px-6 py-3 rounded-2xl flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-primary" />
                            <span className="text-sm font-semibold">Model Drift Monitor</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default HowItWorks;
