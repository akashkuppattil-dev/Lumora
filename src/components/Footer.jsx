import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Instagram, Linkedin, Twitter, MessageCircle } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        Work: [
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'About', path: '/about' },
            { name: 'Contact', path: '/contact' },
        ],
        Services: [
            { name: 'Development', path: '/services' },
            { name: 'Design', path: '/services' },
            { name: 'Branding', path: '/services' },
            { name: 'SEO & Growth', path: '/services' },
            { name: 'AI Solutions', path: '/services' },
        ],
        Contact: [
            { name: 'Email', path: 'mailto:official.lumoratriad@gmail.com' },
            { name: 'WhatsApp', path: 'https://wa.me/919847439125' },
            { name: 'Instagram', path: '#' },
            { name: 'LinkedIn', path: '#' },
        ],
    };

    return (
        <footer className="bg-zinc-50 border-t border-zinc-200 pt-20 pb-10 px-6 md:px-10 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Main Footer Content */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-1">
                        <Link to="/" className="text-xl font-bold tracking-tighter text-zinc-950 block mb-6">
                            Lumora <span className="text-primary italic">Triad.</span>
                        </Link>
                        <p className="text-xs text-zinc-500 font-medium leading-relaxed max-w-xs uppercase tracking-widest">
                            We don’t just build websites. <br/> We build systems that drive growth.
                        </p>
                    </div>

                    {/* Links Columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] mb-6">
                                {title}
                            </h4>
                            <ul className="space-y-4">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link 
                                            to={link.path}
                                            className="text-xs font-bold text-zinc-500 hover:text-zinc-950 transition-colors uppercase tracking-tight"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <p className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase">
                            © {currentYear} Lumora Triad. Absolute Mastery.
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-8">
                         <a href="#" className="text-zinc-400 hover:text-zinc-950 transition-all"><Instagram size={16}/></a>
                         <a href="#" className="text-zinc-400 hover:text-zinc-950 transition-all"><Linkedin size={16}/></a>
                         <a href="#" className="text-zinc-400 hover:text-zinc-950 transition-all"><Twitter size={16}/></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
