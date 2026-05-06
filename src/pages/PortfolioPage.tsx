import { motion } from 'motion/react';
import { ExternalLink, ArrowRight } from 'lucide-react';

export function PortfolioPage() {
  const projects = [
    { 
        title: 'Nexus SaaS Dashboard', 
        category: 'Development', 
        desc: 'A full-scale data visualization platform for analytics teams.',
        img: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=2670' 
    },
    { 
        title: 'Aether Brand Identity', 
        category: 'Branding', 
        desc: 'Futuristic visual brand guidelines for a renewable energy startup.',
        img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=2671' 
    },
    { 
        title: 'Flux Mobile App', 
        category: 'UI/UX Design', 
        desc: 'Next-gen social experience focused on digital wellbeing.',
        img: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&q=80&w=2670' 
    },
    { 
        title: 'CryptoVault Platform', 
        category: 'Web3', 
        desc: 'Secure asset management interface with real-time tracking.',
        img: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=2670' 
    },
    { 
        title: 'Zenit E-commerce', 
        category: 'E-commerce', 
        desc: 'Minimalist high-conversion store for fashion retail.',
        img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2670' 
    },
    { 
        title: 'Lumina AI Engine', 
        category: 'AI / Automation', 
        desc: 'Internal productivity tools for automated content generation.',
        img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2670' 
    },
  ];

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
            <div className="text-brand-blue font-black uppercase tracking-[0.2em] text-xs mb-4">Our Work</div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 italic">
                Case studies <br />of <span className="text-brand-blue">Success.</span>
            </h1>
        </header>

        <div className="grid md:grid-cols-2 gap-12">
            {projects.map((project, i) => (
                <motion.div 
                   key={i}
                   initial={{ opacity: 0, scale: 0.95 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="group cursor-pointer"
                >
                    <div className="aspect-[4/3] rounded-[3rem] overflow-hidden bg-brand-gray relative mb-8 shadow-sm group-hover:shadow-2xl transition-all duration-700">
                        <img 
                            src={project.img} 
                            alt={project.title} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                                <ExternalLink size={24} className="text-brand-navy" />
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-3">{project.category}</div>
                        <h3 className="text-3xl font-black tracking-tight mb-2 group-hover:text-brand-blue transition-colors">{project.title}</h3>
                        <p className="text-gray-500 font-light max-w-sm">{project.desc}</p>
                    </div>
                </motion.div>
            ))}
        </div>

        <section className="mt-32 p-16 bg-brand-gray rounded-[4rem] text-center">
             <h2 className="text-4xl font-black mb-6">Have a project in mind?</h2>
             <p className="text-xl text-gray-500 mb-10 font-light">We love working on ambitious ideas. Let's make it real.</p>
             <button className="bg-brand-navy text-white px-12 py-5 rounded-3xl font-black text-xl hover:bg-brand-blue transition-all flex items-center gap-4 mx-auto">
                Get Started <ArrowRight />
             </button>
        </section>
      </div>
    </div>
  );
}
