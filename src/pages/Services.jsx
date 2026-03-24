import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Code, Palette, TrendingUp, Shield, RefreshCcw, Cpu, Globe, Target, Zap, Layout, Monitor } from 'lucide-react';

const Services = () => {
    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <div className="bg-white pt-[64px] overflow-x-hidden">
            {/* HERO - Responsive Spec Header */}
            <header className="max-w-5xl mx-auto px-6 text-center py-24 md:py-40 relative z-10">
                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                >
                    <p className="text-primary font-bold tracking-[0.4em] uppercase text-[8px] md:text-[10px] mb-6">The Specialties</p>
                    <h1 className="text-[38px] md:text-[84px] font-black tracking-tighter text-zinc-950 mb-8 leading-[1.1] md:leading-[1.05]">
                        Absolute Digital <br className="hidden md:block"/> Mastery.
                    </h1>
                    <p className="text-[18px] md:text-[28px] text-zinc-500 font-normal leading-relaxed max-w-3xl mx-auto mb-10 md:mb-12">
                        We provide end-to-end digital solutions designed to build, grow, and scale modern businesses.
                    </p>
                    <div className="bg-zinc-50 border border-zinc-100 p-6 md:p-8 rounded-[1.5rem] md:rounded-3xl inline-block shadow-sm">
                         <p className="text-zinc-950 text-base md:text-xl font-bold italic">"We build systems that drive business growth."</p>
                    </div>
                </motion.div>
            </header>

            {/* CORE SERVICE PILLARS - Responsive High-Impact Sections */}
            <div className="space-y-4 px-4 pb-24 md:pb-40">
                
                {/* 1. Development (Architecture Focus) */}
                <section className="bg-zinc-950 text-white py-24 md:py-40 rounded-[2rem] md:rounded-[3.5rem] px-6 md:px-20 grid lg:grid-cols-2 gap-12 md:gap-20 items-center group relative overflow-hidden">
                    <div className="relative z-10 px-2">
                         <span className="text-primary font-bold uppercase text-[8px] md:text-[10px] tracking-widest mb-4 inline-block">Architecture</span>
                         <h2 className="text-4xl md:text-8xl font-black tracking-tighter mb-6 md:mb-8 leading-[1.05]">Development.</h2>
                         <p className="text-lg md:text-2xl text-zinc-400 font-light leading-relaxed mb-8 md:mb-12 max-w-xl">
                             High-performance systems built for real-world use with Django, React, and robust cloud infrastructure.
                         </p>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-10 text-[12px] md:text-sm text-zinc-500 font-medium">
                             <div className="flex items-center gap-3"><Code size={14}/> Business Admin Dashboards</div>
                             <div className="flex items-center gap-3"><Cpu size={14}/> API Integration (DRF)</div>
                             <div className="flex items-center gap-3"><Monitor size={14}/> Scalable Cloud Ops</div>
                             <div className="flex items-center gap-3"><Globe size={14}/> High-Performance Stack</div>
                         </div>
                         <Link to="/contact" className="w-full md:w-auto apple-btn-primary bg-white text-zinc-950 hover:bg-zinc-200 group text-lg inline-flex items-center gap-4 py-4">
                            Explore Development <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                         </Link>
                    </div>
                    <div className="relative group-hover:scale-105 transition-transform duration-[8s] opacity-90">
                         <img src="/logistics_tracking_system_ui_1774335405462.png" className="w-full rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl border border-white/5" alt="Architecture" />
                    </div>
                </section>

                {/* 2. UI/UX Design (Visual Focus) */}
                <section className="bg-[#f5f5f7] py-24 md:py-40 rounded-[2rem] md:rounded-[3.5rem] px-6 md:px-20 grid lg:grid-cols-2 gap-12 md:gap-20 items-center group overflow-hidden">
                    <div className="lg:order-2 px-2">
                         <span className="text-zinc-500 font-bold uppercase text-[8px] md:text-[10px] tracking-widest mb-4 inline-block">Visual Precision</span>
                         <h2 className="text-4xl md:text-8xl font-black tracking-tighter mb-6 md:mb-8 text-zinc-950 leading-[1.05]">Design.</h2>
                         <p className="text-lg md:text-2xl text-zinc-500 font-light leading-relaxed mb-8 md:mb-12 max-w-xl">
                             Clean, intuitive, and premium interfaces crafted with surgical precision to make your work stand out.
                         </p>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-10 text-[12px] md:text-sm text-zinc-400 font-medium font-sans">
                             <div className="flex items-center gap-3"><Layout size={14}/> Figma Prototyping</div>
                             <div className="flex items-center gap-3"><Zap size={14}/> Mobile-First UX Evolution</div>
                             <div className="flex items-center gap-3"><Monitor size={14}/> Precision Design Systems</div>
                             <div className="flex items-center gap-3"><RefreshCcw size={14}/> Growth-Focused Design</div>
                         </div>
                         <Link to="/contact" className="apple-link text-zinc-950 group text-lg font-bold">View Designs <ChevronRight className="group-hover:translate-x-1 transition-transform" /> </Link>
                    </div>
                    <div className="lg:order-1 group-hover:scale-105 transition-transform duration-[8s]">
                         <img src="/face_recognition_platform_ui_1774335425252.png" className="w-full rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl border border-zinc-200" alt="UI" />
                    </div>
                </section>

                {/* Secondary Pillars (Responsive Bento Stacks) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* 3. Branding */}
                    <section className="bg-zinc-50 p-10 md:p-20 rounded-[2rem] md:rounded-[3.5rem] group overflow-hidden relative">
                         <div className="relative z-10">
                            <Palette className="text-primary mb-8 md:mb-10" size={32} />
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 md:mb-8">Branding.</h2>
                            <p className="text-zinc-500 text-base md:text-xl font-light mb-8 md:mb-10 leading-relaxed max-w-sm">Strong visual identity and presence that commands authority across all channels.</p>
                            <Link to="/contact" className="apple-link text-zinc-950 group font-bold">Build Your Brand <ChevronRight className="group-hover:translate-x-1 transition-transform" /> </Link>
                         </div>
                    </section>

                    {/* 4. SEO & Growth */}
                    <section className="bg-zinc-50 p-10 md:p-20 rounded-[2rem] md:rounded-[3.5rem] group overflow-hidden relative border border-zinc-100">
                         <div className="relative z-10">
                            <TrendingUp className="text-primary mb-8 md:mb-10" size={32} />
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 md:mb-8">Growth.</h2>
                            <p className="text-zinc-500 text-base md:text-xl font-light mb-8 md:mb-10 leading-relaxed max-w-sm">Targeted SEO-driven strategies built to increase visibility, organic traffic, and revenue.</p>
                            <Link to="/contact" className="apple-link text-zinc-950 group font-bold">Grow Online <ChevronRight className="group-hover:translate-x-1 transition-transform" /> </Link>
                         </div>
                    </section>
                </div>

                {/* 5. AI Integration (Mobile High-Value Card) */}
                <section className="bg-white border-2 border-zinc-100 py-24 md:py-40 rounded-[2rem] md:rounded-[3.5rem] px-6 md:px-20 grid lg:grid-cols-2 gap-12 md:gap-20 items-center group">
                    <div>
                         <span className="text-primary font-bold uppercase text-[8px] md:text-[10px] tracking-widest mb-4 inline-block">The 2026 Edge</span>
                         <h2 className="text-4xl md:text-8xl font-black tracking-tighter mb-6 md:mb-8 leading-[1.05]">AI Tech.</h2>
                         <p className="text-lg md:text-2xl text-zinc-500 font-light leading-relaxed mb-10 md:mb-12 max-w-xl">
                             Modern AI-powered solutions including LLM patterns and automation to enhance your digital products.
                         </p>
                         <Link to="/contact" className="w-full md:w-auto apple-btn-primary px-10 py-5 group text-lg inline-flex items-center gap-4 flex justify-center">
                            Smarter Products <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                         </Link>
                    </div>
                </section>

                {/* 6. Support & Maintenance (Simplified for Mobile) */}
                <section className="bg-zinc-50 py-20 md:py-32 rounded-[2rem] md:rounded-[3.5rem] px-6 md:px-20 text-center flex flex-col items-center group">
                     <RefreshCcw className="text-zinc-400 mb-8" size={40} />
                     <h2 className="text-3xl md:text-6xl font-black tracking-tighter mb-6 text-zinc-950">Absolute Support.</h2>
                     <p className="text-lg md:text-2xl text-zinc-500 font-light leading-relaxed mb-10 max-w-2xl mx-auto px-2">
                        Reliable maintenance and performance updates to ensure your systems never age.
                     </p>
                     <Link to="/contact" className="w-full md:w-auto apple-btn-primary px-12 py-5 text-xl font-bold">Secure Support</Link>
                </section>
            </div>

            <footer className="py-16 text-center italic opacity-10 text-[8px] tracking-[0.4em] uppercase font-bold text-zinc-500 px-6">
                Kerala-Born. Global Scale. Redefining Digital Boundaries.
            </footer>
        </div>
    );
};

export default Services;
