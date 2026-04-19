import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Loader2, Database, Brain, Network, Microchip, ArrowRight } from 'lucide-react';

const Analysis = ({ patientImages, onComplete, onResult }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing neural networks...");

  const statusMessages = [
    "Performing image normalization...",
    "Extracting deep features...",
    "Running inference using trained model...",
    "Analyzing tumor patterns..."
  ];

  useEffect(() => {
    const runAnalysis = async () => {
      if (!patientImages || patientImages.length === 0) {
        setStatus("No image found to analyze.");
        return;
      }

      try {
        const image = patientImages[0];
        const formData = new FormData();
        formData.append('file', image.file);

        // API Call to FastAPI
        const response = await fetch('http://localhost:8000/predict', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) throw new Error("Backend connection failed");
        
        const result = await response.json();
        
        // Pass result up to App state
        if (onResult) onResult(result);

        // Completion logic
        setProgress(100);
        setStatus("Analysis Complete");
      } catch (error) {
        console.error("Analysis error:", error);
        setStatus("Error: Could not reach backend server.");
      }
    };

    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev >= 90 ? prev : prev + 2));
    }, 100);

    const statusTimer = setInterval(() => {
      setStatus(statusMessages[Math.floor(Math.random() * statusMessages.length)]);
    }, 1000);

    runAnalysis();

    return () => {
      clearInterval(progressTimer);
      clearInterval(statusTimer);
    };
  }, [patientImages, onResult]);

  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card p-12 bg-slate-900 border-slate-800 text-white shadow-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-medical-600/10 to-transparent"></div>
        
        <div className="relative z-10">
          <div className="w-24 h-24 bg-medical-500/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse border border-medical-500/30">
            <Brain className="w-12 h-12 text-medical-400" />
          </div>

          <h2 className="text-3xl font-black mb-4">Analyzing MRI...</h2>
          
          <div className="flex items-center gap-2 justify-center mb-10 text-medical-400 font-mono text-sm tracking-wider uppercase">
            <Loader2 className="w-4 h-4 animate-spin" />
            {status}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>System Integrity: Optimal</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            
            <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden p-1 border border-slate-700 shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-medical-600 to-medical-400 rounded-full shadow-[0_0_20px_rgba(14,165,233,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              ></motion.div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-slate-800">
             <div className="flex flex-col items-center gap-2 opacity-50">
               <Database className="w-5 h-5" />
               <span className="text-[10px] font-bold uppercase tracking-tighter">Feature Extractor</span>
             </div>
             <div className="flex flex-col items-center gap-2">
               <Network className="w-5 h-5 text-medical-400" />
               <span className="text-[10px] font-bold uppercase tracking-tighter text-medical-400">CNN Model</span>
             </div>
             <div className="flex flex-col items-center gap-2 opacity-50">
               <Microchip className="w-5 h-5" />
               <span className="text-[10px] font-bold uppercase tracking-tighter">Compute Node</span>
             </div>
          </div>
        </div>

        {progress >= 100 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 mt-12 pt-8 border-t border-slate-800 flex justify-center"
          >
             <button onClick={onComplete} className="btn-primary py-4 px-12 text-lg group shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.5)]">
               See Results
               <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
             </button>
          </motion.div>
        )}
      </motion.div>
      
      <p className="mt-8 text-slate-500 text-sm font-medium italic">
        "Advanced deep learning allows for automated segmentation of brain lesions with human-level accuracy."
      </p>
    </div>
  );
};

export default Analysis;
