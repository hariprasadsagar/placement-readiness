import React, { useState, useEffect } from 'react';
import { CheckCircle2, Link2, Github, Globe, Copy, Check, ShieldCheck, ListTodo } from 'lucide-react';

const PRPProof = () => {
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deployed: ''
    });
    const [copied, setCopied] = useState(false);
    const [steps, setSteps] = useState([
        { id: 1, name: "Foundation & Routing", completed: true },
        { id: 2, name: "Landing Page UI", completed: true },
        { id: 3, name: "Dashboard & Skill Analytics", completed: true },
        { id: 4, name: "Practice Hub Implementation", completed: true },
        { id: 5, name: "AI Analysis Engine", completed: true },
        { id: 6, name: "Interactive Results UI", completed: true },
        { id: 7, name: "Hardened Data Persistence", completed: true },
        { id: 8, name: "Build Verification (QA)", completed: false }
    ]);

    useEffect(() => {
        const saved = localStorage.getItem('prp_final_submission');
        if (saved) {
            setLinks(JSON.parse(saved));
        }

        // Check QA completion from localStorage
        const qaSaved = localStorage.getItem('prp_test_checklist');
        if (qaSaved) {
            const qaTests = JSON.parse(qaSaved);
            const allPassed = Object.values(qaTests).every(Boolean) && Object.keys(qaTests).length === 10;
            setSteps(prev => prev.map(s => s.id === 8 ? { ...s, completed: allPassed } : s));
        }
    }, []);

    const handleLinkChange = (key, value) => {
        const updated = { ...links, [key]: value };
        setLinks(updated);
        localStorage.setItem('prp_final_submission', JSON.stringify(updated));
    };

    const isUrlValid = (url) => {
        try {
            const parsed = new URL(url);
            return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch (_) {
            return false;
        }
    };

    const canSubmit = steps.every(s => s.completed) &&
        isUrlValid(links.lovable) &&
        isUrlValid(links.github) &&
        isUrlValid(links.deployed);

    const handleCopy = () => {
        const text = `
------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
        navigator.clipboard.writeText(text.trim());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700 pb-20">
            <div>
                <h1 className="text-4xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                    <ShieldCheck size={40} className="text-primary" /> Build Proof & Submission
                </h1>
                <p className="text-gray-500 font-medium">Verify completion and provide project artifacts to unlock ship status.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Step Completion */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-gray-400">
                        <ListTodo size={18} /> Step Completion Overview
                    </div>
                    <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
                        <div className="divide-y divide-gray-50">
                            {steps.map(step => (
                                <div key={step.id} className="p-6 flex items-center justify-between group hover:bg-slate-50 transition-all">
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs font-black text-gray-300 w-4">0{step.id}</span>
                                        <h4 className={`font-bold transition-colors ${step.completed ? 'text-gray-900' : 'text-gray-400'}`}>{step.name}</h4>
                                    </div>
                                    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${step.completed ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                                        }`}>
                                        {step.completed ? (
                                            <><CheckCircle2 size={12} /> Completed</>
                                        ) : (
                                            <><ShieldCheck size={12} className="animate-pulse" /> Pending QA</>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Final Artifacts */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-gray-400">
                        <Link2 size={18} /> Artifact Inputs
                    </div>
                    <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase text-gray-400 flex items-center gap-2">
                                    <Globe size={14} /> Lovable Project Link
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://lovable.dev/projects/..."
                                    className={`w-full h-12 px-4 rounded-xl border focus:outline-none transition-all font-medium ${links.lovable && !isUrlValid(links.lovable) ? 'border-red-200 bg-red-50/30' : 'border-gray-100 bg-slate-50/50 focus:ring-2 focus:ring-primary/20'
                                        }`}
                                    value={links.lovable}
                                    onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase text-gray-400 flex items-center gap-2">
                                    <Github size={14} /> GitHub Repository Link
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://github.com/..."
                                    className={`w-full h-12 px-4 rounded-xl border focus:outline-none transition-all font-medium ${links.github && !isUrlValid(links.github) ? 'border-red-200 bg-red-50/30' : 'border-gray-100 bg-slate-50/50 focus:ring-2 focus:ring-primary/20'
                                        }`}
                                    value={links.github}
                                    onChange={(e) => handleLinkChange('github', e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase text-gray-400 flex items-center gap-2">
                                    <CheckCircle2 size={14} /> Deployed URL
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://your-app.com"
                                    className={`w-full h-12 px-4 rounded-xl border focus:outline-none transition-all font-medium ${links.deployed && !isUrlValid(links.deployed) ? 'border-red-200 bg-red-50/30' : 'border-gray-100 bg-slate-50/50 focus:ring-2 focus:ring-primary/20'
                                        }`}
                                    value={links.deployed}
                                    onChange={(e) => handleLinkChange('deployed', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-50 flex flex-col gap-4">
                            <button
                                onClick={handleCopy}
                                disabled={!canSubmit}
                                className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${canSubmit
                                        ? 'bg-primary text-white shadow-xl shadow-primary/20 hover:scale-[1.02]'
                                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    }`}
                            >
                                {copied ? <Check size={18} /> : <Copy size={18} />}
                                {copied ? 'Submission Copied!' : 'Copy Final Submission'}
                            </button>
                            {!canSubmit && (
                                <p className="text-[10px] text-center font-bold text-amber-500 uppercase tracking-tighter">
                                    Complete all steps and provide valid URLs to unlock
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PRPProof;
