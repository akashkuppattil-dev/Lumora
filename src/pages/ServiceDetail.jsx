import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Shield, Zap, Target } from 'lucide-react';

const serviceData = {
    'seo-online-growth': {
        title: 'SEO & Growth',
        tagline: 'Dominance by design.',
        desc: 'We improve your website’s visibility on Google and help you reach the right audience organically. Our approach combines technical mastery with creative intuition to deliver results that don\'t just work, but inspire.',
        features: ['Keyword Research', 'On-Page SEO', 'Performance Audit', 'Content Strategy'],
        image: '/lumora_seo_dashboard_premium_1774333114878.png',
        highlights: [
            { title: 'Advanced Security', desc: 'Every line of code and design element is fortified for maximum safety.', icon: <Shield /> },
            { title: 'Peak Performance', desc: 'Engineered for lightning-fast delivery and seamless interaction.', icon: <Zap /> },
            { title: 'Visual Mastery', desc: 'Aesthetics that command attention and drive emotional engagement.', icon: <Target /> }
        ]
    },
    'ui-ux-design': {
        title: 'UI/UX Design',
        tagline: 'Intuition in every pixel.',
        desc: 'Our design philosophy prioritizes clarity, elegance, and emotional connection. We don\'t just build screens; we craft effortless digital journeys that resonate on a human level.',
        features: ['User Psychology Mapping', 'High-Fidelity Prototyping', 'Scalable Design Systems', 'Accessibility Audit'],
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxGT5GjFuPSoso8_k-n2FndorDs5TJw_TiqN6N8ZRPTWW3ivmNhq6XvyKJhLhnJJVg96GsMPFTe_4iI4b8XK6aN6WtXDLNr8P2a_kh-PcHGIgWP5CHFjl0bekoJmRV-h0baqnNYUV_IUCISedsVbRi1srDW6ZZ7SfxNqv4jn16ObH0fhZDBmWgCffv5F22VouoAbPrmjCFdpmadQpZXi4y1jtoO3ZwFXtnEUm-7qp2uwWnpKB5ssXEp7j5qJI7XsGpOTzBwmS2njE',
        highlights: [
             { title: 'User-Centric Architecture', desc: 'Putting the user at the heart of every design decision through deep behavioral research.', icon: <Target /> },
             { title: 'Fluid Motion Design', desc: 'Animations that guide and delight, creating a seamless sense of momentum.', icon: <Zap /> },
             { title: 'Global Visual Standards', desc: 'Ensuring your interface works flawlessly across cultures and device ecosystems.', icon: <Shield /> }
        ]
    },
    'website-web-app-development': {
        title: 'Web Development',
        tagline: 'Precision engineered for the future.',
        desc: 'Performance-first engineering using the most modern tech stacks. We build for speed, security, and absolute reliability, powering global ambitions with ultra-lean code.',
        features: ['Next.js Architectures', 'Headless CMS', 'Web Vitals Optimization', 'Serverless Scaling'],
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQrzGmmidzLLeqC0eWYC_eYwJrsOk_0t-JNTrwjW0-8wkxLAFVCjyXjJM7Tkf-ytnrytB7Za91R6LQcZSq2PhL_X6uiwGbZkGGM7IL6kUPYkLKg3TZoUNPhUgBDKyMfDrYJ_7VAS5PM_e2oIQ0H0HiKwq5rzliZvegSG3mJEYrY4moh_6IdxKjPeypoybXESDjBiW_5XvbQ3GAisZq2j2fmyUoGqS5tLm9qA5-x3P2T9zV-ZTqeenx-d51hbwEHXSlUDEwwlkqUBE',
        highlights: [
            { title: 'Robust Systems', desc: 'Zero downtime and infinite scaling as standard.', icon: <Shield /> },
            { title: 'Modern Stacks', desc: 'Utilizing the cutting-edge of React, Node, and Cloud infrastructure.', icon: <Zap /> },
            { title: 'Data Sovereignty', desc: 'Ensuring maximum protection and security for all global operations.', icon: <Target /> }
        ]
    }
};

const ServiceDetail = () => {
    const { id } = useParams();
    const service = serviceData[id] || serviceData['seo-online-growth'];

    return (
        <div className="bg-zinc-950 min-h-screen relative overflow-hidden">
             {/* Shared Background Hero */}
             <div className="absolute inset-0 z-0 opacity-40">
                <img src="/lumora_hero_abstract_renaissance_1774333135369.png" className="w-full h-full object-cover" alt="Background" />
                <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/20 via-zinc-950/60 to-zinc-950"></div>
            </div>

            <header className="relative z-10 max-w-7xl mx-auto px-8 pt-60 pb-40 text-center">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <nav className="flex items-center justify-center gap-4 mb-12 text-xs font-bold uppercase tracking-widest text-primary italic">
                        <Link to="/services" className="hover:text-white transition-colors">Overview</Link>
                        <span className="text-zinc-600">/</span>
                        <span className="text-white opacity-40">{service.title}</span>
                    </nav>
                    <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter mb-12 uppercase italic leading-tight">
                        {service.title}.
                    </h1>
                    <p className="text-3xl font-light italic text-primary mb-12 tracking-tighter">{service.tagline}</p>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed mb-16">
                        {service.desc}
                    </p>
                    <Link to="/contact" className="primary-btn inline-block px-12 py-6 uppercase font-black italic">Start Your ERA</Link>
                </motion.div>
            </header>

            <div className="relative z-10 bg-white pt-40 pb-40 rounded-t-[4rem]">
                 <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-40 items-center">
                    <div>
                        <h2 className="text-sm font-bold tracking-[0.4em] text-primary uppercase mb-12 italic">The Intelligence</h2>
                        <ul className="space-y-6 mb-16">
                            {service.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-6 font-black text-4xl text-zinc-800 italic uppercase tracking-tighter">
                                    <span className="text-primary text-xl"><CheckCircle /></span> {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="relative group">
                         <div className="bg-zinc-950/5 p-4 rounded-[4rem] shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-700">
                            <img src={service.image} className="w-full rounded-[3.5rem] shadow-2xl" alt={service.title} />
                        </div>
                        <div className="absolute -inset-10 bg-primary/10 rounded-full blur-3xl -z-0"></div>
                    </div>
                </div>

                <div className="py-40 max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-12 mt-40">
                    {service.highlights.map((item, idx) => (
                        <div key={idx} className="p-16 bg-zinc-50 rounded-[4rem] hover:shadow-2xl transition-all duration-500 hover:bg-white border border-transparent hover:border-zinc-100">
                            <div className="w-20 h-20 rounded-3xl bg-white shadow-xl flex items-center justify-center text-primary mb-12">
                                {item.icon}
                            </div>
                            <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-6 leading-none">{item.title}</h3>
                            <p className="text-zinc-500 font-light leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ServiceDetail;
