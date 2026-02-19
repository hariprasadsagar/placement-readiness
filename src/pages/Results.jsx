import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Trophy,
    Calendar,
    CheckCircle2,
    HelpCircle,
    ChevronLeft,
    Share2,
    Printer,
    Copy,
    Download,
    Flame,
    Check,
    RotateCcw,
    Building2,
    Clock
} from 'lucide-react';

const Results = () => {
    const navigate = useNavigate();
    const [data, setData] = useState(null);

    useEffect(() => {
        const latest = localStorage.getItem('latest_analysis');
        if (latest) {
            try {
                const parsed = JSON.parse(latest);
                // Schema validation / hardening
                if (!parsed.id || !parsed.extractedSkills) {
                    throw new Error("Invalid format");
                }
                setData(parsed);
            } catch (e) {
                console.error("Corrupted latest entry", e);
                navigate('/assessments');
            }
        } else {
            navigate('/assessments');
        }
    }, [navigate]);

    const updateHistory = (updatedData) => {
        updatedData.updatedAt = new Date().toISOString();
        setData(updatedData);
        localStorage.setItem('latest_analysis', JSON.stringify(updatedData));

        // Update history ledger
        const history = JSON.parse(localStorage.getItem('placement_prep_history') || '[]');
        const updatedHistory = history.map(h => h.id === updatedData.id ? updatedData : h);
        localStorage.setItem('placement_prep_history', JSON.stringify(updatedHistory));
    };

    const toggleConfidence = (skill) => {
        const current = data.skillConfidenceMap[skill] || 'practice';
        const next = current === 'practice' ? 'know' : 'practice';

        const updatedData = {
            ...data,
            skillConfidenceMap: {
                ...data.skillConfidenceMap,
                [skill]: next
            }
        };

        // Stable score calculation: baseScore + (know count * 2) - (practice count * 2)
        const counts = Object.values(updatedData.skillConfidenceMap).reduce((acc, val) => {
            acc[val] = (acc[val] || 0) + 1;
            return acc;
        }, {});

        const skillBonus = ((counts.know || 0) * 2) - ((counts.practice || 0) * 2);
        updatedData.finalScore = Math.max(0, Math.min(100, (data.baseScore || 0) + skillBonus));

        updateHistory(updatedData);
    };

    const handleExportTxt = () => {
        const content = `
PLACEMENT PREPARATION HUB - EXPORT
Company: ${data.company || "General"}
Role: ${data.role || "General"}
Base Score: ${data.baseScore}/100
Final Score: ${data.finalScore}/100

7-DAY SPRINT PLAN:
${(data.plan7Days || []).map(p => `${p.day} [${p.focus}]: ${p.tasks.join(', ')}`).join('\n')}

INTERVIEW QUESTIONS:
${(data.questions || []).map((q, i) => `${i + 1}. ${q}`).join('\n')}
    `;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `prep_${data.id}.txt`;
        a.click();
    };

    if (!data) return null;

    const weakSkills = Object.entries(data.skillConfidenceMap)
        .filter(([_, val]) => val === 'practice')
        .map(([skill]) => skill)
        .slice(0, 3);

    return (
        <div className="space-y-8 animate-in zoom-in-95 duration-500 pb-20">
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate('/assessments')}
                    className="flex items-center gap-2 text-gray-500 font-bold hover:text-primary transition-all group"
                >
                    <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Analysis
                </button>
                <div className="flex gap-3">
                    <button
                        onClick={handleExportTxt}
                        className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-black hover:bg-black transition-all shadow-lg"
                    >
                        <Download size={14} /> Export Plan
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="space-y-8">
                    <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-8">Preparation Score</h3>
                        <div className="relative inline-block">
                            <div className="text-8xl font-black text-gray-900 tracking-tighter transition-all duration-500">
                                {data.finalScore}
                            </div>
                        </div>
                        <div className="mt-4 flex flex-col items-center gap-1">
                            <p className="text-gray-500 font-semibold italic text-sm">Updated based on skill confidence</p>
                            <div className="flex items-center gap-2 text-[10px] text-gray-300 font-black uppercase tracking-widest">
                                <Clock size={10} /> Last edited: {new Date(data.updatedAt).toLocaleTimeString()}
                            </div>
                        </div>

                        <div className="mt-10 pt-10 border-t border-gray-50">
                            <h4 className="text-gray-900 font-bold mb-2">{data.company || "General Company"}</h4>
                            <p className="text-primary font-black uppercase tracking-widest text-xs italic">{data.role || "General Role"}</p>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Interactive Skill Assessment</h3>
                        <div className="space-y-6">
                            {Object.entries(data.extractedSkills).map(([cat, skills]) => skills.length > 0 && (
                                <div key={cat}>
                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-3">{cat}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.map(s => {
                                            const isKnow = data.skillConfidenceMap[s] === 'know';
                                            return (
                                                <button
                                                    key={s}
                                                    onClick={() => toggleConfidence(s)}
                                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all flex items-center gap-2 group ${isKnow
                                                            ? 'bg-green-50 border-green-200 text-green-700'
                                                            : 'bg-slate-50 border-gray-100 text-gray-700'
                                                        }`}
                                                >
                                                    {isKnow ? <Check size={12} strokeWidth={3} /> : <RotateCcw size={12} className="opacity-40" />}
                                                    {s}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                        <h3 className="text-2xl font-black text-gray-900 mb-8 italic">Your 7-Day Sprint Plan</h3>
                        <div className="space-y-6">
                            {data.plan7Days?.map((p, i) => (
                                <div key={i} className="flex gap-6 group">
                                    <div className="flex flex-col items-center">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                                            {i + 1}
                                        </div>
                                        {i !== data.plan7Days.length - 1 && <div className="w-0.5 h-full bg-slate-50 my-2"></div>}
                                    </div>
                                    <div className="pb-8">
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className="px-2 py-0.5 bg-indigo-50 text-primary rounded text-[10px] font-black uppercase">{p.day}</span>
                                            <h4 className="font-bold text-gray-800 text-lg">{p.focus}</h4>
                                        </div>
                                        <ul className="space-y-2">
                                            {p.tasks.map((a, j) => (
                                                <li key={j} className="text-gray-500 text-sm flex items-center gap-2">
                                                    <div className="w-1 h-1 rounded-full bg-gray-300"></div> {a}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-primary/5 border border-primary/20 rounded-[40px] p-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-primary rounded-3xl flex items-center justify-center text-white shadow-xl shadow-primary/30">
                                <Flame size={32} fill="white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-gray-900 underline decoration-indigo-200 underline-offset-8">Action Next</h3>
                                <p className="text-gray-500 font-medium mt-2">
                                    Focus on weak areas: <span className="text-primary font-bold italic">{weakSkills.length > 0 ? weakSkills.join(', ') : 'All set!'}</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                        <h3 className="text-2xl font-black text-gray-900 mb-8 italic">Interview Round Mapping</h3>
                        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:w-0.5 before:bg-slate-100">
                            {data.roundMapping?.map((round, i) => (
                                <div key={i} className="relative flex items-center gap-8 group">
                                    <div className="w-10 h-10 rounded-full border border-white bg-slate-50 text-slate-400 shadow shrink-0 z-10 flex items-center justify-center font-black text-xs">
                                        {i + 1}
                                    </div>
                                    <div className="flex-1 bg-white p-6 rounded-3xl border border-gray-50 shadow-sm">
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="font-bold text-gray-900">{round.roundTitle}</h4>
                                            <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-primary/5 px-2 py-0.5 rounded">
                                                {round.focusAreas?.[0]}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500 leading-relaxed mb-4">{round.whyItMatters}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Results;
