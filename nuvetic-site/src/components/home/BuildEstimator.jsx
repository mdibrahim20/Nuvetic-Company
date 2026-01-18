 {/* BUILD ESTIMATOR (keep) */}
import { useState } from 'react';
import { Check, ChevronRight, Zap } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';

const BuildEstimator = () => {
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({ type: null, scale: null, urgency: null });
  const [estimate, setEstimate] = useState(null);

  const calculateEstimate = () => {
    let base = 0;
    if (selection.type === 'Web App') base = 25000;
    if (selection.type === 'Mobile App') base = 35000;
    if (selection.type === 'AI Solution') base = 45000;
    if (selection.type === 'SaaS Platform') base = 40000;

    let multiplier = 1;
    if (selection.scale === 'Growth') multiplier = 1.5;
    if (selection.scale === 'Enterprise') multiplier = 2.5;

    let timeMult = 1;
    if (selection.urgency === 'Fast') timeMult = 1.2;

    const total = base * multiplier * timeMult;
    setEstimate({ min: total, max: total * 1.4 });
    setStep(4);
  };

  const Option = ({ label, selected, onClick }) => (
    <button onClick={onClick} className={`w-full p-4 rounded-xl border text-left transition-all ${selected ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-white/10 text-slate-400 hover:bg-slate-800'}`}>
      <div className="flex justify-between items-center">
        <span className="font-medium">{label}</span>
        {selected && <Check size={18} className="text-indigo-400" />}
      </div>
    </button>
  );

  return (
    <section className="py-24 bg-slate-900 border-y border-white/5">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeading align="left" badge="Project Estimator" title="Get a Rough Estimate in Seconds" subtitle="Curious about investment? Use our calculator to get a ballpark figure." />
          <ul className="space-y-4 mt-8">
            {['No email required to view', 'Instant rough calculation', 'Based on 2024 market rates'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-300">
                <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center"><Check size={14} className="text-emerald-400" /></div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-950 border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
            <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${(step / 4) * 100}%` }}></div>
          </div>

          {step === 1 && (
            <div className="animate-fadeIn">
              <h3 className="text-xl font-bold text-white mb-6">What are we building?</h3>
              <div className="space-y-3">
                {['Web App', 'Mobile App', 'AI Solution', 'SaaS Platform'].map(opt => (
                  <Option key={opt} label={opt} selected={selection.type === opt} onClick={() => setSelection({ ...selection, type: opt })} />
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <Button onClick={() => selection.type && setStep(2)} disabled={!selection.type}>
                  Next <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fadeIn">
              <h3 className="text-xl font-bold text-white mb-6">What is the scale?</h3>
              <div className="space-y-3">
                <Option label="MVP (Launch fast)" selected={selection.scale === 'MVP'} onClick={() => setSelection({ ...selection, scale: 'MVP' })} />
                <Option label="Growth (Scalable)" selected={selection.scale === 'Growth'} onClick={() => setSelection({ ...selection, scale: 'Growth' })} />
                <Option label="Enterprise (Security First)" selected={selection.scale === 'Enterprise'} onClick={() => setSelection({ ...selection, scale: 'Enterprise' })} />
              </div>
              <div className="mt-8 flex justify-between">
                <button className="text-slate-400 hover:text-white" onClick={() => setStep(1)}>Back</button>
                <Button onClick={() => selection.scale && setStep(3)} disabled={!selection.scale}>
                  Next <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fadeIn">
              <h3 className="text-xl font-bold text-white mb-6">Timeline urgency?</h3>
              <div className="space-y-3">
                <Option label="Standard (Quality focus)" selected={selection.urgency === 'Standard'} onClick={() => setSelection({ ...selection, urgency: 'Standard' })} />
                <Option label="Fast Track (More resources)" selected={selection.urgency === 'Fast'} onClick={() => setSelection({ ...selection, urgency: 'Fast' })} />
              </div>
              <div className="mt-8 flex justify-between">
                <button className="text-slate-400 hover:text-white" onClick={() => setStep(2)}>Back</button>
                <Button onClick={() => selection.urgency && calculateEstimate()} disabled={!selection.urgency}>
                  Calculate
                </Button>
              </div>
            </div>
          )}

          {step === 4 && estimate && (
            <div className="text-center animate-fadeIn py-8">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6"><Zap size={32} className="text-emerald-400" /></div>
              <p className="text-slate-400 mb-2">Estimated Investment Range</p>
              <div className="text-4xl font-bold text-white mb-6">
                ${(estimate.min / 1000).toFixed(0)}k - ${(estimate.max / 1000).toFixed(0)}k
              </div>
              <Button variant="primary" className="w-full">Book a Call to Refine</Button>
              <button className="mt-4 text-sm text-slate-400 hover:text-white" onClick={() => { setStep(1); setSelection({ type: null, scale: null, urgency: null }); setEstimate(null); }}>
                Start Over
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BuildEstimator;
