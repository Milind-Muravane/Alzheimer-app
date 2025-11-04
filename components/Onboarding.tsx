import React, { useState } from 'react';
import { PlayerProfile } from '../types';
import { generatePlayerId } from '../utils/gameUtils';
import { UserCheck, Info, HeartPulse, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: PlayerProfile) => void;
}

const TOTAL_STEPS = 4;

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<PlayerProfile>({
    playerId: generatePlayerId(),
    age: '',
    gender: '',
    education: '',
    dementiaHistory: '',
    neurologicalDisorder: '',
  });
  const [consent, setConsent] = useState(false);

  const handleNext = () => setStep(s => Math.min(s + 1, TOTAL_STEPS));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile(p => ({ ...p, [name]: name === 'age' ? (value === '' ? '' : parseInt(value, 10)) : value }));
  };
  
  const handleRadioChange = (name: keyof PlayerProfile, value: string) => {
    setProfile(p => ({ ...p, [name]: value }));
  };


  const isStepValid = () => {
    switch (step) {
      case 1: return consent;
      case 2: return profile.age !== '' && Number(profile.age) > 0 && profile.gender !== '' && profile.education !== '';
      case 3: return profile.dementiaHistory !== '' && profile.neurologicalDisorder !== '';
      case 4: return profile.playerId.trim() !== '';
      default: return false;
    }
  };

  const handleSubmit = () => {
    if (isStepValid()) {
      // Ensure age is a number before completing
      onComplete({ ...profile, age: Number(profile.age) });
    }
  };
  
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <ShieldCheck className="mx-auto h-16 w-16 text-indigo-500" />
            <h2 className="text-2xl font-bold mt-4">Consent & Information</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              This app is for research and early screening only, not a medical diagnosis. 
              By continuing, you agree to participate and allow anonymous data collection.
            </p>
            <div className="mt-6 flex justify-center space-x-4">
              <button onClick={() => setConsent(true)} className={`px-6 py-2 rounded-lg font-semibold ${consent ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>
                ✅ Yes, I agree
              </button>
            </div>
          </div>
        );
      case 2:
        return (
          <div>
            <Info className="mx-auto h-16 w-16 text-indigo-500" />
            <h2 className="text-2xl font-bold text-center mt-4">About You</h2>
            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Age</label>
                <input type="number" name="age" id="age" value={profile.age} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
              </div>
              <div>
                <label htmlFor="gender" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Gender (Optional)</label>
                <select name="gender" id="gender" value={profile.gender} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                  <option value="" disabled>Select...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
              <div>
                <label htmlFor="education" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Education Level</label>
                 <select name="education" id="education" value={profile.education} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                  <option value="" disabled>Select...</option>
                  <option value="Less than high school">Less than high school</option>
                  <option value="Graduate">Graduate</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div>
            <HeartPulse className="mx-auto h-16 w-16 text-indigo-500" />
            <h2 className="text-2xl font-bold text-center mt-4">Health Background (Optional)</h2>
            <div className="mt-6 space-y-6">
              <div>
                 <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Do you have a family history of dementia/Alzheimer’s?</p>
                 <div className="mt-2 flex space-x-4">
                    {['Yes', 'No', 'Not Sure'].map(option => (
                        <button key={option} onClick={() => handleRadioChange('dementiaHistory', option)} className={`px-4 py-2 text-sm rounded-lg font-semibold ${profile.dementiaHistory === option ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>
                            {option}
                        </button>
                    ))}
                 </div>
              </div>
              <div>
                 <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Have you been diagnosed with any neurological disorder?</p>
                  <div className="mt-2 flex space-x-4">
                    {['Yes', 'No'].map(option => (
                        <button key={option} onClick={() => handleRadioChange('neurologicalDisorder', option)} className={`px-4 py-2 text-sm rounded-lg font-semibold ${profile.neurologicalDisorder === option ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>
                            {option}
                        </button>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div>
            <UserCheck className="mx-auto h-16 w-16 text-indigo-500" />
            <h2 className="text-2xl font-bold text-center mt-4">Player Profile</h2>
             <div className="mt-6">
                <label htmlFor="playerId" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nickname / Player ID</label>
                <input type="text" name="playerId" id="playerId" value={profile.playerId} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">This ID is auto-generated for anonymity. You can change it if you like.</p>
              </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-slate-900 dark:text-white">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="relative pt-1">
          <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-200">
            <div style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500 transition-all duration-500"></div>
          </div>
          <p className="text-sm text-center font-semibold text-indigo-600 dark:text-indigo-400">Step {step} of {TOTAL_STEPS}</p>
        </div>
      </div>

      <div className="min-h-[300px]">
         {renderStepContent()}
      </div>

      {/* Navigation */}
      <div className="mt-8 flex justify-between items-center">
        <button
          onClick={handleBack}
          disabled={step === 1}
          className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center space-x-2"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </button>

        {step < TOTAL_STEPS ? (
          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center space-x-2"
          >
            <span>Next</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!isStepValid()}
            className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Start Game
          </button>
        )}
      </div>
    </div>
  );
};
