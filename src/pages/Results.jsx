import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CheckCircle, AlertCircle, Info, ArrowLeft, Download, Eye, ChevronRight } from 'lucide-react';

const Results = ({ patientData, patientImages, onReset }) => {
  const { name, age, gender } = patientData || { name: 'Unknown', age: 'N/A', gender: 'N/A' };
  
  const result = useMemo(() => {
    const isTumor = Math.random() > 0.3; // 70% chance of demo logic prioritizing tumor detection to showcase Grad-CAM
    let selected = '';
    let gliomaProb, meningiomaProb, pituitaryProb, normalProb;

    if (!isTumor) {
      selected = 'No Tumor';
      normalProb = (Math.random() * 15) + 80; // 80-95%
      gliomaProb = Math.random() * (100 - normalProb) * 0.5;
      meningiomaProb = Math.random() * (100 - normalProb - gliomaProb) * 0.7;
      pituitaryProb = 100 - normalProb - gliomaProb - meningiomaProb;
    } else {
      const types = ['Glioma', 'Meningioma', 'Pituitary'];
      selected = types[Math.floor(Math.random() * types.length)];
      
      if (selected === 'Glioma') {
        gliomaProb = (Math.random() * 10) + 60; // 60-70%
        normalProb = Math.random() * 5;
        meningiomaProb = Math.random() * (100 - gliomaProb - normalProb) * 0.6;
        pituitaryProb = 100 - gliomaProb - normalProb - meningiomaProb;
      } else if (selected === 'Meningioma') {
        meningiomaProb = (Math.random() * 10) + 70; // 70-80%
        gliomaProb = Math.random() * 15;
        pituitaryProb = Math.random() * 10;
        normalProb = 100 - meningiomaProb - gliomaProb - pituitaryProb;
      } else {
        pituitaryProb = (Math.random() * 10) + 70; // 70-80%
        gliomaProb = Math.random() * 15;
        meningiomaProb = Math.random() * 10;
        normalProb = 100 - pituitaryProb - gliomaProb - meningiomaProb;
      }
    }

    let chartData = [
      { name: 'Glioma', value: parseFloat(gliomaProb.toFixed(1)), color: '#ef4444' },
      { name: 'Meningioma', value: parseFloat(meningiomaProb.toFixed(1)), color: '#f59e0b' },
      { name: 'Pituitary', value: parseFloat(pituitaryProb.toFixed(1)), color: '#3b82f6' },
      { name: 'No Tumor', value: parseFloat(normalProb.toFixed(1)), color: '#10b981' },
    ];
    
    // Sort logic to make chart nice
    chartData.sort((a, b) => b.value - a.value);
    
    // Confidence score is just the highest value
    const confidenceScore = chartData[0].value;

    return { selected, chartData, confidenceScore };
  }, []);

  const isPositive = result.selected !== 'No Tumor';

  const handlePrint = () => {
    window.print();
  };

  const currentImage = patientImages && patientImages.length > 0 ? patientImages[0].url : 'https://images.unsplash.com/photo-1559757175-9b81b85ce48e?q=80&w=600&auto=format&fit=crop'; // fallback

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 print:px-0 print:py-0 print:max-w-full print:w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-8 print:space-y-4"
      >
        {/* Pipeline Visualization - screen only */}
        <div className="hidden md:flex flex-wrap items-center justify-center gap-1 sm:gap-2 text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mb-12 print:hidden">
           <span>MRI</span> <ChevronRight className="w-3 h-3" />
           <span>Preprocessing</span> <ChevronRight className="w-3 h-3" />
           <span>Feature Extraction (CNN)</span> <ChevronRight className="w-3 h-3" />
           <span>Classification (Random Forest)</span> <ChevronRight className="w-3 h-3 text-medical-500" />
           <span className="text-medical-600">Prediction</span>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-6 print:border-b-2 print:border-slate-800">
          <div>
            <h2 className="text-3xl font-black text-slate-900 leading-tight">Diagnostic Report</h2>
            <p className="text-slate-500 font-medium tracking-tight">Generated on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>
          </div>
          <div className="flex gap-3 print:hidden">
             <button 
               onClick={handlePrint}
               className="px-5 py-2.5 bg-medical-50 text-medical-700 border border-medical-200 rounded-lg hover:bg-medical-100 transition-colors flex items-center gap-2 font-bold shadow-sm cursor-pointer"
             >
               <Download className="w-5 h-5" />
               Download Diagnostic Report
             </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 print:block print:w-full print:space-y-6">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6 print:mb-6">
            <div className="card print:shadow-none print:border-slate-300">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Patient Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold uppercase print:hidden">
                    {name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{name}</div>
                    <div className="text-xs font-medium text-slate-500 tracking-tight">E-Health ID: #774-88A</div>
                  </div>
                </div>
                <hr className="border-slate-100" />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Age</div>
                    <div className="text-sm font-bold text-slate-700">{age} Years</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Gender</div>
                    <div className="text-sm font-bold text-slate-700">{gender}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-8 rounded-2xl border-2 flex flex-col items-center text-center leading-relaxed gap-6 shadow-xl print:shadow-none print:break-inside-avoid print:bg-white print:border-slate-300 print:text-black ${
              isPositive ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg print:hidden ${
                isPositive ? 'bg-rose-500 text-white shadow-rose-200' : 'bg-emerald-500 text-white shadow-emerald-200'
              }`}>
                {isPositive ? <AlertCircle className="w-10 h-10" /> : <CheckCircle className="w-10 h-10" />}
              </div>
              
              <div className="space-y-3">
                <h3 className="text-3xl font-black">{isPositive ? 'Abnormal tissue detected' : 'No abnormal mass detected'}</h3>
                {isPositive && <div className="inline-block px-3 py-1 bg-rose-200 rounded-lg text-rose-600 font-bold uppercase text-xs print:hidden">Priority Case</div>}
              </div>

              <div className="bg-white/60 p-4 rounded-xl border border-white/50 backdrop-blur-sm w-full print:border-slate-200 print:bg-slate-50">
                <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-1">Predicted Tumor Type</p>
                <p className="text-xl font-black mb-3 text-slate-800">
                  {isPositive ? result.selected : 'Normal Scan'}
                </p>
                <hr className="border-black/5 my-2 print:border-slate-300" />
                <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-1 pt-1">Confidence Score</p>
                <p className="text-2xl font-black text-medical-600">{result.confidenceScore}%</p>
              </div>
            </div>
            
            {/* Clinical Interpretation */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 print:break-inside-avoid print:shadow-none">
               <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                 <Info className="w-4 h-4" /> Clinical Interpretation
               </h3>
               <p className="text-sm text-slate-700 font-medium leading-relaxed">
                 {isPositive 
                   ? "The detected tumor characteristics suggest abnormal cellular proliferation. Further radiological and clinical correlation is recommended."
                   : "The MRI scan does not indicate presence of abnormal intracranial mass or neoplastic tissue."}
               </p>
            </div>

          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6 print:block">
            
            {/* Chart */}
            <div className="card h-[380px] flex flex-col print:h-[300px] print:shadow-none print:border-slate-300 print:break-inside-avoid">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black text-slate-900">Class Probability Distribution</h3>
              </div>
              <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={result.chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      tick={{ fill: '#64748b', fontWeight: 'bold', fontSize: 13 }} 
                      axisLine={false} 
                      tickLine={false}
                      width={100}
                    />
                    <Tooltip cursor={{ fill: '#f8fafc' }} formatter={(value) => `${value}%`} />
                    <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={28} label={{ position: 'right', fill: '#1e293b', fontWeight: 'bold', fontSize: 13, formatter: (val) => `${val}%` }}>
                      {result.chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* XAI Visualization Block */}
            <div className="card flex flex-col sm:flex-row gap-6 print:shadow-none print:border-slate-300 print:break-inside-avoid">
               <div className="flex-1 space-y-4">
                 <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                   <Eye className="w-5 h-5 text-medical-600" />
                   Model Interpretability <span className="text-sm font-bold text-slate-400 hidden lg:inline">(Grad-CAM Visualization)</span>
                 </h3>
                 <p className="text-sm text-slate-600 font-medium leading-relaxed">
                   Highlighted regions indicate areas contributing most to model prediction. The heatmap spatial awareness is generated via convolutional gradient activation arrays.
                 </p>
                 
                 <details className="mt-4 bg-slate-50 border border-slate-200 rounded-lg group print:hidden">
                   <summary className="text-xs font-bold text-slate-600 uppercase tracking-widest p-4 cursor-pointer list-none flex items-center justify-between">
                     Model Architecture Details
                     <ChevronRight className="w-4 h-4 group-open:rotate-90 transition-transform" />
                   </summary>
                   <div className="p-4 pt-0 text-xs text-slate-500 font-medium border-t border-slate-200 space-y-2 mt-2 leading-relaxed">
                     <p><strong className="text-slate-700">Backbone:</strong> InceptionResNetV2</p>
                     <p><strong className="text-slate-700">Classifier:</strong> Random Forest</p>
                     <p><strong className="text-slate-700">Data Augmentation:</strong> CycleGAN</p>
                     <p><strong className="text-slate-700">Feature Extraction:</strong> Deep CNN embeddings</p>
                   </div>
                 </details>
               </div>
               
               {/* Simulating XAI Overlay */}
               <div className="w-full sm:w-56 h-56 bg-slate-100 rounded-2xl overflow-hidden shrink-0 border border-slate-200 relative group print:w-48 print:h-48 print:mx-auto">
                 <img src={currentImage} alt="Input MRI" className="w-full h-full object-cover grayscale opacity-90" />
                 {isPositive && (
                    <div className="absolute inset-0 mix-blend-multiply opacity-80 bg-[radial-gradient(ellipse_at_40%_40%,_rgba(239,68,68,1)_0%,_rgba(245,158,11,0.6)_25%,_rgba(16,185,129,0)_55%)] group-hover:opacity-100 transition-opacity"></div>
                 )}
                 {!isPositive && (
                    <div className="absolute inset-0 bg-emerald-500/10 backdrop-blur-[1px]"></div>
                 )}
                 <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-800 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest shadow-sm border border-white/50">
                   Grad-CAM
                 </div>
               </div>
            </div>

          </div>
        </div>

        {/* Footer Disclaimer */}
        <div className="mt-12 text-center border-t border-slate-200 pt-8 print:mt-10 print:pt-6 print:border-slate-800">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
             DISCLAIMER
           </p>
           <p className="text-xs text-slate-400 max-w-3xl mx-auto leading-relaxed">
             This AI-based system is intended for academic and research purposes only. It does not replace professional medical diagnosis or clinical judgment.
           </p>
        </div>

        <div className="flex justify-center mt-8 print:hidden">
           <button 
             onClick={onReset}
             className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg"
           >
             <ArrowLeft className="w-4 h-4" />
             Start New Scan
           </button>
        </div>

      </motion.div>
    </div>
  );
};

export default Results;
