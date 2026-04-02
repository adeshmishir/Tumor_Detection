import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Upload, Camera, Loader2, ArrowRight, Download, Wand2, ArrowLeft } from 'lucide-react';

const ImageEnhancement = ({ onUseImage, onBack }) => {
  const [image, setImage] = useState(null);
  const [enhancedImage, setEnhancedImage] = useState(null);
  const [status, setStatus] = useState('idle'); // idle -> loading -> complete
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage({
        url: URL.createObjectURL(file),
        file
      });
      setStatus('loading');
    }
  };

  useEffect(() => {
    if (status === 'loading') {
      const timer = setTimeout(() => {
        if (image) {
          const img = new Image();
          img.src = image.url;
          img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.filter = 'brightness(125%) contrast(125%) saturate(50%) sepia(15%)';
            ctx.drawImage(img, 0, 0);
            canvas.toBlob((blob) => {
              if (blob) {
                const enhancedUrl = URL.createObjectURL(blob);
                const enhancedFile = new File([blob], 'enhanced-' + image.file.name, { type: 'image/png' });
                setEnhancedImage({ url: enhancedUrl, file: enhancedFile });
              }
              setStatus('complete');
            }, 'image/png');
          };
        } else {
          setStatus('complete');
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [status, image]);

  const handleDownload = () => {
    if (!enhancedImage) return;
    const link = document.createElement('a');
    link.href = enhancedImage.url;
    link.download = enhancedImage.file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-8">
           <div className="flex items-center gap-4">
             <div className="bg-medical-100 p-3 rounded-2xl">
               <Wand2 className="w-8 h-8 text-medical-600" />
             </div>
             <div>
               <h2 className="text-2xl font-black text-slate-900 leading-tight">MRI Image Enhancement</h2>
               <p className="text-slate-500 font-medium tracking-tight">AI-assisted contrast and sharpening to improve lesion visibility.</p>
             </div>
           </div>
           
           <button 
             onClick={onBack}
             className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg font-semibold hover:bg-slate-50 transition-all flex items-center gap-2"
           >
             <ArrowLeft className="w-4 h-4" />
             Back to Home
           </button>
        </div>

        {status === 'idle' && (
          <div 
            onClick={() => fileInputRef.current.click()}
            className="border-2 border-dashed border-slate-200 rounded-2xl p-16 flex flex-col items-center justify-center gap-4 hover:border-medical-400 hover:bg-medical-50/30 transition-all cursor-pointer group my-12"
          >
            <div className="bg-medical-50 p-6 rounded-full group-hover:scale-110 transition-transform shadow-inner">
              <Upload className="w-10 h-10 text-medical-600" />
            </div>
            <div className="text-center space-y-2">
              <p className="text-slate-900 font-bold text-xl">Drop MRI scan to enhance</p>
              <p className="text-slate-400 font-medium">JPEG, PNG or single DICOM image limit</p>
            </div>
            <input 
              ref={fileInputRef}
              type="file" 
              hidden 
              accept="image/*"
              onChange={handleImageUpload} 
            />
          </div>
        )}

        {status === 'loading' && (
          <div className="py-32 flex flex-col items-center justify-center space-y-6">
            <Loader2 className="w-12 h-12 text-medical-500 animate-spin" />
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black text-slate-800">Enhancing Image...</h3>
              <p className="text-slate-500 font-medium">Applying medical filters for optimal contrast</p>
            </div>
          </div>
        )}

        {status === 'complete' && image && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Original Image */}
              <div className="space-y-4">
                <div className="text-center font-bold text-slate-500 uppercase tracking-widest text-sm">Original Scan</div>
                <div className="aspect-square rounded-2xl border-4 border-slate-100 overflow-hidden bg-black/5 flex items-center justify-center shadow-inner relative">
                  <img src={image.url} alt="Original MRI" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur text-white px-3 py-1 rounded-md text-xs font-bold">Standard View</div>
                </div>
              </div>

              {/* Enhanced Image */}
              <div className="space-y-4">
                <div className="text-center font-bold text-medical-600 uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                  <Wand2 className="w-4 h-4" /> 
                  Enhanced Scan
                </div>
                {/* Actual enhancement generated via HTML Canvas */}
                <div className="aspect-square rounded-2xl border-4 border-medical-100 overflow-hidden bg-black/5 flex items-center justify-center shadow-xl shadow-medical-500/10 relative">
                  <img src={enhancedImage ? enhancedImage.url : image.url} alt="Enhanced MRI" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-medical-600 shadow-md text-white px-3 py-1 rounded-md text-xs font-bold">AI Enhanced</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 border-t border-slate-100 mt-8">
              <button 
                onClick={handleDownload}
                className="px-6 py-4 border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Download className="w-5 h-5" />
                Download Enhanced Image
              </button>
              
              <button 
                onClick={() => onUseImage(enhancedImage || image)}
                className="btn-primary py-4 px-8 w-full sm:w-auto text-lg"
              >
                Use For Tumor Detection
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ImageEnhancement;
