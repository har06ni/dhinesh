import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import { Moon, Sun, Github, Share2, Info } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import Hero from './components/Hero';
import Questionnaire from './components/Questionnaire';
import ResultDashboard from './components/ResultDashboard';
import HistoryChart from './components/HistoryChart';
import { calculatePSQI } from './utils/psqiLogic';

const initialFormState = {
  q1: '22:00',
  q2: '',
  q3: '06:00',
  q4: '',
  q5a: '', q5b: '', q5c: '', q5d: '', q5e: '', q5f: '', q5g: '', q5h: '', q5i: '', q5j: '',
  q6: '',
  q7: '',
  q8: '',
  q9: '',
  // Question 10 — Bed Partner/Room Mate
  q10partner: '',
  q10a: '', q10b: '', q10c: '', q10d: '', q10e: '',
  q10eDesc: '',
};

function App() {
  const [formData, setFormData] = useState(initialFormState);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const resultRef = useRef(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem('psqi_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const requiredFields = [
      'q1', 'q2', 'q3', 'q4', 
      'q5a', 'q5b', 'q5c', 'q5d', 'q5e', 'q5f', 'q5g', 'q5h', 'q5i', 'q5j',
      'q6', 'q7', 'q8', 'q9'
    ];
    
    for (const field of requiredFields) {
      if (!formData[field]) {
        toast.error(`Please complete all fields to calculate your score.`);
        return false;
      }
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    // Simulate calculation delay for effect
    setTimeout(() => {
      const calculatedResult = calculatePSQI(formData);
      setResult(calculatedResult);
      setIsLoading(false);
      toast.success('PSQI Score Calculated!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the form?')) {
      setFormData(initialFormState);
      setResult(null);
      toast.success('Form reset successful');
    }
  };

  const saveToHistory = () => {
    const newHistory = [...history, { ...result, timestamp: new Date().toISOString() }];
    setHistory(newHistory);
    localStorage.setItem('psqi_history', JSON.stringify(newHistory));
    toast.success('Result saved to history');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = async () => {
    toast.loading('Preparing PDF...', { id: 'pdf' });
    const element = document.getElementById('result-content');
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('PSQI_Report.pdf');
    toast.success('PDF Exported!', { id: 'pdf' });
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-medical-100 selection:text-medical-900">
      <Toaster position="bottom-right" reverseOrder={false} />
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-200/50 px-4 py-3 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-medical rounded-xl shadow-lg shadow-medical-200">
              <Moon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black text-slate-800 tracking-tight">PSQI<span className="text-medical-600">.bio</span></span>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Github className="w-5 h-5" />
            </button>
            <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
            <div className="hidden sm:flex items-center space-x-1 text-slate-400 text-sm font-medium">
              <Info className="w-4 h-4" />
              <span>Diagnostic Standard</span>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {isLoading && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-sm">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-medical-100 border-t-medical-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="font-bold text-slate-800 text-xl animate-pulse">Analyzing Sleep Data...</p>
            </div>
          </div>
        )}

        {!result ? (
          <>
            <Hero />
            <Questionnaire 
              formData={formData} 
              handleInputChange={handleInputChange} 
              handleSubmit={handleSubmit}
              handleReset={handleReset}
            />
          </>
        ) : (
          <div className="pt-12 sm:pt-20">
            <div id="result-content">
              <ResultDashboard 
                result={result} 
                onReset={() => setResult(null)} 
                onSave={saveToHistory}
                onPrint={handlePrint}
                onExport={handleExportPDF}
              />
              <HistoryChart history={history} />
            </div>
          </div>
        )}
      </main>

      <footer className="py-12 bg-white border-t border-slate-100 no-print">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} PSQI Sleep Score Calculator. Clinical assessment for educational purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
