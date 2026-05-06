import { motion } from 'motion/react';
import { Monitor, Zap, BarChart, Shield, Globe, MessageSquare, ChevronRight, Check } from 'lucide-react';

export function ServicesPage() {
  const detailedServices = [
    {
      title: 'Website Development',
      icon: Monitor,
      features: ['Custom Web Apps', 'E-commerce Solutions', 'Performance Optimization', 'CMS Integration'],
      description: 'We build fast, secure, and scalable web applications using the latest technologies like React, Next.js, and Node.js.'
    },
    {
      title: 'AI Automation',
      icon: Zap,
      features: ['Workflow Automation', 'LLM Integration', 'Custom AI Agents', 'Data Extraction'],
      description: 'Leverage the power of AI to automate repetitive tasks and gain intelligent insights from your data.'
    },
    {
      title: 'Digital Marketing',
      icon: BarChart,
      features: ['SEO Strategy', 'Content Marketing', 'Email Campaigns', 'Growth Hacking'],
      description: 'Boost your online presence and reach your target audience through tailored marketing strategies.'
    },
    {
      title: 'UI/UX Design',
      icon: Globe,
      features: ['Wireframing', 'Prototyping', 'User Research', 'Visual Design'],
      description: 'We create intuitive and engaging user interfaces that provide seamless digital experiences.'
    }
  ];

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-brand-blue font-black uppercase tracking-[0.2em] text-xs mb-4"
            >
                Our Capabilities
            </motion.div>
            <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="text-5xl md:text-7xl font-black tracking-tighter mb-8"
            >
                Scale with <span className="text-brand-blue">Strategic</span> Engineering.
            </motion.h1>
            <motion.p 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="text-xl text-gray-500 max-w-2xl mx-auto font-light"
            >
                We provide a comprehensive suite of digital services designed to help modern enterprises thrive in a competitive landscape.
            </motion.p>
        </header>

        <div className="space-y-32">
          {detailedServices.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
            >
              <div className="lg:w-1/2">
                <div className="w-20 h-20 bg-brand-navy text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl">
                  <service.icon size={32} />
                </div>
                <h2 className="text-4xl font-black mb-6">{service.title}</h2>
                <p className="text-lg text-gray-500 mb-8 leading-relaxed font-light">
                  {service.description}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm font-bold">
                       <div className="w-5 h-5 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center">
                          <Check size={12} strokeWidth={3} />
                       </div>
                       {feature}
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2 w-full aspect-video rounded-[3rem] bg-brand-gray overflow-hidden relative group">
                  <div className="absolute inset-0 bg-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl font-black text-brand-navy/5 select-none uppercase">
                    {service.title.split(' ')[0]}
                  </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
