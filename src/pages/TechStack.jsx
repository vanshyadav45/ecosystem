import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, Network, Code2, Layers, BarChart, Server, Workflow } from 'lucide-react';
import { SectionHeader } from '../components/UI';

const TechStack = () => {
    const models = [
        {
            name: "XGBoost Regressor",
            purpose: "Waste Generation Prediction",
            metric: "0.92 R² Score",
            features: ["Historical Tonnage", "Campus Footfall", "Academic Calendar", "Weather Indices"]
        },
        {
            name: "YOLOv8 + ResNet50",
            purpose: "Real-time Waste Classification",
            metric: "94.8% mAP",
            features: ["6-Class Classification", "Image Pre-processing", "TensorRT Optimization", "Augmented Dataset"]
        },
        {
            name: "LSTM (RNN)",
            purpose: "Time-Series Forecasting",
            metric: "12.4% MAPE",
            features: ["Temporal Dependencies", "Seasonality Analysis", "Sliding Window Input", "Multi-step Horizon"]
        }
    ];

    const stack = [
        { category: "Frontend", items: ["React.js", "Vite", "Framer Motion", "Recharts"], icon: <Code2 /> },
        { category: "Backend", items: ["FastAPI", "Python", "PostgreSQL", "Redis"], icon: <Server /> },
        { category: "Intelligence", items: ["PyTorch", "Scikit-learn", "OpenCV", "HuggingFace"], icon: <Network /> },
        { category: "Infrastructure", items: ["Docker", "AWS/Google Cloud", "Kubernetes", "MQTT IoT"], icon: <Layers /> },
    ];

    return (
        <div className="section min-h-screen">
            <SectionHeader
                badge="Dev Stack"
                title="The AI Architecture"
                subtitle="Exploring the algorithms, data pipelines, and infrastructure that power our sustainability intelligence."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="glass-card bg-surface/40 border-white/5"
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-primary/10 rounded-lg"><Database className="text-primary" /></div>
                        <h3 className="text-2xl font-bold">Data Sources & Handling</h3>
                    </div>
                    <p className="text-text-muted mb-8 leading-relaxed">
                        Our pipeline ingests data from heterogeneous sources including IoT ultra-sonic sensors, campus Wi-Fi density APIs, and manual audits. Data is processed through an ETL pipeline built on Apache Airflow.
                    </p>
                    <div className="space-y-4">
                        {[
                            "Auto-normalization of sensor drifts",
                            "Missing value imputation using KNN-Iterative",
                            "Outlier detection with Isolation Forest",
                            "Real-time stream processing via Kafka"
                        ].map((text, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                <span>{text}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="glass-card bg-surface/40 border-white/5"
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-secondary/10 rounded-lg"><Workflow className="text-secondary" /></div>
                        <h3 className="text-2xl font-bold">Model Pipeline</h3>
                    </div>
                    <div className="relative p-6 border border-dashed border-white/10 rounded-2xl bg-black/20">
                        <div className="flex flex-col gap-4 text-xs font-mono">
                            <div className="text-primary"># model_inference.py</div>
                            <div className="text-text-muted">def predict_waste(input_vector):</div>
                            <div className="pl-4 text-text">preprocess = StandardScaler().fit(train_data)</div>
                            <div className="pl-4 text-text">prediction = ensemble_model.predict(input_vector)</div>
                            <div className="pl-4 text-secondary">return drift_check(prediction)</div>
                            <div className="mt-4 border-t border-white/5 pt-4 text-emerald-400">
                                {">>>"} Confidence Score: 0.982 <br />
                                {">>>"} Latency: 45ms <br />
                                {">>>"} Drift Detected: False
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="mb-24">
                <h3 className="text-3xl font-black mb-12 flex items-center gap-4">
                    <Cpu className="text-primary" /> Core Algorithms
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {models.map((model, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card group hover:border-primary/30"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h4 className="text-xl font-bold">{model.name}</h4>
                                <span className="text-[10px] font-bold px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20">{model.metric}</span>
                            </div>
                            <p className="text-xs text-text-muted mb-4 font-semibold uppercase tracking-widest">{model.purpose}</p>
                            <div className="flex flex-wrap gap-2">
                                {model.features.map((f, j) => (
                                    <span key={j} className="text-[10px] glass px-2 py-1 rounded-md text-text-muted">{f}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-3xl font-black mb-12">Total Tech Stack</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stack.map((group, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="text-primary">{group.icon}</div>
                                <h4 className="font-bold">{group.category}</h4>
                            </div>
                            <ul className="space-y-3">
                                {group.items.map((item, j) => (
                                    <li key={j} className="text-sm text-text-muted flex items-center gap-2">
                                        <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TechStack;
