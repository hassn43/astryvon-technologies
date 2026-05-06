import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Shield, Zap, Globe, MessageSquare, BarChart, Rocket, Monitor, Mail, Phone, MapPin, ChevronRight, Check } from 'lucide-react';
import { cn } from '../lib/utils';

// --- NAVBAR ---
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <motion.div 
        className="scroll-progress h-[3px]" 
        style={{ scaleX: scrollYProgress }} 
      />
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
        isScrolled ? "py-4" : "py-6"
      )}>
      <div className={cn(
        "max-w-7xl mx-auto flex items-center justify-between px-8 py-3 transition-all duration-500 rounded-2xl",
        isScrolled ? "glass shadow-lg shadow-brand-navy/5 border-brand-navy/5" : "bg-transparent"
      )}>
        <Link to="/" className="flex items-center gap-2 group">
          <img src="/input_file_0.png" alt="Astryvon Logo" className="h-10 md:h-12 w-auto object-contain" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8 text-[13px] font-bold uppercase tracking-widest text-brand-navy/60">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href} 
                className={cn(
                  "hover:text-brand-blue transition-colors relative group py-2",
                  location.pathname === link.href && "text-brand-blue"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute bottom-0 left-0 w-full h-0.5 bg-brand-blue scale-x-0 group-hover:scale-x-100 transition-transform origin-left",
                  location.pathname === link.href && "scale-x-100"
                )} />
              </Link>
            ))}
          </div>
          <Link to="/contact" className="bg-brand-navy text-white px-7 py-3 rounded-xl text-sm font-bold hover:bg-brand-blue transition-all shadow-lg shadow-brand-navy/10 hover:shadow-brand-blue/20 hover:-translate-y-0.5">
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden w-10 h-10 flex items-center justify-center bg-brand-gray rounded-xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl absolute top-full left-6 right-6 mt-4 rounded-3xl shadow-2xl border border-brand-gray"
          >
            <div className="p-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href} 
                  className={cn(
                    "text-2xl font-black tracking-tight",
                    location.pathname === link.href ? "text-brand-blue" : "text-brand-navy"
                  )} 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="bg-brand-navy text-white px-8 py-5 rounded-2xl font-black text-center text-lg mt-4 shadow-xl" onClick={() => setIsMobileMenuOpen(false)}>
                Book a Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  </>
  );
}

// --- HERO ---
export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <section className="relative pt-32 pb-20 px-6 bg-glow overflow-hidden min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue/10 text-brand-blue rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" />
            Now accepting new projects
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tight">
            Strategy.<br />Systems.<br /><span className="text-gradient">Growth.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-light">
            We build digital experiences that help brands grow smarter. From high-performance websites to AI-driven automation systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="bg-brand-navy text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-blue hover:translate-y-[-2px] transition-all shadow-lg hover:shadow-brand-blue/20">
              Book a Call <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/services" className="bg-white border-2 border-brand-gray/50 px-8 py-4 rounded-2xl font-bold hover:bg-brand-gray transition-all text-center">
              Explore Services
            </Link>
          </div>
        </motion.div>

        <motion.div
          style={{ y: y1 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 p-4 glass rounded-[3rem] shadow-2xl border-white/40">
             <img 
               src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
               alt="Dashboard Visual" 
               className="rounded-[2.5rem] w-full"
               referrerPolicy="no-referrer"
             />
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -top-6 -right-6 p-6 glass rounded-3xl shadow-xl w-48 border-brand-blue/10"
             >
                <div className="flex items-center gap-3 mb-2">
                  <BarChart className="text-brand-blue w-6 h-6" />
                  <span className="text-xs font-bold uppercase tracking-wider opacity-60">Revenue</span>
                </div>
                <div className="text-2xl font-black text-brand-navy">+124%</div>
             </motion.div>
             <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -bottom-8 -left-8 p-6 glass rounded-3xl shadow-xl w-56 flex items-center gap-4 border-brand-blue/10"
             >
                <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center">
                  <Rocket className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold opacity-60 uppercase">Growth</div>
                  <div className="font-black text-brand-navy">Scale Active</div>
                </div>
             </motion.div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-blue/20 blur-[150px] -z-10" />
        </motion.div>
      </div>
    </section>
  );
}

// --- STATS ---
export function Stats() {
  const stats = [
    { label: 'Projects Completed', value: '150+' },
    { label: 'Client Satisfaction', value: '100%' },
    { label: 'Industries Served', value: '12+' },
    { label: 'Growth Driven', value: '$8M+' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-8 glass rounded-3xl text-center hover:translate-y-[-5px] transition-all"
          >
            <div className="text-4xl font-black mb-2">{stat.value}</div>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-tight">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// --- SERVICES ---
export function Services() {
  const services = [
    { title: 'Website Development', icon: Monitor, description: 'High-performance, pixel-perfect web applications built for speed.' },
    { title: 'AI Automation', icon: Zap, description: 'Custom AI systems that automate your workflows and scale intelligence.' },
    { title: 'Digital Marketing', icon: BarChart, description: 'Strategic growth campaigns that convert attention into revenue.' },
    { title: 'Branding', icon: Shield, description: 'Visual identities that resonate and stand the test of time.' },
    { title: 'UI/UX Design', icon: Globe, description: 'Experiences designed with users first, built to perform.' },
    { title: 'Meta Ads', icon: MessageSquare, description: 'ROI-focused advertising on the world most powerful platforms.' },
  ];

  return (
    <section id="services" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="text-brand-blue font-black uppercase tracking-[0.2em] text-xs mb-4">Our Expertise</div>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter">Premium solutions for <br /><span className="text-brand-blue">modern enterprises.</span></h2>
          </div>
          <p className="text-gray-500 max-w-sm mb-2 font-light">
            We don't just create designs. We build systems that perform and scale with your vision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -10 }}
              className="p-10 group bg-brand-gray hover:bg-brand-navy rounded-[2.5rem] transition-all duration-500 border border-brand-gray shadow-sm hover:shadow-2xl"
            >
              <div className="w-16 h-16 bg-white group-hover:bg-brand-blue rounded-2xl flex items-center justify-center mb-8 shadow-sm transition-colors duration-500">
                <service.icon className="w-8 h-8 text-brand-blue group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-black mb-4 group-hover:text-white transition-colors duration-500">{service.title}</h3>
              <p className="text-gray-500 group-hover:text-gray-400 font-light leading-relaxed transition-colors duration-500">
                {service.description}
              </p>
              <div className="mt-8 flex items-center gap-2 text-brand-blue group-hover:text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-all">
                Learn More <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
