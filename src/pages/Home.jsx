import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, ShieldCheck, Cpu, Microscope } from 'lucide-react';

const Home = ({ onStart }) => {
  const stats = [
    { label: 'Accuracy', value: '98%', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Precision', value: '97%', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Recall (Sensitivity)', value: '96%', icon: Cpu, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'F1-score', value: '97%', icon: Microscope, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-medical-50 border border-medical-100 rounded-full text-medical-700 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-medical-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-medical-500"></span>
            </span>
            Advanced AI Diagnostics
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Brain Tumor <span className="text-medical-600">Detection</span> System
          </h1>
          
          <div className="space-y-4 mb-8 max-w-2xl">
            <p className="text-lg text-slate-600 leading-relaxed">
              This system leverages advanced Deep Learning architectures and Machine Learning algorithms for automated detection and classification of intracranial tumors from MRI scans.
            </p>
            <ul className="text-sm font-bold text-slate-500 space-y-2 opacity-90">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-medical-500"></div> Hybrid AI Model: InceptionResNetV2 + Random Forest Classifier</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-medical-500"></div> CycleGAN-based Data Augmentation for improved generalization</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button 
              onClick={onStart}
              className="btn-primary py-4 px-8 text-lg group"
            >
              Test Tumor
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all shadow-sm">
              Watch Demo
            </button>
          </div>

          <div className="flex items-center gap-6 text-slate-500">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200">
                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} alt="avatar" className="w-full h-full rounded-full" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium">Trusted by 500+ Medical Professionals</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-medical-500/10 blur-3xl rounded-[3rem]"></div>
          <div className="card relative overflow-hidden backdrop-blur-sm bg-white/80 p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <ShieldCheck className="text-medical-600 w-6 h-6" />
              Model Evaluation Metrics
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  className={`${stat.bg} p-6 rounded-2xl border border-white/50 backdrop-blur-md`}
                >
                  <stat.icon className={`${stat.color} w-6 h-6 mb-3`} />
                  <div className="text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-slate-900 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Processing Efficiency</span>
                <span className="text-medical-400 text-xs font-bold">120ms / scan</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '92%' }}
                  transition={{ duration: 1.5, delay: 1 }}
                  className="h-full bg-medical-500"
                ></motion.div>
              </div>
            </div>

            <p className="mt-6 text-[10px] font-bold text-slate-400 text-center uppercase tracking-tight">
              Performance evaluated on augmented MRI dataset using supervised learning techniques.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
