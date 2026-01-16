import React from 'react';
import { Leaf, Twitter, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative bg-surface mt-20 border-t border-glass-border pt-16 pb-8 px-6 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <Leaf className="text-primary" size={28} />
                        <span className="text-2xl font-extrabold tracking-tight font-heading">
                            EcoSense <span className="text-primary">AI</span>
                        </span>
                    </div>
                    <p className="text-text-muted text-sm leading-relaxed max-w-xs">
                        Empowering institutions with AI-driven insights to achieve zero-waste goals and foster a culture of sustainability.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors">
                            <Twitter size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors">
                            <Github size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors">
                            <Linkedin size={18} />
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Platform</h4>
                    <ul className="space-y-4 text-text-muted text-sm">
                        <li><a href="#" className="hover:text-primary transition-colors">Waste Prediction</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Classification API</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Smart Recommendations</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Campus Dashboard</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Resources</h4>
                    <ul className="space-y-4 text-text-muted text-sm">
                        <li><a href="#" className="hover:text-primary transition-colors">Technical Docs</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Sustainability Guide</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">ML Research</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Open Data</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Stay Updated</h4>
                    <p className="text-text-muted text-sm mb-4">Subscribe to our newsletter for latest green tech updates.</p>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="bg-white/5 border border-glass-border px-4 py-2 rounded-xl text-sm flex-grow focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                        <button className="bg-primary p-3 rounded-xl hover:bg-primary-dark transition-colors">
                            <Mail size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4 text-sm text-text-muted">
                <p>© 2026 EcoSense AI. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-primary">Privacy Policy</a>
                    <a href="#" className="hover:text-primary">Terms of Service</a>
                </div>
                <button
                    onClick={scrollToTop}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-all transform hover:-translate-y-1"
                >
                    <ArrowUp size={18} />
                </button>
            </div>
        </footer>
    );
};

export default Footer;
