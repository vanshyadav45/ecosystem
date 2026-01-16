import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, BarChart3, Info, HelpCircle, Lightbulb, BookOpen, Cpu, Mail, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: <Leaf size={18} /> },
    { name: 'Problem', path: '/problem', icon: <Info size={18} /> },
    { name: 'How It Works', path: '/how-it-works', icon: <HelpCircle size={18} /> },
    { name: 'Knowledge Hub', path: '/knowledge', icon: <Search size={18} /> },
    { name: 'Dashboard', path: '/dashboard', icon: <BarChart3 size={18} /> },
    { name: 'Suggestions', path: '/suggestions', icon: <Lightbulb size={18} /> },
    { name: 'Case Study', path: '/case-study', icon: <BookOpen size={18} /> },
    { name: 'Contact', path: '/contact', icon: <Mail size={18} /> },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-6'}`}>
      <div className={`container mx-auto px-6 h-16 flex items-center justify-between glass rounded-2xl mx-4 lg:mx-auto max-w-6xl`}>
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary/20 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <Leaf className="text-primary" size={24} />
          </div>
          <span className="text-xl font-extrabold tracking-tight font-heading">
            EcoSense <span className="text-primary">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors ${location.pathname === link.path
                ? 'bg-primary/10 text-primary'
                : 'text-text-muted hover:text-text hover:bg-white/5'
                }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/dashboard" className="btn btn-primary ml-4 text-sm py-2 px-6">
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-text p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-24 left-4 right-4 glass rounded-2xl p-6 flex flex-col gap-4 overflow-hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 p-3 rounded-xl ${location.pathname === link.path ? 'bg-primary/10 text-primary' : 'text-text-muted'
                  }`}
              >
                {link.icon}
                <span className="font-semibold">{link.name}</span>
              </Link>
            ))}
            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="btn btn-primary w-full justify-center">
              Get Started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
