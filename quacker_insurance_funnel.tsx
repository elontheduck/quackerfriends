import React, { useState, useEffect } from 'react';
import { ShieldAlert, FileCheck2, ArrowRight, Download, RefreshCcw, AlertTriangle, HelpCircle } from 'lucide-react';

// Generates a unique duck SVG based on the provided NFT ID
const GeneratedDuck = ({ duckId }) => {
  // Simple hash function to turn string ID into a reliable number
  const hash = String(duckId).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  // Generate colors based on the hash
  const hue = hash % 360;
  const bodyColor = duckId ? `hsl(${hue}, 80%, 60%)` : '#FFD700'; // Default yellow if no ID
  const beakColor = '#FF8C00';
  
  return (
    <div className="w-32 h-32 mx-auto bg-blue-50 rounded-full flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
      <svg viewBox="0 0 100 100" className="w-24 h-24 drop-shadow-md">
        {/* Duck Body */}
        <path d="M 20 70 Q 20 90 50 90 Q 80 90 80 70 Q 80 50 65 40 Q 50 30 40 40 Q 20 50 20 70 Z" fill={bodyColor} />
        {/* Duck Head */}
        <circle cx="65" cy="35" r="20" fill={bodyColor} />
        {/* Duck Beak */}
        <path d="M 80 30 Q 95 30 95 40 Q 80 40 80 30 Z" fill={beakColor} />
        {/* Duck Eye */}
        <circle cx="70" cy="30" r="3" fill="#000" />
        <circle cx="71" cy="29" r="1" fill="#fff" />
        {/* Wing */}
        <path d="M 30 65 Q 40 55 50 65 Q 45 75 30 65 Z" fill="rgba(0,0,0,0.1)" />
      </svg>
    </div>
  );
};

