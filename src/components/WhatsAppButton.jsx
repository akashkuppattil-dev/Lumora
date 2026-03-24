import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
    const [isOpen, setIsOpen] = useState(false);
    const phoneNumber = "919847439125";

    const services = [
        { name: 'Website & App Development', msg: "I'm interested in building a high-performance system." },
        { name: 'UI/UX Design', msg: "I want to refine my product's visual experience." },
        { name: 'Branding & Identity', msg: "I'm looking to build a premium brand presence." },
        { name: 'SEO & Growth', msg: "I want to grow my online traffic and visibility." },
        { name: 'AI Integration', msg: "I'm interested in adding AI-powered features." },
        { name: 'Site Maintenance', msg: "I need support and updates for my platform." }
    ];

    const generateLink = (msg) => {
        const fullMsg = `Hello Lumora Triad! ${msg}`;
        return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(fullMsg)}`;
    };

    return (
        <div className="fixed bottom-6 right-6 z-[200]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="absolute bottom-20 right-0 w-80 bg-white rounded-[2rem] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.3)] border border-zinc-100 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-zinc-950 p-6 text-white flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-lg tracking-tight">Direct Support</h3>
                                <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold mt-1">Select your specialty</p>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                                <X size={16} />
                            </button>
                        </div>

                        {/* Service List */}
                        <div className="p-4 bg-zinc-50 space-y-2">
                            {services.map((service, idx) => (
                                <a 
                                    key={idx} 
                                    href={generateLink(service.msg)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between p-4 bg-white rounded-2xl hover:bg-primary hover:text-white transition-all group shadow-sm"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <span className="text-[13px] font-bold tracking-tight">{service.name}</span>
                                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </a>
                            ))}
                        </div>
                        
                        <div className="p-4 text-center italic text-[9px] text-zinc-400 uppercase tracking-widest font-bold">
                            Absolute Digital Mastery
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Floating Button (Smaller Official WhatsApp Style) */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-all duration-500 ${isOpen ? 'bg-zinc-950' : 'bg-[#25D366]'}`}
            >
                {isOpen ? (
                    <X className="text-white" size={24} />
                ) : (
                    <svg 
                        viewBox="0 0 24 24" 
                        width="30" 
                        height="30" 
                        fill="white"
                    >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                )}
            </motion.button>
        </div>
    );
};

export default WhatsAppButton;
