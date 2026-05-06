import { Contact } from '../components/ExtraSections';
import { motion } from 'motion/react';
import { Shield, Lock, Eye } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="pt-20">
      <div className="bg-brand-gray/50 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4">Let's <br />Connect.</h1>
                <p className="text-xl text-gray-500 font-light">Direct and immediate strategic consultation.</p>
            </div>
            <div className="md:w-1/2 flex gap-8">
                {[
                    { icon: Shield, label: 'Secure' },
                    { icon: Lock, label: 'Private' },
                    { icon: Eye, label: 'Focused' }
                ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-brand-blue">
                            <item.icon size={20} />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
      <Contact />
      
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="p-12 glass rounded-[3rem] border-brand-gray text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-brand-blue to-transparent" />
             <h3 className="text-2xl font-black mb-4">Global Network</h3>
             <p className="text-gray-500 max-w-lg mx-auto font-light mb-12">
                We work across all time zones to support our international client base. Response time is typically under 12 hours.
             </p>
             <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40">
                <span className="font-black text-4xl">NEW YORK</span>
                <span className="font-black text-4xl">LONDON</span>
                <span className="font-black text-4xl">DUBAI</span>
                <span className="font-black text-4xl">KARACHI</span>
             </div>
        </div>
      </div>
    </div>
  );
}
