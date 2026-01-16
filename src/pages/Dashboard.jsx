import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import { BarChart3, TrendingDown, Scale, ThermometerSun, AlertTriangle, CheckCircle2, Plus, Zap } from 'lucide-react';
import { wasteTrends as initialTrends, distributionData as initialDist, predictionData, impactLogs as initialLogs } from '../data/mockData';

const Dashboard = () => {
    const [wasteData, setWasteData] = useState(initialTrends);
    const [distData, setDistData] = useState(initialDist);
    const [logs, setLogs] = useState(initialLogs);
    const [totalWaste, setTotalWaste] = useState(4.2);
    const [isReporting, setIsReporting] = useState(false);

    // Simulation of real-time data update
    const reportWaste = (type) => {
        setIsReporting(true);
        setTimeout(() => {
            const weight = parseFloat((Math.random() * 0.05).toFixed(3));
            setTotalWaste(prev => parseFloat((prev + weight).toFixed(2)));

            // Update Pie Chart
            setDistData(prev => prev.map(item =>
                item.name.toLowerCase() === type.toLowerCase()
                    ? { ...item, value: item.value + 1 }
                    : item
            ));

            // Update Logs
            const newLog = {
                id: Date.now(),
                action: `Manual Entry: ${type}`,
                impact: `${(weight * 1000).toFixed(0)}g recorded`,
                time: 'Just now'
            };
            setLogs(prev => [newLog, ...prev.slice(0, 2)]);
            setIsReporting(false);
        }, 1000);
    };

    return (
        <div className="section min-h-screen">
            <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-extrabold mb-2">Campus AI <span className="text-primary">Monitor</span></h1>
                    <p className="text-text-muted">Real-time waste intelligence dashboard for Main Campus.</p>
                </div>

                {/* Real-time Interaction Panel */}
                <div className="flex flex-wrap gap-4">
                    <div className="glass px-6 py-4 rounded-2xl border-l-4 border-l-primary relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-1">
                            <Zap size={12} className="text-primary animate-pulse" />
                        </div>
                        <p className="text-[10px] font-bold text-text-muted uppercase mb-2 tracking-widest">Live Reporting Console</p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => reportWaste('Organic')}
                                disabled={isReporting}
                                className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 text-[10px] font-bold border border-emerald-500/20 hover:bg-emerald-500/20 transition-all flex items-center gap-1"
                            >
                                <Plus size={12} /> ORGANIC
                            </button>
                            <button
                                onClick={() => reportWaste('Plastic')}
                                disabled={isReporting}
                                className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-500 text-[10px] font-bold border border-blue-500/20 hover:bg-blue-500/20 transition-all flex items-center gap-1"
                            >
                                <Plus size={12} /> PLASTIC
                            </button>
                            <button
                                onClick={() => reportWaste('Paper')}
                                disabled={isReporting}
                                className="px-3 py-1.5 rounded-lg bg-violet-500/10 text-violet-500 text-[10px] font-bold border border-violet-500/20 hover:bg-violet-500/20 transition-all flex items-center gap-1"
                            >
                                <Plus size={12} /> PAPER
                            </button>
                        </div>
                    </div>

                    <div className="hidden md:flex flex-col gap-2">
                        <div className="glass px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            AUTHENTIC STREAM ACTIVE
                        </div>
                        <div className="glass px-4 py-2 rounded-xl text-xs font-bold border-l-4 border-l-secondary">
                            ML VERSION v2.4.1
                        </div>
                    </div>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                    { label: 'Total Waste Generated', val: `${totalWaste} Tons`, sub: isReporting ? 'UPDATING...' : '-12% vs last week', icon: <Scale className="text-emerald-400" />, positive: true },
                    { label: 'Diverted from Landfill', val: '68%', sub: '+5% improvement', icon: <TrendingDown className="text-blue-400" />, positive: true },
                    { label: 'Avg Bin Fill Level', val: '42%', sub: 'Optimized pickup in 4h', icon: <ThermometerSun className="text-orange-400" />, positive: false },
                    { label: 'Campus Impact Score', val: '84/100', sub: 'Excellent Standing', icon: <BarChart3 className="text-violet-400" />, positive: true },
                ].map((kpi, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 glass rounded-lg">{kpi.icon}</div>
                            <span className={`text-xs font-bold ${kpi.positive ? 'text-emerald-500' : 'text-orange-500'}`}>{kpi.sub}</span>
                        </div>
                        <p className="text-text-muted text-sm">{kpi.label}</p>
                        <h3 className="text-2xl font-black mt-1">{kpi.val}</h3>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Main Chart */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 glass-card min-h-[400px]"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h4 className="font-bold flex items-center gap-2">
                            <TrendingDown size={18} className="text-primary" />
                            Waste Generation Trends (Daily)
                        </h4>
                        <div className="flex gap-2 text-[10px] font-bold">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Organic</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Plastic</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-violet-500"></span> Paper</span>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={wasteData}>
                                <defs>
                                    <linearGradient id="colorOrg" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorPlat" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                />
                                <Area type="monotone" dataKey="organic" stroke="#10b981" fillOpacity={1} fill="url(#colorOrg)" strokeWidth={3} />
                                <Area type="monotone" dataKey="plastic" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPlat)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Categories Pie */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card"
                >
                    <h4 className="font-bold mb-8">Composition Breakdown</h4>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={distData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {distData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-3 mt-4">
                        {distData.map((d, i) => (
                            <div key={i} className="flex justify-between items-center text-sm">
                                <span className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></span>
                                    {d.name}
                                </span>
                                <span className="font-bold">{d.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* AI Prediction */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-2 glass-card"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h4 className="font-bold flex items-center gap-2 italic text-accent">
                            <AlertTriangle size={18} />
                            AI Forecast: Next 4 Weeks
                        </h4>
                    </div>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={predictionData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="predicted" stroke="#8b5cf6" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* AI Action Logs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card"
                >
                    <h4 className="font-bold mb-6">Recent AI Actions</h4>
                    <div className="space-y-6">
                        <AnimatePresence>
                            {logs.map((log) => (
                                <motion.div
                                    key={log.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex gap-4 items-start pb-4 border-b border-white/5 last:border-0"
                                >
                                    <div className="w-10 h-10 rounded-full glass shrink-0 flex items-center justify-center text-primary">
                                        <CheckCircle2 size={18} />
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-sm font-bold">{log.action}</span>
                                            <span className="text-[10px] text-text-muted uppercase">{log.time}</span>
                                        </div>
                                        <p className="text-xs text-text-muted">{log.impact}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                    <button className="w-full mt-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold transition-colors">
                        VIEW FULL LOGS
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
