import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertTriangle, RotateCcw, ChevronRight, FlaskConical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PRPTest = () => {
    const navigate = useNavigate();
    const [tests, setTests] = useState({
        "JD required validation works": false,
        "Short JD warning shows for <200 chars": false,
        "Skills extraction groups correctly": false,
        "Round mapping changes based on company + skills": false,
        "Score calculation is deterministic": false,
        "Skill toggles update score live": false,
        "Changes persist after refresh": false,
        "History saves and loads correctly": false,
        "Export buttons copy the correct content": false,
        "No console errors on core pages": false
    });

    const hints = {
        "JD required validation works": "Try to analyze with an empty JD field.",
        "Short JD warning shows for <200 chars": "Enter a short sentence and look for the amber warning.",
        "Skills extraction groups correctly": "Use a JD with Java, React, and SQL; check the tagged results.",
        "Round mapping changes based on company + skills": "Compare 'Amazon' vs an unknown startup name.",
        "Score calculation is deterministic": "Refresh results; the score should stay exactly the same.",
        "Skill toggles update score live": "Toggle a skill and watch the Readiness Score change.",
        "Changes persist after refresh": "Refresh after toggling skills; state must lock.",
        "History saves and loads correctly": "Check /resources to see if your analysis is listed properly.",
        "Export buttons copy the correct content": "Click 'Export Plan' and check the file content.",
        "No console errors on core pages": "Open F12 DevTools and verify no red errors exist."
    };

    useEffect(() => {
        const saved = localStorage.getItem('prp_test_checklist');
        if (saved) {
            setTests(JSON.parse(saved));
        }
    }, []);

    const toggleTest = (name) => {
        const updated = { ...tests, [name]: !tests[name] };
        setTests(updated);
        localStorage.setItem('prp_test_checklist', JSON.stringify(updated));
    };

    const resetChecklist = () => {
        const reset = Object.keys(tests).reduce((acc, key) => ({ ...acc, [key]: false }), {});
        setTests(reset);
        localStorage.setItem('prp_test_checklist', JSON.stringify(reset));
    };

    const passedCount = Object.values(tests).filter(Boolean).length;
    const allPassed = passedCount === 10;

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                        <FlaskConical size={36} className="text-primary" /> Build Verification
                    </h1>
                    <p className="text-gray-500 font-medium">Verify all core functionalities before shipping the platform.</p>
                </div>
                <button
                    onClick={resetChecklist}
                    className="flex items-center gap-2 text-xs font-black uppercase text-gray-400 hover:text-red-500 transition-colors"
                >
                    <RotateCcw size={14} /> Reset Checklist
                </button>
            </div>

            <div className={`p-8 rounded-[32px] border transition-all duration-500 flex items-center justify-between ${allPassed ? 'bg-green-50 border-green-100' : 'bg-amber-50 border-amber-100'
                }`}>
                <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg ${allPassed ? 'bg-green-500 shadow-green-200' : 'bg-amber-500 shadow-amber-200'
                        }`}>
                        {allPassed ? <CheckCircle2 size={32} /> : <AlertTriangle size={32} />}
                    </div>
                    <div>
                        <h3 className="text-2xl font-black text-gray-900">Tests Passed: {passedCount} / 10</h3>
                        <p className={`font-medium ${allPassed ? 'text-green-600' : 'text-amber-600'}`}>
                            {allPassed ? 'Platform is ready for deployment.' : 'Fix all issues before shipping the final build.'}
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => navigate('/prp/08-ship')}
                    disabled={!allPassed}
                    className={`px-8 py-3 rounded-xl font-black text-sm flex items-center gap-2 transition-all ${allPassed
                            ? 'bg-primary text-white shadow-xl shadow-primary/20 hover:scale-105'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-50'
                        }`}
                >
                    Proceed to Ship <ChevronRight size={18} />
                </button>
            </div>

            <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-50">
                    {Object.entries(tests).map(([name, status]) => (
                        <div
                            key={name}
                            onClick={() => toggleTest(name)}
                            className="p-6 hover:bg-slate-50/50 transition-all cursor-pointer group flex items-start gap-6"
                        >
                            <div className={`w-6 h-6 rounded-lg border-2 mt-1 flex items-center justify-center transition-all ${status ? 'bg-primary border-primary text-white scale-110' : 'border-gray-200 text-transparent group-hover:border-primary/30'
                                }`}>
                                <CheckCircle2 size={16} strokeWidth={3} />
                            </div>
                            <div className="flex-1">
                                <h4 className={`text-lg font-bold transition-colors ${status ? 'text-gray-900' : 'text-gray-500'}`}>
                                    {name}
                                </h4>
                                <p className="text-xs font-semibold text-gray-400 mt-1 italic uppercase tracking-wider">
                                    {hints[name]}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PRPTest;
