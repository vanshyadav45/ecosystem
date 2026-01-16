import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, Target, Award, ArrowRight, CheckCircle2, Quote } from 'lucide-react';
import { SectionHeader } from '../components/UI';

const CaseStudy = () => {
    return (
        <div className="section min-h-screen">
            <SectionHeader
                badge="Success Story"
                title="EcoSense at Westview University"
                subtitle="How a leading research institution reduced its waste-to-landfill ratio by 35% in just six months."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                >
                    <div className="space-y-4">
                        <h3 className="text-3xl font-black">The Challenge</h3>
                        <p className="text-text-muted leading-relaxed">
                            Westview University, home to 25,000 students, faced surging waste management costs and a stagnant 22% recycling rate. Despite numerous awareness campaigns, contamination in student housing remain highly problematic, leading to entire truckloads of recycling being rejected.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass-card p-4 border-l-4 border-l-red-500">
                            <div className="text-xs font-bold text-text-muted uppercase mb-1">Before AI</div>
                            <div className="text-2xl font-black">22%</div>
                            <div className="text-xs text-text-muted">Recycling Rate</div>
                        </div>
                        <div className="glass-card p-4 border-l-4 border-l-red-500">
                            <div className="text-xs font-bold text-text-muted uppercase mb-1">Annual Cost</div>
                            <div className="text-2xl font-black">$450k</div>
                            <div className="text-xs text-text-muted">Waste Ops</div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-3xl font-black">The Implementation</h3>
                        <p className="text-text-muted leading-relaxed">
                            In Fall 2025, Westview deployed **EcoSense AI** across 12 major academic buildings and 4 residential halls. Using a mix of IoT fill-level sensors and computer-vision checkout kiosks in dining areas, the university began collecting granular waste data for the first time.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="glass-card p-8 md:p-12 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4">
                        <Building2 className="text-primary/20" size={60} />
                    </div>
                    <h4 className="text-2xl font-bold mb-8">Deployment Stats</h4>
                    <div className="space-y-6">
                        {[
                            { label: 'IoT Sensors Installed', val: '450', progress: 100 },
                            { label: 'Campus Coverage', val: '85%', progress: 85 },
                            { label: 'User Engagement', val: '12k Students', progress: 48 },
                        ].map((item, i) => (
                            <div key={i}>
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm font-semibold">{item.label}</span>
                                    <span className="text-sm font-bold text-primary">{item.val}</span>
                                </div>
                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${item.progress}%` }}
                                        className="h-full bg-primary"
                                    ></motion.div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 p-6 glass rounded-2xl border border-primary/20 bg-primary/5">
                        <Quote className="text-primary mb-4" size={24} />
                        <p className="text-sm italic mb-4">"The predictive analytics changed everything. We no longer send trucks to empty half-full bins, and students are actually sorting their waste because the AI kiosks make it interactive."</p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/10"></div>
                            <div>
                                <div className="text-sm font-bold">Dr. Sarah Jenning</div>
                                <div className="text-[10px] text-text-muted uppercase">Director of Sustainability, Westview</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="mb-24">
                <h3 className="text-3xl font-black text-center mb-12">The Transformation</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="glass-card text-center p-8 border-t-4 border-t-emerald-500">
                        <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6 text-emerald-500">
                            <Target size={24} />
                        </div>
                        <div className="text-4xl font-black mb-2 text-emerald-500">35%</div>
                        <p className="font-bold mb-2">Landfill Reduction</p>
                        <p className="text-text-muted text-sm">Achieved through AI-guided sorting kiosks and targeted education campaigns.</p>
                    </div>
                    <div className="glass-card text-center p-8 border-t-4 border-t-blue-500">
                        <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-6 text-blue-500">
                            <Calendar size={24} />
                        </div>
                        <div className="text-4xl font-black mb-2 text-blue-500">$85k</div>
                        <p className="font-bold mb-2">Operational Savings</p>
                        <p className="text-text-muted text-sm">Saved in the first 6 months by optimizing fuel and labor through predictive scheduling.</p>
                    </div>
                    <div className="glass-card text-center p-8 border-t-4 border-t-violet-500">
                        <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center mx-auto mb-6 text-violet-500">
                            <Award size={24} />
                        </div>
                        <div className="text-4xl font-black mb-2 text-violet-500">A+</div>
                        <p className="font-bold mb-2">Impact Rating</p>
                        <p className="text-text-muted text-sm">The university received the regional 'Green Innovator' award following the deployment.</p>
                    </div>
                </div>
            </div>

            <div className="text-center">
                <button className="btn btn-primary px-12 py-4 text-xl">
                    Download Full Report <ArrowRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default CaseStudy;
