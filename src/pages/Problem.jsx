import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, TrendingUp, Info, Globe, Building2, Users } from 'lucide-react';
import { SectionHeader } from '../components/UI';

const Problem = () => {
    const problems = [
        {
            title: "Global Mismanagement",
            desc: "Over 2 billion tons of municipal solid waste are produced annually. At least 33% is not managed in an environmentally safe manner.",
            icon: <Globe size={24} className="text-red-400" />,
            stat: "2.01B Tons",
            label: "Annual Waste"
        },
        {
            title: "Campus Contamination",
            desc: "University campuses struggle with high contamination rates in recycling bins, often reaching 40% due to improper sorting.",
            icon: <Building2 size={24} className="text-orange-400" />,
            stat: "40%",
            label: "Contamination"
        },
        {
            title: "High Operational Costs",
            desc: "Inefficient collection routes and lack of data lead to excessive fuel consumption and resource wastage in waste logistics.",
            icon: <TrendingUp size={24} className="text-yellow-400" />,
            stat: "$200k/yr",
            label: "Avg. Campus Spend"
        }
    ];

    return (
        <div className="section min-h-screen">
            <SectionHeader
                badge="The Challenge"
                title="The Invisible Crisis"
                subtitle="Waste mismanagement is a silent driver of climate change. Understanding the scale of the problem is the first step toward a solution."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                >
                    <div className="flex gap-4 items-start p-6 glass-card border-l-4 border-l-red-500">
                        <AlertCircle className="text-red-500 shrink-0" size={32} />
                        <div>
                            <h3 className="text-xl font-bold mb-2">Linear Economy Failure</h3>
                            <p className="text-text-muted">The traditional 'take-make-waste' model is reaching its breaking point. Earth's resources are finite, yet our current disposal methods treat them as infinite.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start p-6 glass-card border-l-4 border-l-orange-500">
                        <Users className="text-orange-500 shrink-0" size={32} />
                        <div>
                            <h3 className="text-xl font-bold mb-2">Behavioral Barriers</h3>
                            <p className="text-text-muted">Most people want to recycle correctly but are confused by inconsistent signage and complex classification rules. Awareness alone is not enough.</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative"
                >
                    <div className="aspect-square glass-card rounded-full flex items-center justify-center p-12 border-dashed border-2 border-white/10">
                        <div className="text-center space-y-4">
                            <div className="text-6xl font-black text-red-500">80%</div>
                            <p className="text-lg font-semibold">Of ocean plastic comes from <br />land-based sources</p>
                            <div className="w-24 h-1 bg-red-500/20 mx-auto"></div>
                        </div>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-3xl rounded-full"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/5 blur-[100px] rounded-full"></div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {problems.map((p, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 glass rounded-xl">{p.icon}</div>
                            <div className="text-right">
                                <div className="text-2xl font-black text-primary">{p.stat}</div>
                                <div className="text-xs text-text-muted uppercase tracking-widest">{p.label}</div>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                        <p className="text-text-muted text-sm leading-relaxed">{p.desc}</p>
                    </motion.div>
                ))}
            </div>

            <div className="mt-24 p-12 glass-card bg-surface/50 border-dashed border-2 border-white/5 text-center">
                <h3 className="text-2xl font-bold mb-6 italic">"We cannot manage what we do not measure."</h3>
                <p className="text-text-muted max-w-3xl mx-auto">
                    EcoSense AI addresses these problems by providing the granular data and predictive insights needed to transition from a linear to a circular economy.
                </p>
            </div>
        </div>
    );
};

export default Problem;
