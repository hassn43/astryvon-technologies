import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Mail, Phone, MapPin, Instagram, Linkedin, Twitter, Github, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

// --- ABOUT SECTION ---
export function About() {
  return (
    <section id="about" className="py-32 px-6 bg-brand-navy text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="relative"
        >
          <div className="aspect-[3/4] rounded-[3rem] overflow-hidden rotate-3 border-4 border-white/10 shadow-2xl">
            <img 
              src="/input_file_1.png" 
              alt="Muhammad Hassan" 
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 p-10 bg-brand-blue rounded-3xl shadow-2xl -rotate-3">
             <div className="text-4xl font-black">5+</div>
             <div className="text-sm font-bold uppercase tracking-wider opacity-80">Years Excellence</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-brand-blue font-black uppercase tracking-[0.2em] text-xs mb-4 text-center">About Astryvon</div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-8 leading-tight text-center">We don't just design.<br />We build <span className="text-brand-blue">systems.</span></h2>
          <p className="text-xl text-gray-400 mb-10 leading-relaxed font-light text-center">
            Led by Muhammad Hassan, Astryvon Technologies is a Boutique Studio based in Pakistan, serving global clients with high-performance digital strategy and engineering.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              "Performance First Architecture",
              "AI-Driven Automation",
              "Strategic Brand Development",
              "Data-Backed Decisions"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="w-6 h-6 bg-brand-blue rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// --- PROCESS SECTION ---
export function Process() {
  const steps = [
    { name: 'Discover', desc: 'We dive deep into your business goals, target audience, and market landscape.' },
    { name: 'Strategy', desc: 'Crafting a bespoke roadmap focused on ROI and scalable growth.' },
    { name: 'Execute', desc: 'Our elite engineers and designers bring the vision to life with precision.' },
    { name: 'Optimize', desc: 'Rigorous testing and refinement to ensure peak performance.' },
    { name: 'Scale', desc: 'Deploying systems that continue to grow with your business.' },
  ];

  return (
    <section id="process" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="text-brand-blue font-black uppercase tracking-[0.2em] text-xs mb-4">How we work</div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">Our Proven <span className="text-brand-blue">Flow</span></h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[60px] left-0 right-0 h-1 bg-brand-gray -z-10" />
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-white border-4 border-brand-gray rounded-full flex items-center justify-center mx-auto mb-6 transition-all group-hover:border-brand-blue group-hover:bg-brand-blue">
                  <span className="text-xl font-black group-hover:text-white">{i + 1}</span>
                </div>
                <h3 className="text-xl font-black mb-3">{step.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// --- PORTFOLIO ---
export function Portfolio() {
    const projects = [
        { title: 'Nexus SaaS', category: 'Web App', img: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=2670' },
        { title: 'Aether Branding', category: 'Visual Identity', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=2671' },
        { title: 'Flux Mobile', category: 'UI/UX Design', img: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&q=80&w=2670' },
    ];

    return (
        <section id="portfolio" className="py-32 px-6 bg-brand-gray">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <div className="text-brand-blue font-black uppercase tracking-[0.2em] text-xs mb-4">Latest Work</div>
                        <h2 className="text-5xl font-black tracking-tighter">Case Studies</h2>
                    </div>
                    <button className="hidden md:flex items-center gap-2 font-bold text-brand-blue hover:translate-x-2 transition-all">
                        View all projects <ArrowRight className="w-5 h-5" />
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-[2rem] overflow-hidden shadow-sm group"
                        >
                            <div className="aspect-video overflow-hidden">
                                <img 
                                  src={project.img} 
                                  alt={project.title} 
                                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" 
                                  referrerPolicy="no-referrer"
                                />
                            </div>
                            <div className="p-8">
                                <div className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-2">{project.category}</div>
                                <h3 className="text-2xl font-black">{project.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// --- CONTACT SECTION ---
export function Contact() {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setFormState('success');
      } else {
        setFormState('error');
      }
    } catch (err) {
      setFormState('error');
    }
  };

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
        <div>
           <div className="text-brand-blue font-black uppercase tracking-[0.2em] text-xs mb-4">Start a project</div>
           <h2 className="text-6xl font-black tracking-tighter mb-8 leading-tight">Ready to build <br />the <span className="text-brand-blue">future?</span></h2>
           <p className="text-xl text-gray-500 mb-12 font-light">
             Whether you're a startup or an enterprise, we're here to help you scale. Drop us a message and let's talk transition.
           </p>

           <div className="space-y-6">
              {[
                  { icon: Mail, label: 'Email', value: 'astryvon.technologies@gmail.com' },
                  { icon: Phone, label: 'WhatsApp', value: '+92 327 2703345' },
                  { icon: MapPin, label: 'Location', value: 'Pakistan' }
              ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-brand-gray rounded-2xl flex items-center justify-center">
                        <item.icon className="text-brand-blue w-6 h-6" />
                     </div>
                     <div>
                        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{item.label}</div>
                        <div className="font-bold">{item.value}</div>
                     </div>
                  </div>
              ))}
           </div>
        </div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="glass p-10 rounded-[2.5rem] shadow-2xl border-white/40"
        >
          {formState === 'success' ? (
            <div className="text-center py-20">
               <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Check className="w-10 h-10" />
               </div>
               <h3 className="text-3xl font-black mb-4">Thank You!</h3>
               <p className="text-gray-500">Your inquiry has been received. Our team will get back to you shortly.</p>
               <button onClick={() => setFormState('idle')} className="mt-8 text-brand-blue font-bold">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-60">Full Name</label>
                  <input name="name" required className="w-full bg-white border border-brand-gray px-5 py-4 rounded-2xl outline-none focus:border-brand-blue transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-60">Email Address</label>
                  <input name="email" type="email" required className="w-full bg-white border border-brand-gray px-5 py-4 rounded-2xl outline-none focus:border-brand-blue transition-all" placeholder="john@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-60">Business / Startup Name</label>
                <input name="business" className="w-full bg-white border border-brand-gray px-5 py-4 rounded-2xl outline-none focus:border-brand-blue transition-all" placeholder="Acme Inc." />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-60">Message</label>
                <textarea name="message" required rows={4} className="w-full bg-white border border-brand-gray px-5 py-4 rounded-2xl outline-none focus:border-brand-blue transition-all resize-none" placeholder="Tell us about your project goals..." />
              </div>

              <button 
                type="submit" 
                disabled={formState === 'loading'}
                className="w-full bg-brand-navy text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-brand-blue transition-all disabled:opacity-50 shadow-lg"
              >
                {formState === 'loading' ? 'Processing...' : 'Send Inquiry'}
                <ArrowRight className="w-5 h-5" />
              </button>
              {formState === 'error' && <p className="text-red-500 text-sm font-medium text-center">Something went wrong. Please try again.</p>}
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// --- FOOTER ---
export function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-32 pb-12 px-6 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <Link to="/" className="inline-block mb-8">
              <img src="/input_file_0.png" alt="Astryvon Logo" className="h-10 md:h-12 w-auto invert brightness-200 grayscale contrast-150" />
            </Link>
            <p className="max-w-xs text-gray-400 font-light leading-relaxed mb-8">
              Premium digital solutions for high-performance brands. We build systems that drive scale and innovation.
            </p>
            <div className="flex gap-4">
              {[Instagram, Linkedin, Twitter, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-blue transition-all group">
                  <Icon className="w-5 h-5 text-gray-400 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
             <h4 className="font-bold text-lg mb-6">Quick Links</h4>
             <ul className="space-y-4 text-gray-400 font-medium">
                <li><Link to="/services" className="hover:text-brand-blue">Services</Link></li>
                <li><Link to="/about" className="hover:text-brand-blue">About Us</Link></li>
                <li><Link to="/portfolio" className="hover:text-brand-blue">Portfolio</Link></li>
                <li><Link to="/contact" className="hover:text-brand-blue">Contact</Link></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-lg mb-6">Newsletter</h4>
             <p className="text-sm text-gray-400 mb-6">Get the latest insights on digital growth.</p>
             <div className="flex gap-2">
                <input className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none text-sm w-full" placeholder="email@example.com" />
                <button className="bg-brand-blue p-3 rounded-xl"><ArrowRight className="w-5 h-5" /></button>
             </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500 font-medium">
           <div>© 2026 Astryvon Technologies. All rights reserved.</div>
           <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
           </div>
        </div>
      </div>
    </footer>
  );
}
