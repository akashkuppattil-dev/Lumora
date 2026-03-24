import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, MapPin, ArrowRight, ChevronRight, Globe, Target, Clock } from 'lucide-react';

const Contact = () => {
    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <div className="bg-white pt-[64px] overflow-x-hidden min-h-screen">
            {/* HERO - Professional Inquiry Header (Mobile-First) */}
            <header className="max-w-5xl mx-auto px-6 text-center py-24 md:py-40">
                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                >
                    <p className="text-primary font-bold tracking-[0.4em] uppercase text-[8px] md:text-[10px] mb-6">Channel Access</p>
                    <h1 className="text-[38px] md:text-[84px] font-black tracking-tighter text-zinc-950 mb-8 leading-[1.05]">
                        Connect with <br className="hidden md:block"/> the Studio.
                    </h1>
                    <p className="text-[18px] md:text-[24px] text-zinc-500 font-normal leading-relaxed max-w-2xl mx-auto">
                        We’re ready to architect your next digital growth engine. Reach out through our priority channels.
                    </p>
                </motion.div>
            </header>

            {/* CONTACT GRID - Responsive Bento Layers */}
            <div className="max-w-7xl mx-auto px-4 md:px-10 pb-40 space-y-4">
                
                {/* PRIMARY CHANNEL: WhatsApp (Mobile Optimized Highlight) */}
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeIn}
                    className="bg-[#25D366] p-10 md:p-20 rounded-[2.5rem] md:rounded-[3.5rem] text-white flex flex-col md:flex-row justify-between items-center gap-10 group"
                >
                    <div className="text-center md:text-left">
                        <MessageCircle className="mb-6 md:mb-10 mx-auto md:mx-0" size={48} />
                        <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">Urgent Inquiry.</h2>
                        <p className="text-white/80 text-lg md:text-xl font-medium max-w-sm mb-8">Average response time: &lt; 15 minutes during business hours.</p>
                        <a 
                            href="https://wa.me/919847439125?text=Hello%20Lumora%20Triad!%20I'd%20like%20to%20start%20a%20new%20project."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white text-[#25D366] px-10 py-4 rounded-full text-lg font-bold shadow-xl shadow-zinc-950/20 hover:scale-105 transition-all inline-block"
                        >
                            Open WhatsApp
                        </a>
                    </div>
                    <div className="hidden lg:block">
                        <p className="text-[120px] font-black opacity-10 tracking-tighter italic">DIRECT</p>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     {/* Email Support */}
                     <div className="bg-zinc-50 p-10 md:p-16 rounded-[2.5rem] md:rounded-[3.5rem] group border border-zinc-100 flex flex-col justify-between h-[400px]">
                          <div>
                            <Mail className="text-primary mb-8" size={32} />
                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Official Inquiry</h3>
                            <p className="text-zinc-500 text-base md:text-lg font-light leading-relaxed mb-10">Send detailed project requirements and RFPs.</p>
                          </div>
                          <a href="mailto:official.lumoratriad@gmail.com" className="text-zinc-950 font-bold hover:underline flex items-center gap-2 group text-lg uppercase tracking-tighter">
                             Shoot an Email <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                          </a>
                     </div>

                     {/* Global Ops */}
                     <div className="bg-zinc-950 p-10 md:p-16 rounded-[2.5rem] md:rounded-[3.5rem] group text-white h-[400px] flex flex-col justify-between overflow-hidden relative">
                          <div className="relative z-10">
                            <Globe className="text-primary mb-8" size={32} />
                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">HQ Global</h3>
                            <p className="text-zinc-400 text-base md:text-lg font-light leading-relaxed">Kerala, India <br/> Serving global markets including North America and Europe.</p>
                          </div>
                          <div className="relative z-10 flex items-center gap-4 text-xs font-bold tracking-[0.3em] uppercase opacity-40">
                             <Clock size={12}/> GMT +5:30
                          </div>
                          <div className="absolute inset-0 bg-primary/10 blur-[100px] group-hover:scale-150 transition-all duration-1000"></div>
                     </div>

                     {/* Project Success */}
                     <div className="bg-white border-2 border-zinc-100 p-10 md:p-16 rounded-[2.5rem] md:rounded-[3.5rem] group h-[400px] flex flex-col justify-between">
                          <div>
                            <Target className="text-primary mb-8" size={32} />
                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Digital Strategy</h3>
                            <p className="text-zinc-500 text-base md:text-lg font-light mb-10">Dedicated strategists assigned to every enterprise partner.</p>
                          </div>
                          <div className="italic opacity-20 text-[9px] tracking-[0.4em] uppercase font-bold">Absolute Digital Mastery</div>
                     </div>
                </div>
            </div>

            <footer className="py-20 text-center italic opacity-10 text-[9px] tracking-[0.5em] uppercase font-bold text-zinc-500 px-6">
                Built for Scale. Connected Global. Reach Out Today.
            </footer>
        </div>
    );
};

export default Contact;
