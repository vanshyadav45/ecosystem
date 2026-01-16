import React from 'react';
import { motion } from 'framer-motion';

export const Sticker = ({ icon: Icon, color = 'var(--primary)', size = 48, top, left, right, bottom, rotate = 0, delay = 0 }) => {
    return (
        <motion.div
            className="sticker floating"
            style={{ top, left, right, bottom, color }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 0.15, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.8 }}
        >
            <Icon size={size} style={{ transform: `rotate(${rotate}deg)` }} />
        </motion.div>
    );
};

export const SectionHeader = ({ title, subtitle, badge }) => (
    <div className="text-center mb-16 space-y-4">
        {badge && (
            <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider inline-block"
            >
                {badge}
            </motion.span>
        )}
        <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold"
        >
            {title}
        </motion.h2>
        <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-text-muted text-lg max-w-2xl mx-auto"
        >
            {subtitle}
        </motion.p>
    </div>
);
