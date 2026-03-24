import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY <= 20) {
                setIsVisible(true);
                setIsScrolled(false);
            } else {
                if (currentScrollY > lastScrollY && !isMobileMenuOpen) {
                    setIsVisible(false);
                } else {
                    setIsVisible(true);
                }
                setIsScrolled(true);
            }
            setLastScrollY(currentScrollY);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY, isMobileMenuOpen]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    const menuVariants = {
        closed: { opacity: 0, x: '100%' },
        open: { 
            opacity: 1, 
            x: 0,
            transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const linkVariants = {
        closed: { opacity: 0, y: 30 },
        open: { opacity: 1, y: 0 }
    };

    return (
        <>
            <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 transform ${
                isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
            } ${isScrolled ? 'bg-white/80 backdrop-blur-2xl border-b border-zinc-100' : 'bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-6 md:px-10 h-[64px] flex items-center justify-between">
                    {/* UNIVERSAL BRAND LOGO */}
                    <Link to="/" className="flex items-center gap-1 group" onClick={() => setIsMobileMenuOpen(false)}>
                        <span className="text-[20px] md:text-2xl font-black tracking-tighter text-zinc-950">LUMORA</span>
                        <span className="text-[20px] md:text-2xl font-thin tracking-widest text-zinc-400 group-hover:text-primary transition-colors">TRIAD</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.name} 
                                to={link.path}
                                className={`text-[12px] font-bold tracking-widest uppercase transition-all ${
                                    location.pathname === link.path ? 'text-primary' : 'text-zinc-500 hover:text-zinc-950'
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link to="/contact" className="apple-btn-primary px-8 py-2 rounded-full text-[12px] font-bold">Start Project</Link>
                    </div>

                    {/* Mobile Toggle Button */}
                    <button 
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="md:hidden p-2 bg-zinc-100 rounded-full hover:bg-zinc-200 transition-colors"
                    >
                        <Menu size={20} className="text-zinc-950" />
                    </button>
                </div>
            </nav>

            {/* FULL-SCREEN MOBILE OVERLAY (UI/UX Optimized) */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div 
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 bg-white z-[200] flex flex-col px-8 py-6 overflow-y-auto no-scrollbar md:hidden"
                    >
                        {/* Overlay Header */}
                        <div className="flex justify-between items-center h-[64px] mb-12">
                             <span className="text-xl font-black tracking-tighter">LUMORA TRIAD</span>
                             <button onClick={() => setIsMobileMenuOpen(false)} className="p-3 bg-zinc-100 rounded-full"><X size={24}/></button>
                        </div>

                        {/* Staggered Navigation */}
                        <div className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <motion.div key={link.name} variants={linkVariants}>
                                    <Link 
                                        to={link.path} 
                                        className={`text-[48px] font-black tracking-tighter leading-none border-b border-zinc-50 pb-4 block ${
                                            location.pathname === link.path ? 'text-primary' : 'text-zinc-950'
                                        }`}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {/* Featured Action In Menu */}
                        <motion.div variants={linkVariants} className="mt-12">
                             <Link 
                                to="/contact" 
                                className="w-full bg-zinc-950 text-white rounded-[2rem] py-8 text-3xl font-black text-center block shadow-2xl active:scale-95 transition-all mb-10"
                                onClick={() => setIsMobileMenuOpen(false)}
                             >
                                Start Project <ArrowRight className="inline-block ml-2" size={32} />
                             </Link>
                             
                             {/* Bottom Channels */}
                             <div className="grid grid-cols-4 gap-4 mt-auto">
                                  <a href="mailto:official.lumoratriad@gmail.com" className="bg-zinc-50 p-6 rounded-3xl flex justify-center text-zinc-950"><Mail size={24}/></a>
                                  <a href="#" className="bg-zinc-50 p-6 rounded-3xl flex justify-center text-zinc-950"><Instagram size={24}/></a>
                                  <a href="#" className="bg-zinc-50 p-6 rounded-3xl flex justify-center text-zinc-950"><Linkedin size={24}/></a>
                                  <a href="#" className="bg-zinc-50 p-6 rounded-3xl flex justify-center text-zinc-950"><Github size={24}/></a>
                             </div>
                             <p className="text-center italic opacity-20 text-[9px] tracking-[0.4em] uppercase font-bold mt-12">Absolute Digital Mastery</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
