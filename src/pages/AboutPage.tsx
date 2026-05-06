import { motion } from 'motion/react';
import { Target, Users, Award, Heart } from 'lucide-react';

export function AboutPage() {
  const values = [
    { title: 'Quality First', icon: Award, desc: 'We never compromise on the quality of our code or design.' },
    { title: 'Client Centric', icon: Heart, desc: 'Your success is our primary metric for performance.' },
    { title: 'Innovation', icon: Target, desc: 'We stay ahead of the curve with emerging technologies.' },
    { title: 'Transparency', icon: Users, desc: 'Open communication and honest feedback at every step.' },
  ];

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
            <div className="text-brand-blue font-black uppercase tracking-[0.2em] text-xs mb-4">The Team</div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
                Pioneering <br /><span className="text-brand-blue">Digital</span> Excellence.
            </h1>
        </header>

        <section className="grid lg:grid-cols-2 gap-20 items-center mb-32">
            <div className="space-y-8">
                <p className="text-2xl text-gray-600 font-light leading-relaxed">
                   Founded by Muhammad Hassan, Astryvon Technologies was born out of a desire to bridge the gap between creative design and high-end engineering.
                </p>
                <p className="text-lg text-gray-500 font-light leading-relaxed">
                    Based in Pakistan, we operate as a globally distributed boutique studio. Our mission is to empower brands with digital systems that don't just look good but perform exceptionally under pressure. We believe in building long-term partnerships, not just projects.
                </p>
                <div className="pt-8 flex gap-12">
                   <div>
                       <div className="text-4xl font-black mb-1">5+</div>
                       <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Years Experience</div>
                   </div>
                   <div>
                       <div className="text-4xl font-black mb-1">150+</div>
                       <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Projects Delivered</div>
                   </div>
                </div>
            </div>
            <div className="aspect-[3/4] bg-brand-gray rounded-[3rem] overflow-hidden rotate-2 relative shadow-2xl border-4 border-brand-gray/20">
                 <img 
                    src="/input_file_1.png" 
                    alt="Muhammad Hassan - Founder" 
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                 />
                 <div className="absolute inset-0 bg-brand-blue/5" />
            </div>
        </section>

        <section className="py-20 bg-brand-navy rounded-[3rem] p-12 text-white">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                {values.map((v, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="space-y-4"
                    >
                        <div className="w-12 h-12 bg-brand-blue rounded-xl flex items-center justify-center">
                            <v.icon />
                        </div>
                        <h3 className="text-xl font-bold">{v.title}</h3>
                        <p className="text-gray-400 font-light text-sm">{v.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
