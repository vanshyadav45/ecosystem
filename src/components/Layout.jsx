import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen relative">
            {/* Dynamic Background */}
            <div className="fixed inset-0 z-[-2] bg-[#020617]"></div>
            <div className="fixed inset-0 z-[-1] opacity-30">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-secondary/10 blur-[130px] rounded-full"></div>
            </div>

            {/* Grain Overlay */}
            <div className="fixed inset-0 z-[-1] pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

            <Navbar />

            <main className="pt-28">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {children}
                </motion.div>
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
