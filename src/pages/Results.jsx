import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  Download, 
  Search,
  FileText,
  User,
  Activity
} from 'lucide-react';

const Results = ({ patientData, patientImages, onReset }) => {
  const [pathologyResult, setPathologyResult] = useState(null);
  const [isIdentifying, setIsIdentifying] = useState(false);

  const { name, age, gender, prediction, confidence } = patientData || { 
    name: 'Unknown', age: 'N/A', gender: 'N/A', prediction: 'NO', confidence: 0 
  };
  
  const result = useMemo(() => {
    if (prediction) {
      const selected = prediction;
      const confidenceScore = parseFloat((confidence * 100).toFixed(1));
      return { selected, confidenceScore };
    }
    return { selected: 'NO', confidenceScore: 0 };
  }, [prediction, confidence]);

  const handleIdentify = async () => {
    // Access the original file object directly from the state
    const targetFile = patientImages[0]?.file;
    
    if (!targetFile) {
      console.error("No raw file found for classification.");
      return;
    }

    setIsIdentifying(true);
    
    try {
      const formData = new FormData();
      formData.append('file', targetFile);

      const classifyRes = await fetch('http://127.0.0.1:8000/classify', {
        method: 'POST',
        body: formData
      });
      
      const data = await classifyRes.json();
      if (data.status === 'Success') {
        setPathologyResult(data);
      }
    } catch (error) {
      console.error("Identification failed:", error);
    } finally {
      setIsIdentifying(false);
    }
  };

  const isPositive = result.selected === 'YES';
  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Simple Clinical Header */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <button 
              onClick={onReset}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-semibold text-gray-900">Radiology Report</h1>
          </div>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <Download size={18} />
            Download PDF
          </button>
        </div>

        <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
          
          {/* Patient Details Section */}
          <div className="p-8 border-b border-gray-100">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-6 flex items-center gap-2">
              <User size={16} /> Patient Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase mb-1">Patient Name</p>
                <p className="text-lg font-medium text-gray-900">{name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase mb-1">Age</p>
                <p className="text-lg font-medium text-gray-900">{age} Years</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase mb-1">Gender</p>
                <p className="text-lg font-medium text-gray-900">{gender}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            {/* Diagnostic Result Section - Full Width */}
            <div className="p-8">
              <div className="mb-8">
                <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-6 flex items-center gap-2">
                  <Activity size={16} /> Clinical Diagnostic Status
                </h2>
                
                <div className={`flex items-start gap-4 p-6 rounded-xl border ${isPositive ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}>
                  <div className={`mt-1 ${isPositive ? 'text-red-600' : 'text-green-600'}`}>
                    {isPositive ? <AlertCircle size={28} /> : <CheckCircle size={28} />}
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${isPositive ? 'text-red-900' : 'text-green-900'}`}>
                      {isPositive ? 'Potential Mass Detected' : 'No Abnormalities Detected'}
                    </h3>
                    <p className={`text-sm mt-1 ${isPositive ? 'text-red-700' : 'text-green-700'}`}>
                      {isPositive ? 'Automated analysis suggests the presence of a tumor.' : 'No significant structural abnormalities observed.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <AnimatePresence mode="wait">
                  {!pathologyResult ? (
                    <motion.div 
                      key="actions"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-6"
                    >
                      {isPositive ? (
                        <div className="space-y-4">
                          {isIdentifying ? (
                            <div className="p-8 rounded-xl bg-blue-50 border border-blue-100 flex flex-col items-center gap-4">
                              <div className="flex gap-1.5">
                                {[0, 1, 2, 3].map((i) => (
                                  <motion.div
                                    key={i}
                                    animate={{ height: [12, 24, 12] }}
                                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                                    className="w-1.5 bg-blue-500 rounded-full"
                                  />
                                ))}
                              </div>
                              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest animate-pulse">Running Pathology Sequence Analysis...</p>
                            </div>
                          ) : (
                            <button 
                              onClick={handleIdentify}
                              className="w-full py-4 rounded-xl bg-gray-900 text-white font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition-all active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-gray-200"
                            >
                              <Search size={18} />
                              Identify Tumor Type
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-center">
                          <p className="text-xs font-semibold text-gray-400 italic">No secondary identification required for normal scans.</p>
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="result-card"
                      initial={{ opacity: 0, y: 30, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="mt-8 relative"
                    >
                      <div className="absolute -top-3 left-6 px-3 py-1 bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest rounded shadow-lg z-10">
                        Verified Pathology
                      </div>
                      <div className="p-8 rounded-2xl bg-white border-2 border-blue-100 shadow-xl shadow-blue-50">
                        <div className="flex items-center justify-between mb-4">
                          <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                            <Activity size={24} />
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Confidence Score</p>
                            <p className="text-xl font-black text-blue-600">{Math.round(pathologyResult.confidence * 100)}%</p>
                          </div>
                        </div>
                        <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Identified Type</h4>
                        <p className="text-3xl font-black text-blue-900 tracking-tight">{pathologyResult.prediction.toUpperCase()}</p>
                        
                        <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Analysis Engine: MNET-V2</span>
                          <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 uppercase">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                            Validated
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
            </div>
          </div>
        </div>
          
          {/* Report Summary */}
          <div className="p-8 bg-gray-50 border-t border-gray-100">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
              <FileText size={16} /> Clinical Observations
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
              The automated analysis provided here is for preliminary review and should be corroborated with a 
              professional radiological consultation. Physical symptoms and clinical history have not been factored 
              into this specific AI assessment. {isPositive ? "Immediate follow-up with a neuro-specialist is recommended for further diagnostic validation." : "Maintain routine monitoring as per standard neurological screening protocols."}
            </p>
          </div>
        </div>

        <div className="mt-8 text-center text-[10px] text-gray-400 font-medium uppercase tracking-widest">
          Medical Institution | Radiology Department | {new Date().toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};

export default Results;
