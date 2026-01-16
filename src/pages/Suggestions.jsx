import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ArrowUpRight, Leaf, Coffee, Car, Trash2, Zap } from 'lucide-react';
import { SectionHeader } from '../components/UI';

const Suggestions = () => {
    const recommendations = [
        {
            title: "Switch to Compostable Liners",
            category: "Material",
            impact: "High",
            desc: "Replacing standard bin liners in Dining Hall A with biodegradable alternatives could reduce plastic waste by 1.2 tons annually.",
            icon: <Trash2 className="text-emerald-400" />,
            tag: "Urgent"
        },
        {
            title: "Optimized Collection Schedule",
            category: "Logistics",
            impact: "Medium",
            desc: "Our AI predicts low fill levels on Monday mornings. Delaying pickup by 4 hours can save 15% on fuel costs and carbon emissions.",
            icon: <Zap className="text-yellow-400" />,
            tag: "Efficiency"
        },
        {
            title: "Reusable Cup Incentive",
            category: "Behavioral",
            impact: "High",
            desc: "Data shows 60% of waste in Student Union is single-use coffee cups. Implementing a $0.20 discount for reusables can halve this.",
            icon: <Coffee className="text-blue-400" />,
            tag: "Community"
        },
        {
            title: "Sensor-Based Compactor",
            category: "Hardware",
            impact: "Very High",
            desc: "Installing an AI-driven compactor at the central loading dock can reduce the number of truck trips from 12 to 5 per week.",
            icon: <Leaf className="text-green-500" />,
            tag: "Investment"
        },
        {
            title: "Paperless Admin Initiative",
            category: "Policy",
            impact: "Low",
            desc: "Digitizing and streamlining the student registration process can save 40,000 sheets of paper per semester.",
            icon: <Zap className="text-violet-400" />,
            tag: "Policy"
        },
        {
            title: "Electric Waste Vehicles",
            category: "Infra",
            impact: "High",
            desc: "Transitioning the campus waste fleet to electric will zero out tailpipe emissions from waste collection operations.",
            icon: <Car className="text-cyan-400" />,
            tag: "Future"
        }
    ];

    return (
        <div className="section min-h-screen">
            <SectionHeader
                badge="AI Insights"
                title="Smart Recommendations"
                subtitle="Data-driven suggestions to optimize your sustainability performance and reduce environmental footprint."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendations.map((rec, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card group hover:scale-[1.02] transition-all relative overflow-hidden"
                    >
                        {/* Decoration */}
                        <div className={`absolute top-0 right-0 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity bg-gradient-to-br from-primary to-secondary rounded-bl-full`}></div>

                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 glass rounded-2xl">
                                {rec.icon}
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 glass rounded-md border border-white/5">
                                {rec.impact} Impact
                            </span>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <span className="text-xs font-bold text-primary mb-1 inline-block">{rec.category}</span>
                                <h3 className="text-xl font-bold">{rec.title}</h3>
                            </div>
                            <p className="text-text-muted text-sm leading-relaxed">
                                {rec.desc}
                            </p>

                            <div className="pt-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                                    <span className="text-xs font-semibold text-text-muted">{rec.tag}</span>
                                </div>
                                <button className="text-primary flex items-center gap-1 text-sm font-bold group-hover:gap-2 transition-all">
                                    Analyze <ArrowUpRight size={16} />
                                </button>
                            </div>
                        </div>

                        {/* AI Confidence Indicator */}
                        <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-3">
                            <div className="flex-grow h-1 bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '85%' }}
                                    className="h-full bg-primary/50"
                                ></motion.div>
                            </div>
                            <span className="text-[10px] font-bold text-text-muted">85% Confidence</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-20 glass-card bg-primary/5 border-primary/20 p-8 md:p-12 text-center">
                <div className="w-16 h-16 rounded-full glass flex items-center justify-center mx-auto mb-6 text-primary">
                    <Lightbulb size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Have a custom goal?</h3>
                <p className="text-text-muted mb-8 max-w-xl mx-auto">
                    Tell our AI about your specific targets (e.g., "Reduce plastic by 50% by 2027") and we'll generate a custom roadmap for you.
                </p>
                <button
                    onClick={() => alert("AI Simulation Engine is preparing your custom roadmap. This will analyze your specific targets against historical campus data.")}
                    className="btn btn-primary px-10"
                >
                    Start custom simulation
                </button>
            </div>
        </div>
    );
};

export default Suggestions;
