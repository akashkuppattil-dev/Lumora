import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, Code, Palette, TrendingUp, Shield, RefreshCcw, Cpu, Target, Globe, Zap, Layout, Monitor } from 'lucide-react';

const Home = () => {
    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    const stagger = {
        visible: { transition: { staggerChildren: 0.15 } }
    };

    return (
        <div className="bg-white overflow-x-hidden pt-[64px]">
            {/* 🚀 ELITE MOBILE-OPTIMIZED HERO (UI/UX DEV MODE) */}
            <section className="relative w-full min-h-[85vh] md:h-[90vh] flex flex-col items-center justify-center text-center px-6 md:px-10 bg-zinc-50 overflow-hidden">
                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={stagger}
                    className="relative z-10 max-w-5xl mx-auto"
                >
                    <motion.p variants={fadeIn} className="text-primary font-bold uppercase text-[9px] md:text-[12px] tracking-[0.4em] mb-8 md:mb-10">Absolute Strategic Integrity</motion.p>
                    <motion.h1 variants={fadeIn} className="text-[42px] md:text-[84px] font-black tracking-tighter text-zinc-950 leading-[1.05] mb-10 md:mb-12">
                        Where design meets <br className="hidden md:block"/> intelligent engineering.
                    </motion.h1>
                    <motion.p variants={fadeIn} className="text-[18px] md:text-[24px] text-zinc-500 font-normal leading-relaxed max-w-2xl mx-auto mb-16 md:mb-20">
                        We create high-performance systems and refined user experiences for brands that want to grow faster. 
                    </motion.p>
                    <motion.div variants={fadeIn} className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 w-full max-w-md md:max-w-none mx-auto">
                         <Link to="/contact" className="w-full md:w-auto apple-btn-primary px-16 py-6 text-xl font-black shadow-2xl">Start a Project</Link>
                         <Link to="/services" className="apple-link text-xl group font-black text-primary">Explore Specialties <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" /> </Link>
                    </motion.div>
                </motion.div>
                
                {/* Visual Glass Floor */}
                <div className="absolute bottom-0 inset-x-0 h-[20vh] bg-gradient-to-t from-white to-transparent z-0"></div>
            </section>

            {/* 💎 BRAND STATEMENT: MOBILE REFINED CENTER */}
            <section className="py-32 md:py-48 bg-white text-center px-6 md:px-10 overflow-hidden">
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeIn}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-zinc-400 font-bold uppercase text-[9px] md:text-[11px] tracking-[0.4em] mb-10 md:mb-12 italic">The Foundation</h2>
                    <h3 className="text-3xl md:text-6xl font-black tracking-tighter text-zinc-950 leading-tight">
                        We don’t just build websites. <br/> <span className="text-zinc-400 font-medium">We build systems that drive growth.</span>
                    </h3>
                </motion.div>
            </section>

            {/* 🍱 ELITE SERVICE PILLARS (Mobile-First UI/UX Developer Layout) */}
            <div className="space-y-4 px-4 md:px-8 pb-10">
                
                {/* 1. Development (The Engineering Core) */}
                <section className="bg-zinc-950 text-white py-32 md:py-48 rounded-[2.5rem] md:rounded-[4rem] px-8 md:px-20 text-center relative group overflow-hidden border border-zinc-900 shadow-2xl">
                    <div className="max-w-3xl mx-auto relative z-10 transition-transform duration-700 group-hover:scale-[1.05]">
                         <Monitor className="text-primary mb-12 mx-auto" size={64} />
                         <h2 className="text-5xl md:text-9xl font-black tracking-tighter mb-8 md:mb-12 leading-none">Development.</h2>
                         <p className="text-xl md:text-3xl text-zinc-400 font-light max-w-xl mx-auto mb-12 md:mb-16">High-performance systems built for enterprise speed and engineering reliability.</p>
                         <Link to="/services" className="apple-link text-primary font-black text-xl md:text-2xl group flex items-center justify-center">Explore Architecture <ChevronRight size={28} className="group-hover:translate-x-2 transition-transform" /> </Link>
                    </div>
                </section>

                {/* 2. Design (The Visual Core) */}
                <section className="bg-zinc-50 py-32 md:py-48 rounded-[2.5rem] md:rounded-[4rem] px-8 md:px-20 text-center border border-zinc-100 relative group overflow-hidden shadow-sm">
                    <div className="max-w-3xl mx-auto relative z-10 transition-transform duration-700 group-hover:scale-[1.05]">
                         <Palette className="text-primary mb-12 mx-auto" size={64} />
                         <h2 className="text-5xl md:text-9xl font-black tracking-tighter text-zinc-950 mb-8 md:mb-12 leading-none">Design.</h2>
                         <p className="text-xl md:text-3xl text-zinc-500 font-light max-w-xl mx-auto mb-12 md:mb-16">Clean, intuitive, and conversion-focused interfaces crafted with surgical precision.</p>
                         <Link to="/services" className="apple-link text-primary font-black text-xl md:text-2xl group flex items-center justify-center">Inside the Studio <ChevronRight size={28} className="group-hover:translate-x-2 transition-transform" /> </Link>
                    </div>
                </section>

                {/* 🍱 SECONDARY PILLARS: 2X2 HIGH-THUMB-REACH GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {/* 3. Branding */}
                     <section className="bg-white p-12 md:p-24 rounded-[2.5rem] md:rounded-[4rem] text-center border border-zinc-100 group shadow-sm flex flex-col items-center justify-center">
                          <Target className="text-primary mb-10 mx-auto" size={48} />
                          <h3 className="text-[36px] md:text-[52px] font-black text-zinc-950 mb-6 tracking-tighter">Branding.</h3>
                          <p className="text-lg md:text-2xl text-zinc-500 font-light max-w-xs mx-auto mb-12 leading-relaxed">Identity and presence that commands authority.</p>
                          <Link to="/contact" className="apple-link text-primary font-black text-xl group underline-offset-8 underline decoration-2">Learn More <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" /> </Link>
                     </section>

                     {/* 4. SEO & Growth */}
                     <section className="bg-white p-12 md:p-24 rounded-[2.5rem] md:rounded-[4rem] text-center border border-zinc-100 group shadow-sm flex flex-col items-center justify-center">
                          <TrendingUp className="text-primary mb-10 mx-auto" size={48} />
                          <h3 className="text-[36px] md:text-[52px] font-black text-zinc-950 mb-6 tracking-tighter">Growth.</h3>
                          <p className="text-lg md:text-2xl text-zinc-500 font-light max-w-xs mx-auto mb-12 leading-relaxed">Targeted SEO strategies built for high organic traffic.</p>
                          <Link to="/services" className="apple-link text-primary font-black text-xl group underline-offset-8 underline decoration-2">Learn More <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" /> </Link>
                     </section>

                     {/* 5. AI Integration (Elite Typography Centerpiece) */}
                     <section className="col-span-1 md:col-span-2 bg-zinc-950 p-16 md:p-32 rounded-[2.5rem] md:rounded-[4rem] text-center group border border-zinc-800 relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
                          <div className="relative z-10 w-full px-4">
                                <Cpu className="text-primary mb-12 mx-auto" size={72} />
                                <h3 className="text-5xl md:text-[100px] font-black text-white mb-10 tracking-tighter leading-none italic">AI Systems.</h3>
                                <p className="text-xl md:text-3xl text-zinc-400 font-light max-w-2xl mx-auto mb-16 px-4">Autonomous solutions including LLM patterns and automation for modern software.</p>
                                <Link to="/contact" className="apple-btn-primary bg-primary text-white border-none py-6 px-16 text-2xl font-black shadow-2xl shadow-primary/20 hover:scale-105 inline-block transition-all">Smarter Tech ›</Link>
                          </div>
                          {/* Radial Core Accent (The 'Engine' Light) */}
                          <div className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(circle_at_center,rgba(0,113,227,0.15)_0%,transparent_60%)] opacity-80 z-0"></div>
                     </section>
                </div>
            </div>

            {/* 📋 ELITE PROCESS (The UI/UX Responsive Row) */}
            <section className="py-32 md:py-48 bg-white px-8 md:px-10 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-24 text-center md:text-left transition-transform duration-700">
                        <h2 className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-6">Absolute Execution</h2>
                        <h3 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">Our Process.</h3>
                        <div className="w-16 h-2 bg-zinc-950 mx-auto md:mx-0"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-16 md:gap-10 pt-16 border-t border-zinc-100">
                        {['Strategy', 'Design', 'Code', 'Launch', 'Support'].map((title, idx) => (
                            <div key={idx} className="group flex flex-col items-center md:items-start opacity-50 hover:opacity-100 transition-all duration-700 hover:translate-y-[-10px]">
                                <h4 className="text-2xl font-black mb-4 uppercase tracking-tighter text-zinc-950 italic opacity-20 group-hover:opacity-100">Phase 0{idx+1}</h4>
                                <h5 className="text-3xl font-black mb-6 tracking-tight text-zinc-950 group-hover:text-primary transition-colors">{title}</h5>
                                <div className="w-10 h-1 bg-zinc-100 mb-6 transition-all duration-700 group-hover:w-full group-hover:bg-primary"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

             <footer className="py-24 text-center italic opacity-10 text-[9px] tracking-[0.6em] uppercase font-bold text-zinc-500 px-8">
                Kerala-Born. Global Scale. Redefining Digital Boundaries through Surgical Engineering.
            </footer>
        </div>
    );
};

export default Home;
