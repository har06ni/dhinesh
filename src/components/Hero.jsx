import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative overflow-hidden pt-16 pb-12 sm:pt-20 sm:pb-16">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-medical-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-medical-300/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-medical-100 text-medical-700 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Clinical Sleep Assessment Tool</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Pittsburgh Sleep <br />
            <span className="text-medical-600 bg-clip-text">Quality Index (PSQI)</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10">
            The PSQI is a self-report questionnaire that assesses sleep quality over a 1-month time interval. 
            Calculate your clinical sleep score to gain insights into your sleep health.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="flex items-center space-x-2 text-slate-500">
              <Moon className="w-5 h-5 text-medical-500" />
              <span>Diagnostic Accuracy</span>
            </div>
            <div className="w-1 h-1 bg-slate-300 rounded-full hidden sm:block"></div>
            <div className="text-slate-500">10 Comprehensive Sections</div>
            <div className="w-1 h-1 bg-slate-300 rounded-full hidden sm:block"></div>
            <div className="text-slate-500">Validated Results</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
