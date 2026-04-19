import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import InputForm from './pages/InputForm';
import Analysis from './pages/Analysis';
import Results from './pages/Results';
import ImageEnhancement from './pages/ImageEnhancement';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [patientData, setPatientData] = useState(null);
  const [patientImages, setPatientImages] = useState([]);
  const [prefilledImages, setPrefilledImages] = useState([]);

  const handleUseEnhancedImage = (image) => {
    setPrefilledImages([image]);
    setCurrentPage('form');
  };

  const handleStartAnalysis = (data, images) => {
    setPatientData(data);
    setPatientImages(images);
    setCurrentPage('analysis');
  };

  const handleAnalysisComplete = () => {
    setCurrentPage('results');
  };

  const handleReset = () => {
    setCurrentPage('home');
    setPatientData(null);
    setPatientImages([]);
    setPrefilledImages([]);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar 
        onNavigateHome={handleReset} 
        onNavigateEnhancement={() => setCurrentPage('enhancement')}
        onNavigateForm={() => setCurrentPage('form')}
      />
      
      <main className="flex-1 relative">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <Home onStart={() => setCurrentPage('form')} />
            </motion.div>
          )}

          {currentPage === 'form' && (
            <motion.div
              key="form"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <InputForm onAnalyze={handleStartAnalysis} initialImages={prefilledImages} />
            </motion.div>
          )}

          {currentPage === 'analysis' && (
            <motion.div
              key="analysis"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <Analysis 
                patientImages={patientImages}
                onComplete={handleAnalysisComplete} 
                onResult={(res) => setPatientData(prev => ({ ...prev, ...res }))}
              />
            </motion.div>
          )}

          {currentPage === 'enhancement' && (
            <motion.div
              key="enhancement"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <ImageEnhancement 
                onUseImage={handleUseEnhancedImage}
                onBack={() => setCurrentPage('home')}
              />
            </motion.div>
          )}

          {currentPage === 'results' && (
            <motion.div
              key="results"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <Results 
                patientData={patientData} 
                patientImages={patientImages}
                onReset={handleReset} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-8 px-6 text-center text-slate-400 text-xs font-bold uppercase tracking-widest border-t border-slate-100 bg-white">
        &copy; {new Date().getFullYear()} NeuroGuard AI &middot; Advanced Brain Imaging Solutions &middot; College Project Demo
      </footer>
    </div>
  );
};

export default App;
