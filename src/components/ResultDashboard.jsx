import React from 'react';
import { motion } from 'framer-motion';
import { Download, Printer, Save, RefreshCw, CheckCircle2, AlertTriangle, ArrowLeft } from 'lucide-react';
import ScoreIndicator from './ScoreIndicator';

const ResultDashboard = ({ result, onReset, onSave, onPrint, onExport }) => {
  const componentLabels = {
    sleepQuality: "Subjective Sleep Quality",
    sleepLatency: "Sleep Latency",
    sleepDuration: "Sleep Duration",
    sleepEfficiency: "Habitual Sleep Efficiency",
    sleepDisturbance: "Sleep Disturbances",
    sleepMedication: "Use of Sleep Medication",
    dayDysfunction: "Daytime Dysfunction"
  };

  const getScoreColor = (score) => {
    if (score === 0) return 'bg-emerald-500';
    if (score === 1) return 'bg-emerald-400';
    if (score === 2) return 'bg-amber-400';
    return 'bg-red-500';
  };

  const isGoodSleep = result.totalScore < 5;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-5xl mx-auto px-4 pb-24"
    >
      <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        {/* Header with status */}
        <div className={`p-8 sm:p-12 text-white ${isGoodSleep ? 'bg-gradient-to-br from-emerald-500 to-teal-600' : 'bg-gradient-to-br from-red-500 to-orange-600'}`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
                {isGoodSleep ? <CheckCircle2 className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                <span className="font-semibold tracking-wider uppercase text-sm opacity-90">Assessment Result</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black mb-4 leading-tight">{result.status}</h2>
              <p className="text-lg opacity-90 max-w-md">{result.interpretation}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30">
              <ScoreIndicator score={result.totalScore} />
            </div>
          </div>
        </div>

        {/* Breakdown Section */}
        <div className="p-8 sm:p-12">
          <h3 className="text-2xl font-bold text-slate-800 mb-8 border-b border-slate-100 pb-4">Component Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {Object.entries(result.components).map(([key, score]) => (
              <div key={key} className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-slate-600 uppercase tracking-wide">{componentLabels[key]}</span>
                  <span className={`text-xs font-bold px-2 py-1 rounded-md text-white ${getScoreColor(score)}`}>
                    Score: {score}
                  </span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(score / 3) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full ${getScoreColor(score)} rounded-full shadow-lg shadow-current/20`}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-bold text-slate-400">
                  <span>GOOD (0)</span>
                  <span>POOR (3)</span>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-4 no-print">
            <button
              onClick={onSave}
              className="px-6 py-3 bg-medical-600 text-white font-bold rounded-xl flex items-center space-x-2 hover:bg-medical-700 transition-all hover:scale-105 active:scale-95"
            >
              <Save className="w-5 h-5" />
              <span>Save Result</span>
            </button>
            <button
              onClick={onExport}
              className="px-6 py-3 bg-slate-800 text-white font-bold rounded-xl flex items-center space-x-2 hover:bg-slate-900 transition-all hover:scale-105 active:scale-95"
            >
              <Download className="w-5 h-5" />
              <span>Export PDF</span>
            </button>
            <button
              onClick={onPrint}
              className="px-6 py-3 bg-white text-slate-700 border-2 border-slate-200 font-bold rounded-xl flex items-center space-x-2 hover:bg-slate-50 transition-all hover:scale-105 active:scale-95"
            >
              <Printer className="w-5 h-5" />
              <span>Print</span>
            </button>
            <button
              onClick={onReset}
              className="px-6 py-3 bg-white text-medical-600 border-2 border-medical-100 font-bold rounded-xl flex items-center space-x-2 hover:bg-medical-50 transition-all hover:scale-105 active:scale-95"
            >
              <RefreshCw className="w-5 h-5" />
              <span>New Assessment</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultDashboard;
