import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    History as HistoryIcon,
    Building2,
    Calendar,
    ChevronRight,
    Search,
    Trash2,
    ExternalLink,
    AlertTriangle
} from 'lucide-react';

const Resources = () => {
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);
    const [filter, setFilter] = useState('');
    const [errors, setErrors] = useState(0);

    useEffect(() => {
        const saved = localStorage.getItem('placement_prep_history');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Robustness: Filter out any corrupted entries that don't match the new schema
                const validEntries = parsed.filter(item => {
                    const isValid = item && item.id && item.extractedSkills && item.plan7Days;
                    return isValid;
                });

                if (validEntries.length !== parsed.length) {
                    setErrors(parsed.length - validEntries.length);
                }
                setHistory(validEntries);
            } catch (e) {
                console.error("Critical history corruption", e);
                setHistory([]);
            }
        }
    }, []);

    const handleOpen = (item) => {
        localStorage.setItem('latest_analysis', JSON.stringify(item));
        navigate('/results');
    };

    const handleDelete = (id, e) => {
        e.stopPropagation();
        const updated = history.filter(h => h.id !== id);
        setHistory(updated);
        localStorage.setItem('placement_prep_history', JSON.stringify(updated));
    };

    const filteredHistory = history.filter(h =>
        (h.company || "").toLowerCase().includes(filter.toLowerCase()) ||
        (h.role || "").toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                        <HistoryIcon className="text-primary" size={36} /> Analysis History
                    </h1>
                    <p className="text-gray-500 font-medium">Access your previous job description analyses and roadmap data.</p>
                </div>

                <div className="relative w-full md:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                    <input
                        type="text"
                        placeholder="Search history..."
                        className="w-full h-12 pl-12 pr-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-medium"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                </div>
            </div>

            {errors > 0 && (
                <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex items-center gap-3 text-amber-700 text-sm font-bold animate-in slide-in-from-top-4">
                    <AlertTriangle size={18} />
                    <span>{errors} saved entry couldn't be loaded due to format changes. Create a new analysis.</span>
                </div>
            )}

            <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                {filteredHistory.length > 0 ? (
                    <div className="divide-y divide-gray-50">
                        {filteredHistory.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => handleOpen(item)}
                                className="p-8 hover:bg-slate-50 transition-all cursor-pointer group flex items-center justify-between"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 rounded-[22px] bg-slate-100 flex items-center justify-center text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary transition-colors">{item.company || "General Analysis"}</h3>
                                        <div className="flex items-center gap-4 mt-1">
                                            <span className="text-xs font-black text-primary uppercase tracking-widest">{item.role || "Standard Prep"}</span>
                                            <span className="flex items-center gap-1 text-xs font-bold text-gray-300">
                                                <Calendar size={12} /> {new Date(item.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="text-right">
                                        <p className="text-3xl font-black text-gray-900 tracking-tighter leading-none">{item.finalScore}</p>
                                        <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mt-1">Readiness</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={(e) => handleDelete(item.id, e)}
                                            className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                        <button className="p-3 bg-white border border-gray-100 shadow-sm rounded-xl text-primary flex items-center gap-2 font-bold hover:shadow-lg transition-all">
                                            <ChevronRight size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full p-20 text-center space-y-4">
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-gray-200">
                            <ExternalLink size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">No Analysis Found</h3>
                            <p className="text-gray-400 max-w-xs mx-auto">Start by analyzing a job description in the Assessments tab to build your history.</p>
                        </div>
                        <button
                            onClick={() => navigate('/assessments')}
                            className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:shadow-xl transition-all"
                        >
                            Go to Assessment
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Resources;
