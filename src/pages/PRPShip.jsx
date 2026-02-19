import React, { useEffect, useState } from 'react';
import { Ship, Lock, CheckCircle2, Package, ArrowLeft, Trophy, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PRPShip = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState({
        isLocked: true,
        linksOk: false,
        qaOk: false
    });

    useEffect(() => {
        const checkStatus = () => {
            // Check QA
            const savedQA = localStorage.getItem('prp_test_checklist');
            let qaOk = false;
            if (savedQA) {
                const tests = JSON.parse(savedQA);
                qaOk = Object.values(tests).every(Boolean) && Object.keys(tests).length === 10;
            }

            // Check Links
            const savedSubmission = localStorage.getItem('prp_final_submission');
            let linksOk = false;
            if (savedSubmission) {
                const links = JSON.parse(savedSubmission);
                const isUrlValid = (url) => {
                    try { new URL(url); return true; } catch (_) { return false; }
                };
                linksOk = isUrlValid(links.lovable) && isUrlValid(links.github) && isUrlValid(links.deployed);
            }

            setStatus({
                isLocked: !(qaOk && linksOk),
                linksOk,
                qaOk
            });
        };

        checkStatus();
        window.addEventListener('storage', checkStatus);
        return () => window.removeEventListener('storage', checkStatus);
    }, []);

    if (status.isLocked) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-in zoom-in-95 duration-500">
                <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center text-red-500 shadow-xl shadow-red-100/50">
                    <Lock size={48} />
                </div>
                <div className="text-center space-y-4">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Shipping Locked</h1>
                    <div className="space-y-2">
                        <p className={`text-sm font-bold flex items-center justify-center gap-2 ${status.qaOk ? 'text-green-500' : 'text-gray-400'}`}>
                            {status.qaOk ? <CheckCircle2 size={14} /> : <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />} 10/10 QA Checklist Passed
                        </p>
                        <p className={`text-sm font-bold flex items-center justify-center gap-2 ${status.linksOk ? 'text-green-500' : 'text-gray-400'}`}>
                            {status.linksOk ? <CheckCircle2 size={14} /> : <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />} 3 Submission Links Provided
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button onClick={() => navigate('/prp/07-test')} className="px-6 py-3 bg-white border border-gray-100 rounded-xl font-bold text-sm">QA Prep</button>
                    <button onClick={() => navigate('/prp/proof')} className="px-6 py-3 bg-gray-900 text-white rounded-xl font-bold text-sm">Proof Prep</button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-12 animate-in slide-in-from-bottom-10 duration-700 pb-20">
            <div className="bg-primary rounded-[48px] p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/30">
                <div className="absolute top-8 right-10">
                    <span className="px-4 py-2 bg-green-500 text-white rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-lg flex items-center gap-2 scale-110">
                        <ShieldCheck size={14} /> Shipped
                    </span>
                </div>

                <div className="relative z-10 flex flex-col items-center space-y-6">
                    <div className="w-24 h-24 bg-white rounded-[32px] flex items-center justify-center text-primary shadow-2xl rotate-12">
                        <Package size={54} strokeWidth={1.5} />
                    </div>
                    <div className="space-y-8">
                        <h1 className="text-5xl font-black tracking-tighter italic">Platform Shipped!</h1>
                        <div className="p-10 bg-white/10 rounded-[32px] border border-white/10 backdrop-blur-sm max-w-lg mx-auto">
                            <p className="text-indigo-50 font-black text-xl leading-relaxed italic">
                                "You built a real product. Not a tutorial. Not a clone. A structured tool that solves a real problem.<br /><br />
                                This is your proof of work."
                            </p>
                        </div>
                    </div>

                    <div className="pt-8 flex gap-4">
                        <div className="px-6 py-4 bg-white/10 rounded-2xl flex items-center gap-4">
                            <CheckCircle2 size={24} className="text-green-300" />
                            <div className="text-left">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Status</p>
                                <p className="text-sm font-bold">Verified Ready</p>
                            </div>
                        </div>
                        <div className="px-6 py-4 bg-white/10 rounded-2xl flex items-center gap-4">
                            <Trophy size={24} className="text-amber-300" />
                            <div className="text-left">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Quality</p>
                                <p className="text-sm font-bold">10/10 Score</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-10 bg-white rounded-[40px] border border-gray-100 shadow-sm border-b-4 border-b-green-500">
                    <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-3 italic">
                        <CheckCircle2 size={24} className="text-green-500" /> Final QA Passed
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 font-medium">
                        All heuristics, validations, and persistence mechanisms have been verified across the 10-point checklist.
                    </p>
                    <ul className="space-y-3">
                        {['Input Validation Correct', 'Skill Matrix Balanced', 'History Logic Hardened', 'UI Responsive & Premium'].map(item => (
                            <li key={item} className="flex items-center gap-3 text-xs font-bold text-gray-400">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="p-10 bg-slate-900 rounded-[40px] border border-slate-800 text-white flex flex-col justify-between group">
                    <div>
                        <h3 className="text-xl font-black text-white mb-4 flex items-center gap-3 italic">
                            <Ship size={24} className="text-primary" /> Delivery Payload
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed font-medium">
                            Ready to finalize the project build and deliver the production-ready source code.
                        </p>
                    </div>
                    <button className="w-full mt-8 py-4 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl shadow-primary/20">
                        Finalize Project Delivery
                    </button>
                </div>
            </div>

            <p className="text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] pt-8 animate-pulse">
                Project Protocol Completed — Ready for Handover
            </p>
        </div>
    );
};

export default PRPShip;
