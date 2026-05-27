import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Moon, Bed, AlertCircle, Calendar, Pill, Coffee, Activity, Users } from 'lucide-react';

const frequencyOptions = [
  { label: 'Not during the past month', value: '0' },
  { label: 'Less than once a week', value: '1' },
  { label: 'Once or twice a week', value: '2' },
  { label: 'Three or more times a week', value: '3' },
];

const Questionnaire = ({ formData, handleInputChange, handleSubmit, handleReset }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const RadioGroup = ({ name, options, value, label, helper }) => (
    <div className="space-y-4">
      <div>
        <label className="block text-lg font-semibold text-slate-800 mb-1">{label}</label>
        {helper && <p className="text-sm text-slate-500 mb-4">{helper}</p>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={`
              relative flex items-center p-4 cursor-pointer rounded-xl border-2 transition-all duration-200
              ${value === opt.value 
                ? 'border-medical-500 bg-medical-50 ring-2 ring-medical-200 ring-opacity-50' 
                : 'border-slate-100 hover:border-medical-200 hover:bg-slate-50'}
            `}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={handleInputChange}
              className="sr-only"
              required
            />
            <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${value === opt.value ? 'border-medical-500' : 'border-slate-300'}`}>
              {value === opt.value && <div className="w-2 h-2 rounded-full bg-medical-500" />}
            </div>
            <span className={`font-medium ${value === opt.value ? 'text-medical-900' : 'text-slate-700'}`}>
              {opt.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto px-4 pb-24">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        {/* Section 1: Basic Sleep Data */}
        <motion.div variants={item} className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/60 border border-slate-100">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-medical-100 text-medical-600 rounded-2xl">
              <Clock className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Sleep Schedule</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">1. When have you usually gone to bed?</label>
              <input
                type="time"
                name="q1"
                value={formData.q1}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-4 focus:ring-medical-500/10 outline-none transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">2. How long has it usually taken you to fall asleep each night? (minutes)</label>
              <input
                type="number"
                name="q2"
                min="0"
                placeholder="e.g. 20"
                value={formData.q2}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-4 focus:ring-medical-500/10 outline-none transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">3. When have you usually gotten up in the morning?</label>
              <input
                type="time"
                name="q3"
                value={formData.q3}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-4 focus:ring-medical-500/10 outline-none transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">4. How many hours of actual sleep did you get at night?</label>
              <input
                type="number"
                step="0.5"
                name="q4"
                min="0"
                max="24"
                placeholder="e.g. 7.5"
                value={formData.q4}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-4 focus:ring-medical-500/10 outline-none transition-all"
                required
              />
            </div>
          </div>
        </motion.div>

        {/* Section 2: Sleep Disturbances */}
        <motion.div variants={item} className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/60 border border-slate-100">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
              <Activity className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Sleep Disturbances</h2>
          </div>
          
          <p className="text-slate-600 mb-8 font-medium italic">How often have you had trouble sleeping because you...</p>
          
          <div className="space-y-12">
            <RadioGroup 
              name="q5a" 
              label="a. Cannot get to sleep within 30 minutes" 
              options={frequencyOptions} 
              value={formData.q5a} 
            />
            <RadioGroup 
              name="q5b" 
              label="b. Wake up in the middle of the night or early morning" 
              options={frequencyOptions} 
              value={formData.q5b} 
            />
            <RadioGroup 
              name="q5c" 
              label="c. Have to get up to use the bathroom" 
              options={frequencyOptions} 
              value={formData.q5c} 
            />
            <RadioGroup 
              name="q5d" 
              label="d. Cannot breathe comfortably" 
              options={frequencyOptions} 
              value={formData.q5d} 
            />
            <RadioGroup 
              name="q5e" 
              label="e. Cough or snore loudly" 
              options={frequencyOptions} 
              value={formData.q5e} 
            />
            <RadioGroup 
              name="q5f" 
              label="f. Feel too cold" 
              options={frequencyOptions} 
              value={formData.q5f} 
            />
            <RadioGroup 
              name="q5g" 
              label="g. Feel too hot" 
              options={frequencyOptions} 
              value={formData.q5g} 
            />
            <RadioGroup 
              name="q5h" 
              label="h. Have bad dreams" 
              options={frequencyOptions} 
              value={formData.q5h} 
            />
            <RadioGroup 
              name="q5i" 
              label="i. Have pain" 
              options={frequencyOptions} 
              value={formData.q5i} 
            />
            <RadioGroup 
              name="q5j" 
              label="j. Other reason(s), please describe" 
              helper="Think about any other reasons you may have had trouble sleeping."
              options={frequencyOptions} 
              value={formData.q5j} 
            />
          </div>
        </motion.div>

        {/* Section 3: Subjective & Medication */}
        <motion.div variants={item} className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/60 border border-slate-100">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl">
              <Pill className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Overall Quality & Medication</h2>
          </div>

          <div className="space-y-12">
            <RadioGroup 
              name="q6" 
              label="6. During the past month, how would you rate your sleep quality overall?" 
              options={[
                { label: 'Very good', value: '0' },
                { label: 'Fairly good', value: '1' },
                { label: 'Fairly bad', value: '2' },
                { label: 'Very bad', value: '3' },
              ]} 
              value={formData.q6} 
            />
            <RadioGroup 
              name="q7" 
              label="7. During the past month, how often have you taken medicine to help you sleep?" 
              helper="(prescribed or 'over the counter')"
              options={frequencyOptions} 
              value={formData.q7} 
            />
          </div>
        </motion.div>

        {/* Section 4: Daytime Dysfunction */}
        <motion.div variants={item} className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/60 border border-slate-100">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
              <Coffee className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Daytime Dysfunction</h2>
          </div>

          <div className="space-y-12">
            <RadioGroup 
              name="q8" 
              label="8. During the past month, how often have you had trouble staying awake while driving, eating meals, or engaging in social activity?" 
              options={frequencyOptions} 
              value={formData.q8} 
            />
            <RadioGroup 
              name="q9" 
              label="9. During the past month, how much of a problem has it been for you to keep up enough enthusiasm to get things done?" 
              options={[
                { label: 'No problem at all', value: '0' },
                { label: 'Only a very slight problem', value: '1' },
                { label: 'Somewhat of a problem', value: '2' },
                { label: 'A very big problem', value: '3' },
              ]} 
              value={formData.q9} 
            />
          </div>
        </motion.div>

        {/* Section 5: Bed Partner / Room Mate */}
        <motion.div variants={item} className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/60 border border-slate-100">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Bed Partner / Room Mate</h2>
              <p className="text-sm text-slate-500 mt-1">Question 10 — Partner-observed sleep behaviors</p>
            </div>
          </div>

          {/* Q10 — Partner status */}
          <div className="mb-10">
            <label className="block text-lg font-semibold text-slate-800 mb-4">10. Do you have a bed partner or room mate?</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: 'No bed partner or room mate', value: 'none' },
                { label: 'Partner/room mate in other room', value: 'other_room' },
                { label: 'Partner in same room, but not same bed', value: 'same_room' },
                { label: 'Partner in same bed', value: 'same_bed' },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`relative flex items-center p-4 cursor-pointer rounded-xl border-2 transition-all duration-200
                    ${formData.q10partner === opt.value
                      ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200 ring-opacity-50'
                      : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}`}
                >
                  <input
                    type="radio"
                    name="q10partner"
                    value={opt.value}
                    checked={formData.q10partner === opt.value}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${formData.q10partner === opt.value ? 'border-indigo-500' : 'border-slate-300'}`}>
                    {formData.q10partner === opt.value && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                  </div>
                  <span className={`font-medium ${formData.q10partner === opt.value ? 'text-indigo-900' : 'text-slate-700'}`}>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Partner-observed sub-questions — shown when partner exists */}
          {formData.q10partner && formData.q10partner !== 'none' && (
            <div className="space-y-10">
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                <p className="text-indigo-800 font-semibold text-sm">
                  If you have a room mate or bed partner, ask him/her how often in the past month you have had...
                </p>
              </div>

              {/* a) Loud snoring */}
              <div className="space-y-4">
                <label className="block text-base font-semibold text-slate-800">a) Loud snoring</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {frequencyOptions.map((opt) => (
                    <label key={opt.value}
                      className={`relative flex items-center p-4 cursor-pointer rounded-xl border-2 transition-all duration-200
                        ${formData.q10a === opt.value ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}`}
                    >
                      <input type="radio" name="q10a" value={opt.value} checked={formData.q10a === opt.value} onChange={handleInputChange} className="sr-only" />
                      <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${formData.q10a === opt.value ? 'border-indigo-500' : 'border-slate-300'}`}>
                        {formData.q10a === opt.value && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                      </div>
                      <span className={`font-medium text-sm ${formData.q10a === opt.value ? 'text-indigo-900' : 'text-slate-700'}`}>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* b) Long pauses between breaths */}
              <div className="space-y-4">
                <label className="block text-base font-semibold text-slate-800">b) Long pauses between breaths while asleep</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {frequencyOptions.map((opt) => (
                    <label key={opt.value}
                      className={`relative flex items-center p-4 cursor-pointer rounded-xl border-2 transition-all duration-200
                        ${formData.q10b === opt.value ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}`}
                    >
                      <input type="radio" name="q10b" value={opt.value} checked={formData.q10b === opt.value} onChange={handleInputChange} className="sr-only" />
                      <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${formData.q10b === opt.value ? 'border-indigo-500' : 'border-slate-300'}`}>
                        {formData.q10b === opt.value && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                      </div>
                      <span className={`font-medium text-sm ${formData.q10b === opt.value ? 'text-indigo-900' : 'text-slate-700'}`}>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* c) Legs twitching or jerking */}
              <div className="space-y-4">
                <label className="block text-base font-semibold text-slate-800">c) Legs twitching or jerking while you sleep</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {frequencyOptions.map((opt) => (
                    <label key={opt.value}
                      className={`relative flex items-center p-4 cursor-pointer rounded-xl border-2 transition-all duration-200
                        ${formData.q10c === opt.value ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}`}
                    >
                      <input type="radio" name="q10c" value={opt.value} checked={formData.q10c === opt.value} onChange={handleInputChange} className="sr-only" />
                      <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${formData.q10c === opt.value ? 'border-indigo-500' : 'border-slate-300'}`}>
                        {formData.q10c === opt.value && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                      </div>
                      <span className={`font-medium text-sm ${formData.q10c === opt.value ? 'text-indigo-900' : 'text-slate-700'}`}>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* d) Episodes of disorientation or confusion */}
              <div className="space-y-4">
                <label className="block text-base font-semibold text-slate-800">d) Episodes of disorientation or confusion during sleep</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {frequencyOptions.map((opt) => (
                    <label key={opt.value}
                      className={`relative flex items-center p-4 cursor-pointer rounded-xl border-2 transition-all duration-200
                        ${formData.q10d === opt.value ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}`}
                    >
                      <input type="radio" name="q10d" value={opt.value} checked={formData.q10d === opt.value} onChange={handleInputChange} className="sr-only" />
                      <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${formData.q10d === opt.value ? 'border-indigo-500' : 'border-slate-300'}`}>
                        {formData.q10d === opt.value && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                      </div>
                      <span className={`font-medium text-sm ${formData.q10d === opt.value ? 'text-indigo-900' : 'text-slate-700'}`}>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* e) Other restlessness */}
              <div className="space-y-4">
                <label className="block text-base font-semibold text-slate-800">e) Other restlessness while you sleep</label>
                <p className="text-sm text-slate-500 -mt-2">Please describe if applicable</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {frequencyOptions.map((opt) => (
                    <label key={opt.value}
                      className={`relative flex items-center p-4 cursor-pointer rounded-xl border-2 transition-all duration-200
                        ${formData.q10e === opt.value ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}`}
                    >
                      <input type="radio" name="q10e" value={opt.value} checked={formData.q10e === opt.value} onChange={handleInputChange} className="sr-only" />
                      <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${formData.q10e === opt.value ? 'border-indigo-500' : 'border-slate-300'}`}>
                        {formData.q10e === opt.value && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                      </div>
                      <span className={`font-medium text-sm ${formData.q10e === opt.value ? 'text-indigo-900' : 'text-slate-700'}`}>{opt.label}</span>
                    </label>
                  ))}
                </div>
                <textarea
                  name="q10eDesc"
                  value={formData.q10eDesc}
                  onChange={handleInputChange}
                  placeholder="Describe any other restlessness observed..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all resize-none text-sm"
                />
              </div>
            </div>
          )}
        </motion.div>

        {/* Buttons */}
        <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-8">
          <button
            type="submit"
            className="w-full sm:w-auto px-12 py-4 bg-medical-600 text-white font-bold rounded-2xl shadow-lg shadow-medical-200 hover:bg-medical-700 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Calculate PSQI Score
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto px-12 py-4 bg-white text-slate-600 font-bold rounded-2xl border-2 border-slate-100 hover:bg-slate-50 transition-all duration-200"
          >
            Reset Form
          </button>
        </motion.div>
      </motion.div>
    </form>
  );
};

export default Questionnaire;