export default function App() {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    ownerName: '',
    nftId: '',
    catEncounter: 'no', // Updated to cat encounter
    alucardDamage: 'none',
    anxietyLevel: 5
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const submitClaim = (e) => {
    e.preventDefault();
    if (!formData.ownerName) return;
    
    setIsProcessing(true);
    // Simulate API call and "calculating emotional damages"
    setTimeout(() => {
      setIsProcessing(false);
      setStep(2);
    }, 2000);
  };

  const resetForm = () => {
    setStep(1);
    setFormData({ ownerName: '', nftId: '', catEncounter: 'no', alucardDamage: 'none', anxietyLevel: 5 });
  };

  return (
    <div className="min-h-screen bg-amber-50 font-sans text-slate-800 flex items-center justify-center p-4 selection:bg-amber-200">
      
      {/* Main Card Container */}
      <div className="max-w-2xl w-full bg-white rounded-[2rem] shadow-xl border-4 border-amber-200 overflow-hidden relative">
        
        {/* Header Ribbon */}
        <div className="bg-amber-300 p-6 text-center border-b-4 border-amber-400 relative">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
            {/* Cute background pattern */}
            <div className="w-full h-full flex flex-wrap gap-4 justify-around items-center">
              {[...Array(10)].map((_, i) => <ShieldAlert key={i} size={32} />)}
            </div>
          </div>
          <ShieldAlert className="w-12 h-12 mx-auto text-amber-700 mb-2" />
          <h1 className="text-3xl font-black text-amber-900 tracking-tight">Quacker Mutual</h1>
          <p className="text-amber-800 font-medium">Emotional Damage Insurance for Webtoon Characters</p>
        </div>

        <div className="p-8">
          {/* STEP 1: THE CLAIM FORM */}
          {step === 1 && (
            <form onSubmit={submitClaim} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <div className="text-center mb-8">
                <h2 className="text-xl font-bold text-slate-700">File a New Claim</h2>
                <p className="text-slate-500 text-sm mt-1">Is your duck hyperventilating again? We've got you covered.</p>
              </div>

              {/* Owner & NFT ID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Your Name / Alias *</label>
                  <input 
                    required
                    type="text" 
                    name="ownerName"
                    value={formData.ownerName}
                    onChange={handleInputChange}
                    placeholder="e.g. BreadLover99" 
                    className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-amber-400 focus:ring-0 outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-1">
                    Quacker Friend NFT #
                    <span title="Used to generate your custom duck portrait! Leave blank for a default duck."><HelpCircle size={14} className="text-slate-400 cursor-help" /></span>
                  </label>
                  <input 
                    type="number" 
                    name="nftId"
                    value={formData.nftId}
                    onChange={handleInputChange}
                    placeholder="e.g. 402" 
                    className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-amber-400 focus:ring-0 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Silly Questionnaire */}
              <div className="bg-amber-50 p-5 rounded-2xl border-2 border-amber-100 space-y-5">
                <h3 className="font-bold text-amber-900 flex items-center gap-2">
                  <AlertTriangle size={18} /> Incident Report
                </h3>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 block">Has your duck been awkwardly stared down by a cat recently?</label>
                  <select name="catEncounter" value={formData.catEncounter} onChange={handleInputChange} className="w-full p-3 rounded-xl border-2 border-slate-200 bg-white outline-none">
                    <option value="no">No, thank goodness.</option>
                    <option value="yes">Yes. The purring was menacing.</option>
                    <option value="maybe">I'm not sure, but they are hiding under the bed.</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 block">Did Alucard yell about something completely trivial?</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="alucardDamage" value="yes" onChange={handleInputChange} checked={formData.alucardDamage === 'yes'} className="text-amber-500 focus:ring-amber-400 w-4 h-4" />
                      <span className="text-sm">Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="alucardDamage" value="no" onChange={handleInputChange} checked={formData.alucardDamage === 'no'} className="text-amber-500 focus:ring-amber-400 w-4 h-4" />
                      <span className="text-sm">No</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="alucardDamage" value="scared" onChange={handleInputChange} checked={formData.alucardDamage === 'scared'} className="text-amber-500 focus:ring-amber-400 w-4 h-4" />
                      <span className="text-sm">I'm too scared to answer</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex justify-between">
                    <span>Duck Anxiety Level:</span>
                    <span className="text-amber-600 font-bold">{formData.anxietyLevel}/10</span>
                  </label>
                  <input 
                    type="range" 
                    name="anxietyLevel" 
                    min="1" max="10" 
                    value={formData.anxietyLevel} 
                    onChange={handleInputChange}
                    className="w-full accent-amber-500"
                  />
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Chill</span>
                    <span>Total Meltdown</span>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full bg-amber-400 hover:bg-amber-500 text-amber-950 font-bold text-lg py-4 px-6 rounded-xl transition-all transform hover:-translate-y-1 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <span className="animate-pulse">Analyzing Trauma...</span>
                ) : (
                  <>Submit Claim for Evaluation <ArrowRight size={20} /></>
                )}
              </button>
            </form>
          )}

          {/* STEP 2: THE CERTIFICATE */}
          {step === 2 && (
            <div className="animate-in zoom-in-95 duration-500">
              
              {/* Certificate Border */}
              <div className="border-8 border-double border-amber-200 p-6 sm:p-8 rounded-xl bg-white relative text-center shadow-sm">
                
                {/* Official Stamp */}
                <div className="absolute top-4 right-4 text-amber-300 opacity-50 rotate-12">
                  <FileCheck2 size={64} />
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-amber-900 mb-2 uppercase tracking-widest font-serif">Certificate of Protection</h2>
                <div className="w-24 h-1 bg-amber-300 mx-auto mb-6"></div>

                <GeneratedDuck duckId={formData.nftId} />

                <div className="my-6 space-y-4">
                  <p className="text-lg text-slate-600 leading-relaxed font-serif">
                    This official document certifies that the duck belonging to:
                  </p>
                  <p className="text-3xl font-bold text-slate-800 border-b-2 border-dashed border-slate-300 pb-2 inline-block px-8">
                    {formData.ownerName}
                  </p>
                  
                  {formData.nftId && (
                    <p className="text-md text-amber-600 font-bold uppercase tracking-wide">
                      Quacker Friend #{formData.nftId}
                    </p>
                  )}

                  <p className="text-md text-slate-600 leading-relaxed max-w-lg mx-auto font-serif">
                    Is hereby fully insured against unexpected plot twists, menacing feline encounters, and sudden bouts of unexplainable Webtoon anxiety. 
                  </p>
                  
                  <div className="bg-slate-50 p-4 rounded-lg inline-block border border-slate-100 text-sm text-slate-500 italic">
                    Assessed Anxiety Level: {formData.anxietyLevel}/10 <br/>
                    Prescription: Immediate relaxation and comedic relief.
                  </div>
                </div>

                <div className="flex justify-between items-end mt-12 px-4">
                  <div className="text-center relative">
                    {/* The cursive Baka signature */}
                    <div 
                      className="absolute -top-10 w-full text-center text-4xl text-slate-800 -rotate-6 pointer-events-none select-none" 
                      style={{ fontFamily: "'Brush Script MT', 'Lucida Handwriting', 'Caveat', cursive" }}
                    >
                      Baka
                    </div>
                    <div className="w-32 border-b border-slate-800 mb-1"></div>
                    <span className="text-xs text-slate-500 font-serif">Chief Duck Officer</span>
                  </div>
                  <div className="text-center">
                    <div className="w-32 border-b border-slate-800 mb-1 text-slate-800 font-serif font-bold italic text-sm">Valid Forever</div>
                    <span className="text-xs text-slate-500 font-serif">Date Issued</span>
                  </div>
                </div>
              </div>

              {/* FUNNEL CTA SECTION */}
              <div className="mt-8 space-y-4">
                <a 
                  href="https://www.webtoons.com/en/canvas/quacker-friends-its-a-quacking-life/list?title_no=924619" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xl py-5 px-6 rounded-2xl transition-all transform hover:-translate-y-1 hover:shadow-xl text-center group"
                >
                  <span className="block text-sm text-amber-300 font-medium mb-1 uppercase tracking-wider">Step 2: Administer Treatment</span>
                  Read the Webtoon Now 
                  <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
                </a>

                <div className="flex gap-4">
                  <button 
                    onClick={() => window.print()}
                    className="flex-1 bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <Download size={18} /> Save PDF
                  </button>
                  <button 
                    onClick={resetForm}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCcw size={18} /> File Another
                  </button>
                </div>
                <p className="text-center text-xs text-slate-400 mt-4">
                  *This insurance policy is legally binding only within the QuackerFriends.xyz cinematic universe. 
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}