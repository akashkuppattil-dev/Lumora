import React from 'react';
import { motion } from 'framer-motion';
import { Target, Cpu, Globe, ArrowRight, Shield, Zap, TrendingUp, Code, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    const stagger = {
        visible: { transition: { staggerChildren: 0.2 } }
    };

    return (
        <div className="bg-white pt-[64px] overflow-x-hidden min-h-screen">
            {/* HERO - Professional Philosophy Header (Mobile-First) */}
            <header className="max-w-5xl mx-auto px-6 text-center py-24 md:py-40">
                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                >
                    <p className="text-primary font-bold tracking-[0.4em] uppercase text-[8px] md:text-[10px] mb-6">Mission & Legacy</p>
                    <h1 className="text-[38px] md:text-[84px] font-black tracking-tighter text-zinc-950 mb-8 leading-[1.05]">
                        The Studio <br className="hidden md:block"/> Philosophy.
                    </h1>
                    <p className="text-[18px] md:text-[24px] text-zinc-500 font-normal leading-relaxed max-w-3xl mx-auto">
                        We don’t just build websites. We build systems that drive business growth through surgical precision and digital engineering.
                    </p>
                </motion.div>
            </header>

            {/* PHILOSOPHY GRID - Responsive Bento Architecture */}
            <div className="max-w-7xl mx-auto px-4 md:px-10 pb-40 space-y-4">
                
                {/* CORE MISSION (High-Impact Hero Card) */}
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeIn}
                    className="bg-zinc-950 p-10 md:p-20 rounded-[2.5rem] md:rounded-[3.5rem] text-white flex flex-col md:flex-row justify-between items-center gap-12 group overflow-hidden"
                >
                    <div className="relative z-10 text-center md:text-left">
                        <Target className="text-primary mb-8 mx-auto md:mx-0" size={48} />
                        <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6 leading-tight">Born in Kerala. <br/> Scaled Locally.</h2>
                        <p className="text-zinc-400 text-lg md:text-xl font-light max-w-md mb-10 leading-relaxed">Dedicated to elevating regional businesses to global standards through high-performance software architecture.</p>
                        <Link to="/contact" className="apple-btn-primary px-10 py-4 text-lg font-bold">Inquire Now</Link>
                    </div>
                    <div className="relative group-hover:scale-110 transition-transform duration-[10s] py-10">
                         <img src="/lumora_hero_abstract_renaissance_1774333135369.png" className="w-full rounded-[2rem] shadow-2xl opacity-60 grayscale border border-white/5" alt="Legacy" />
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     {/* The Team Philosophy */}
                     <div className="bg-zinc-50 p-10 md:p-16 rounded-[2.5rem] md:rounded-[3.5rem] flex flex-col justify-between h-[450px] border border-zinc-100 group">
                          <div>
                            <Cpu className="text-primary mb-8" size={32} />
                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Engineering First</h3>
                            <p className="text-zinc-500 text-base md:text-lg font-light leading-relaxed mb-6">Every line of code is written with scalability and security in mind. No shortcuts, just perfection.</p>
                          </div>
                          <div className="italic opacity-10 text-[9px] tracking-[0.4em] uppercase font-bold">Precision Built</div>
                     </div>

                     {/* The Impact */}
                     <div className="bg-white border-2 border-zinc-100 p-10 md:p-16 rounded-[2.5rem] md:rounded-[3.5rem] flex flex-col justify-between h-[450px] group">
                          <div>
                            <TrendingUp className="text-primary mb-8" size={32} />
                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Strategic Impact</h3>
                            <p className="text-zinc-500 text-base md:text-lg font-light leading-relaxed mb-6">Our solutions are measured by their contribution to your bottom line. We prioritize ROI over ornaments.</p>
                          </div>
                          <div className="italic opacity-10 text-[9px] tracking-[0.4em] uppercase font-bold">Metric Driven</div>
                     </div>

                     {/* Global Reach */}
                     <div className="bg-zinc-950 p-10 md:p-16 rounded-[2.5rem] md:rounded-[3.5rem] h-[450px] flex flex-col justify-between text-white overflow-hidden relative group">
                          <div className="relative z-10">
                            <Globe className="text-primary mb-8" size={32} />
                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Global Reach</h3>
                            <p className="text-zinc-400 text-base md:text-lg font-light leading-relaxed mb-6">Bridging the gap between Kerala's engineering talent and the international business ecosystem.</p>
                          </div>
                          <div className="italic opacity-30 text-[9px] tracking-[0.4em] uppercase font-bold relative z-10">World Wide</div>
                          <div className="absolute inset-0 bg-primary/10 blur-[100px] group-hover:scale-150 transition-all duration-1000"></div>
                     </div>
                </div>
            </div>

            <footer className="py-20 text-center italic opacity-10 text-[9px] tracking-[0.5em] uppercase font-bold text-zinc-500 px-6">
                Legacy Built on Precision. Redefining Digital Systems Since Inception.
            </footer>
        </div>
    );
};

export default About;
