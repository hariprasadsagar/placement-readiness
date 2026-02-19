import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, Building2, UserCircle2, Zap, AlertTriangle } from 'lucide-react';
import {
    extractSkills,
    calculateBaseScore,
    generateQuestions,
    generatePlanAndChecklist,
    getCompanyIntel,
    getRoundMapping
} from '../utils/analysisEngine';

const Assessments = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jdText: ''
    });
    const [warning, setWarning] = useState('');

    const handleAnalyze = () => {
        if (!formData.jdText.trim()) {
            alert("Job Description is required.");
            return;
        }

        if (formData.jdText.length < 200) {
            setWarning("This JD is too short to analyze deeply. Paste full JD for better output.");
            // We still allow analysis, but show warning
        } else {
            setWarning('');
        }

        const extracted = extractSkills(formData.jdText);
        const baseScore = calculateBaseScore({ ...formData, extractedSkills: extracted });
        const content = generatePlanAndChecklist(extracted);
        const questions = generateQuestions(extracted);
        const intel = getCompanyIntel(formData.company, formData.jdText);
        const rounds = getRoundMapping(intel, extracted);

        const result = {
            id: Date.now(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            company: formData.company || "",
            role: formData.role || "",
            jdText: formData.jdText,
            extractedSkills: extracted,
            roundMapping: rounds.map(r => ({ roundTitle: r.title, focusAreas: [r.focus], whyItMatters: r.goal })),
            checklist: content.checklist,
            plan7Days: content.plan,
            questions: questions,
            baseScore: baseScore,
            skillConfidenceMap: {}, // To be populated in Results
            finalScore: baseScore
        };

        // Initialize confidence map as "practice" by default
        Object.values(extracted).flat().forEach(skill => {
            result.skillConfidenceMap[skill] = 'practice';
        });

        const history = JSON.parse(localStorage.getItem('placement_prep_history') || '[]');
        localStorage.setItem('placement_prep_history', JSON.stringify([result, ...history]));
        localStorage.setItem('latest_analysis', JSON.stringify(result));

        navigate('/results');
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">AI Placement Assessment</h1>
                <p className="text-gray-500 font-medium">Paste the job description to generate a custom preparation roadmap.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                                    <Building2 size={14} /> Company Name (Optional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. Google, Microsoft"
                                    className="w-full h-12 px-4 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 bg-slate-50/50 font-medium"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                                    <UserCircle2 size={14} /> Job Role (Optional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. Frontend Engineer"
                                    className="w-full h-12 px-4 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 bg-slate-50/50 font-medium"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                                <FileText size={14} /> Job Description Text (Required)
                            </label>
                            <textarea
                                placeholder="Paste the full job description here..."
                                className={`w-full h-64 p-6 rounded-2xl border ${warning ? 'border-amber-200 bg-amber-50/30' : 'border-gray-100 bg-slate-50/50'} focus:outline-none focus:ring-2 focus:ring-primary/20 font-medium resize-none leading-relaxed transition-colors`}
                                value={formData.jdText}
                                onChange={(e) => {
                                    setFormData({ ...formData, jdText: e.target.value });
                                    if (e.target.value.length >= 200) setWarning('');
                                }}
                            ></textarea>
                            {warning && (
                                <p className="text-amber-600 text-[11px] font-bold flex items-center gap-1.5 animate-pulse">
                                    <AlertTriangle size={14} /> {warning}
                                </p>
                            )}
                        </div>

                        <button
                            onClick={handleAnalyze}
                            className="w-full py-4 bg-primary text-white rounded-2xl font-black text-lg shadow-xl shadow-primary/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-3"
                        >
                            <Zap size={22} fill="white" /> Analyze & Generate Plan
                        </button>
                    </div>
                </div>

                <aside className="space-y-6">
                    <div className="bg-indigo-600 rounded-3xl p-8 text-white">
                        <h3 className="text-xl font-bold mb-4 italic underline decoration-white/30 underline-offset-8">How it works</h3>
                        <ul className="space-y-4">
                            <li className="flex gap-4">
                                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">1</span>
                                <p className="text-sm opacity-90 font-medium">Our engine extracts critical tech stack and core CS concepts from the JD.</p>
                            </li>
                            <li className="flex gap-4">
                                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">2</span>
                                <p className="text-sm opacity-90 font-medium">A customized 4-round interview checklist is generated based on matched skills.</p>
                            </li>
                            <li className="flex gap-4">
                                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">3</span>
                                <p className="text-sm opacity-90 font-medium">You get a tailored 7-day preparation plan and likely interview questions.</p>
                            </li>
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Assessments;
