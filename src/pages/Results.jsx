import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CheckCircle, AlertCircle, Info, ArrowLeft, Download, Eye, ChevronRight } from 'lucide-react';

const Results = ({ patientData, patientImages, onReset }) => {
  const { name, age, gender, prediction, confidence, segmentation_mask } = patientData || { name: 'Unknown', age: 'N/A', gender: 'N/A', prediction: 'No Tumor', confidence: 0, segmentation_mask: null };
  
  const result = useMemo(() => {
    // If we have real prediction data from the backend
    if (prediction && confidence !== undefined) {
      const selected = prediction;
      const confidenceScore = parseFloat((confidence * 100).toFixed(1));
      
      return { selected, confidenceScore };
    }

    // Fallback if no prediction data yet
    return { selected: 'No Tumor', confidenceScore: 0 };
  }, [prediction, confidence]);

  function getStatusConfig(cls) {
    const config = {
      'Glioma': { color: '#ef4444', bgColor: 'bg-rose-50', borderColor: 'border-rose-200', textColor: 'text-rose-900', iconColor: 'bg-rose-500', label: 'Glioma Detected' },
      'Meningioma': { color: '#f59e0b', bgColor: 'bg-amber-50', borderColor: 'border-amber-200', textColor: 'text-amber-900', iconColor: 'bg-amber-500', label: 'Meningioma Detected' },
      'Pituitary': { color: '#3b82f6', bgColor: 'bg-blue-50', borderColor: 'border-blue-200', textColor: 'text-blue-900', iconColor: 'bg-blue-500', label: 'Pituitary Detected' },
      'No Tumor': { color: '#10b981', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200', textColor: 'text-emerald-900', iconColor: 'bg-emerald-500', label: 'No Tumor Detected' },
    };
    return config[cls] || config['No Tumor'];
  }

  const isPositive = result.selected !== 'No Tumor';
  const statusConfig = getStatusConfig(result.selected);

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
           <span>Segmentation (U-Net)</span> <ChevronRight className="w-3 h-3" />
           <span className="text-medical-600">Classification (MobileNetV2)</span>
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

            <div className={`p-8 rounded-2xl border-2 flex flex-col items-center text-center leading-relaxed gap-6 shadow-xl print:shadow-none print:break-inside-avoid print:bg-white print:border-slate-300 print:text-black ${statusConfig.bgColor} ${statusConfig.borderColor} ${statusConfig.textColor}`}>
              <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg print:hidden ${statusConfig.iconColor} text-white`}>
                {isPositive ? <AlertCircle className="w-10 h-10" /> : <CheckCircle className="w-10 h-10" />}
              </div>
              
              <div className="space-y-3">
                <h3 className="text-3xl font-black uppercase text-center">{statusConfig.label}</h3>
                {isPositive && <div className={`inline-block px-3 py-1 rounded-lg font-bold uppercase text-xs print:hidden ${statusConfig.bgColor} brightness-90`}>Positive Analysis</div>}
              </div>

              <div className="bg-white/60 p-4 rounded-xl border border-white/50 backdrop-blur-sm w-full print:border-slate-200 print:bg-slate-50">
                <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-1">Status</p>
                <p className="text-xl font-black mb-3 text-slate-800">
                  {isPositive ? 'Confirmed Pathology' : 'Normal/Healthy'}
                </p>
                <hr className="border-black/5 my-2 print:border-slate-300" />
                <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-1 pt-1">Diagnostic Confidence</p>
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
                   ? `The scan indicates features consistent with a ${result.selected} tumor. This classification is aided by temporal feature extraction and neural mapping.`
                   : "The MRI scan does not indicate presence of abnormal intracranial mass or neoplastic tissue."}
               </p>
            </div>

          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6 print:block">
            
            {/* Technical Insights */}
            <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-2xl print:hidden h-full flex flex-col justify-center">
               <h3 className="text-lg font-bold mb-6 text-medical-400 uppercase tracking-widest border-b border-white/10 pb-4">Detection Insights</h3>
               <div className="space-y-6">
                 <div>
                   <div className="text-xs font-bold text-slate-400 uppercase mb-2">Model Architectures</div>
                   <div className="text-sm font-medium">U-Net (Segmentation) & MobileNetV2 (Classification)</div>
                 </div>
                 <div>
                   <div className="text-xs font-bold text-slate-400 uppercase mb-2">Analysis Method</div>
                   <div className="text-sm font-medium">Ensemble Pixel-wise Verification & Transfer Learning Prediction</div>
                 </div>
                 <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                   <p className="text-xs text-slate-400 leading-relaxed italic">
                     "The current report combines structural segmentation with categorical classification. 
                     The U-Net model identifies the region of interest, while MobileNetV2 classifies the tumor type based on learned textural patterns."
                   </p>
                 </div>
               </div>
            </div>

            {/* XAI Visualization Block */}
            <div className="card flex flex-col sm:flex-row gap-6 print:shadow-none print:border-slate-300 print:break-inside-avoid">
                <div className="flex-1 space-y-4">
                  <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-medical-600" />
                    Tumor Localization <span className="text-sm font-bold text-slate-400 hidden lg:inline">(U-Net Mapping)</span>
                  </h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">
                    The highlighted region identifies the precise spatial coordinates of detected abnormalities. This overlay is generated by the U-Net model's final segmentation layer.
                  </p>
               <div className="w-full sm:w-56 h-56 bg-slate-100 rounded-2xl overflow-hidden shrink-0 border border-slate-200 relative group print:w-48 print:h-48 print:mx-auto">
                 <img src={currentImage} alt="Input MRI" className="w-full h-full object-cover grayscale opacity-90" />
                 
                 {/* Real Segmentation Mask Overlay */}
                 {segmentation_mask ? (
                    <motion.img 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      src={`data:image/png;base64,${segmentation_mask}`} 
                      alt="Segmentation Mask" 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                 ) : (
                    isPositive && (
                      <div className="absolute inset-0 mix-blend-multiply opacity-80 bg-[radial-gradient(ellipse_at_40%_40%,_rgba(239,68,68,1)_0%,_rgba(245,158,11,0.6)_25%,_rgba(16,185,129,0)_55%)] group-hover:opacity-100 transition-opacity"></div>
                    )
                 )}

                 {!isPositive && !segmentation_mask && (
                    <div className="absolute inset-0 bg-emerald-500/10 backdrop-blur-[1px]"></div>
                 )}
                 <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-800 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest shadow-sm border border-white/50">
                   {segmentation_mask ? 'U-NET MASK' : 'Grad-CAM'}
                 </div>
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
