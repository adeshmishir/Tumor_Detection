import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, User, Calendar, Users, Camera, Info, AlertCircle, Activity } from 'lucide-react';

const InputForm = ({ onAnalyze, initialImages = [] }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
  });
  const [images, setImages] = useState(initialImages);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (initialImages && initialImages.length > 0) {
      setImages(initialImages);
    }
  }, [initialImages]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => ({
      url: URL.createObjectURL(file),
      file
    }));
    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (images.length === 0) {
      alert("Please upload at least one MRI image.");
      return;
    }
    onAnalyze(formData, images);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-medical-100 p-3 rounded-2xl">
            <Camera className="w-8 h-8 text-medical-600" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 leading-tight">Patient Analysis Intake</h2>
            <p className="text-slate-500 font-medium tracking-tight">Enter patient details and upload high-resolution scans for diagnosis.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <User className="w-4 h-4 text-medical-500" />
                Full Name
              </label>
              <input
                required
                type="text"
                placeholder="e.g. John Doe"
                className="input-field"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-medical-500" />
                Age
              </label>
              <input
                required
                type="number"
                placeholder="Years"
                className="input-field"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Users className="w-4 h-4 text-medical-500" />
                Gender
              </label>
              <select
                className="input-field cursor-pointer"
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Upload className="w-4 h-4 text-medical-500" />
              Upload MRI Scans (DICOM/JPEG/PNG)
            </label>
            
            <div 
              onClick={() => fileInputRef.current.click()}
              className="border-2 border-dashed border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center gap-4 hover:border-medical-400 hover:bg-medical-50/30 transition-all cursor-pointer group"
            >
              <div className="bg-medical-50 p-4 rounded-full group-hover:scale-110 transition-transform shadow-inner">
                <Upload className="w-8 h-8 text-medical-600" />
              </div>
              <div className="text-center">
                <p className="text-slate-900 font-bold">Drop scanned images or click to browse</p>
                <p className="text-slate-400 text-sm font-medium">Support for multiple high-res MRI slices</p>
              </div>
              <input 
                ref={fileInputRef}
                type="file" 
                multiple 
                hidden 
                accept="image/*"
                onChange={handleImageUpload} 
              />
            </div>

            <AnimatePresence>
              {images.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 mt-6"
                >
                  {images.map((img, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="relative aspect-square group"
                    >
                      <img 
                        src={img.url} 
                        alt="MRI Preview" 
                        className="w-full h-full object-cover rounded-xl border border-slate-200 shadow-sm" 
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute -top-2 -right-2 bg-rose-500 text-white p-1 rounded-full shadow-lg hover:bg-rose-600 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex gap-3 text-amber-800 text-sm">
             <AlertCircle className="w-5 h-5 flex-shrink-0" />
             <div className="space-y-1">
               <p className="font-bold">Input MRI data will undergo preprocessing, feature extraction, and classification using trained AI models.</p>
               <p>Ensure images are high-contrast and clear for optimal analytical accuracy. The AI model performs best on axial view scans.</p>
             </div>
          </div>

          <button type="submit" className="btn-primary w-full py-4 text-lg">
            Initiate Diagnostic Inference
            <Activity className="w-5 h-5 ml-2" />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default InputForm;
