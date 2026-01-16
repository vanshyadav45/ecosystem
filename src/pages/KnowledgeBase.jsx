import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Info, CheckCircle2, AlertTriangle, Leaf, Trash2, ArrowRight, Zap } from 'lucide-react';
import { SectionHeader } from '../components/UI';
import { knowledgeBase } from '../data/knowledgeBase';

const KnowledgeBase = () => {
    const [search, setSearch] = useState('');

    const filteredItems = knowledgeBase.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="section min-h-screen">
            <SectionHeader
                badge="AI Knowledge Hub"
                title="Waste Wisdom Engine"
                subtitle="Search any item to see its environmental impact and get AI-guided disposal instructions."
            />

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-16 px-4">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="text-text-muted group-focus-within:text-primary transition-colors" size={24} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search item (e.g. coffee cup, plastic bottle...)"
                        className="w-full glass bg-white/5 border-white/10 py-5 pl-14 pr-6 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-xl"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <div className="absolute inset-y-0 right-4 flex items-center">
                        <span className="text-[10px] font-bold py-1 px-2 border border-white/10 rounded-md bg-white/5 text-text-muted">AI CLASSIFIER READY</span>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {filteredItems.map((item) => (
                        <motion.div
                            layout
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="glass-card group hover:scale-[1.02] transition-all flex flex-col h-full"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.category === 'Recyclable' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                                        item.category === 'Organic' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                            'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                                    }`}>
                                    {item.category}
                                </span>
                                <Leaf className="text-primary/40 group-hover:text-primary transition-colors" size={20} />
                            </div>

                            <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                            <p className="text-text-muted text-sm mb-6 flex-grow">{item.instructions}</p>

                            <div className="space-y-4 pt-6 border-t border-white/5">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-text-muted font-semibold uppercase">Material</span>
                                    <span className="font-bold">{item.material}</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-text-muted font-semibold uppercase">Carbon Saved</span>
                                    <span className="text-primary font-bold">{item.carbonSaved}</span>
                                </div>

                                {/* AI Note Insight */}
                                <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Zap size={14} className="text-primary" />
                                        <span className="text-[10px] font-bold text-primary uppercase">AI Insight</span>
                                    </div>
                                    <p className="text-[11px] italic text-text-muted leading-relaxed">
                                        "{item.aiNote}"
                                    </p>
                                </div>

                                <button className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold transition-all flex items-center justify-center gap-2 group">
                                    MORE IMPACT DATA <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Empty State */}
            {filteredItems.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20"
                >
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                        <AlertTriangle className="text-text-muted" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Item not found in base</h3>
                    <p className="text-text-muted max-w-sm mx-auto">
                        Our AI is currently learning new item types. Try searching for common items like 'plastic', 'can', or 'paper'.
                    </p>
                </motion.div>
            )}

            {/* Real-time Interaction CTA */}
            <div className="mt-20 glass-card bg-gradient-to-r from-primary/10 via-background to-secondary/10 p-12 text-center border-dashed border-2 border-white/10">
                <h3 className="text-3xl font-black mb-6 italic">Scan & Learn</h3>
                <p className="text-text-muted max-w-2xl mx-auto mb-10 text-lg">
                    Want to classify items in the real world? Download our mobile app to use your camera for real-time computer vision sorting.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <div className="glass px-8 py-3 rounded-2xl flex items-center gap-2 cursor-pointer hover:bg-white/10 transition-all">
                        <Zap size={20} className="text-primary" />
                        <div className="text-left">
                            <div className="text-[10px] font-bold uppercase text-text-muted">Available on</div>
                            <div className="text-sm font-bold">App Store</div>
                        </div>
                    </div>
                    <div className="glass px-8 py-3 rounded-2xl flex items-center gap-2 cursor-pointer hover:bg-white/10 transition-all">
                        <Zap size={20} className="text-primary" />
                        <div className="text-left">
                            <div className="text-[10px] font-bold uppercase text-text-muted">Available on</div>
                            <div className="text-sm font-bold">Google Play</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default KnowledgeBase;
