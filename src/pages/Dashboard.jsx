import React from 'react';
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer
} from 'recharts';
import {
    ArrowRight,
    Calendar,
    Clock,
    CheckCircle2,
    Target
} from 'lucide-react';

const skillData = [
    { subject: 'DSA', A: 75, fullMark: 100 },
    { subject: 'System Design', A: 60, fullMark: 100 },
    { subject: 'Communication', A: 80, fullMark: 100 },
    { subject: 'Resume', A: 85, fullMark: 100 },
    { subject: 'Aptitude', A: 70, fullMark: 100 },
];

const Card = ({ children, className = "" }) => (
    <div className={`bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden ${className}`}>
        {children}
    </div>
);

const CardHeader = ({ title, subtitle }) => (
    <div className="px-8 pt-8 pb-4">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500 font-medium">{subtitle}</p>}
    </div>
);

const CardContent = ({ children, className = "" }) => (
    <div className={`px-8 pb-8 ${className}`}>
        {children}
    </div>
);

const Dashboard = () => {
    const readinessValue = 72;
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (readinessValue / 100) * circumference;

    const weeklySchedule = [
        { day: 'Mon', active: true },
        { day: 'Tue', active: true },
        { day: 'Wed', active: true },
        { day: 'Thu', active: true },
        { day: 'Fri', active: false },
        { day: 'Sat', active: false },
        { day: 'Sun', active: false },
    ];

    const upcoming = [
        { title: 'DSA Mock Test', time: 'Tomorrow, 10:00 AM', type: 'Assessment' },
        { title: 'System Design Review', time: 'Wed, 2:00 PM', type: 'Mentorship' },
        { title: 'HR Interview Prep', time: 'Friday, 11:00 AM', type: 'Workshop' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Your Progress</h1>
                    <p className="text-gray-500 font-medium">Keep going, Alex! You're in the top 15% of your batch.</p>
                </div>
                <div className="flex items-center gap-2 text-primary font-bold bg-primary/5 px-4 py-2 rounded-2xl">
                    <Target size={20} />
                    <span>Goal: Product Engineer @ Google</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-8">
                    {/* Overall Readiness */}
                    <Card>
                        <CardHeader title="Overall Readiness" subtitle="Aggregated score across all modules" />
                        <CardContent className="flex flex-col items-center justify-center pt-8">
                            <div className="relative">
                                <svg className="w-48 h-48 transform -rotate-90">
                                    <circle
                                        cx="96"
                                        cy="96"
                                        r={radius}
                                        stroke="currentColor"
                                        strokeWidth="12"
                                        fill="transparent"
                                        className="text-gray-100"
                                    />
                                    <circle
                                        cx="96"
                                        cy="96"
                                        r={radius}
                                        stroke="currentColor"
                                        strokeWidth="12"
                                        fill="transparent"
                                        strokeDasharray={circumference}
                                        style={{
                                            strokeDashoffset,
                                            transition: 'stroke-dashoffset 1.5s ease-in-out'
                                        }}
                                        strokeLinecap="round"
                                        className="text-primary"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-0">
                                    <span className="text-5xl font-black text-gray-900">{readinessValue}</span>
                                    <span className="text-xs uppercase font-bold tracking-widest text-gray-400">Score</span>
                                </div>
                            </div>
                            <div className="mt-8 grid grid-cols-2 gap-8 w-full">
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-gray-800">Ready</p>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Status</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-primary">+8%</p>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">This Week</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Skill Breakdown */}
                    <Card>
                        <CardHeader title="Skill Breakdown" subtitle="Performance across key interview domains" />
                        <CardContent className="h-[350px] pt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                                    <PolarGrid stroke="#f1f5f9" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} />
                                    <Radar
                                        name="Skills"
                                        dataKey="A"
                                        stroke="hsl(245, 58%, 51%)"
                                        fill="hsl(245, 58%, 51%)"
                                        fillOpacity={0.15}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                    {/* Continue Practice */}
                    <Card className="bg-primary text-white">
                        <CardContent className="p-8 pt-10">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] opacity-80 mb-2">Continue Practice</h3>
                                    <h2 className="text-2xl font-black italic">Dynamic Programming</h2>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                                    <Code2 className="text-white" />
                                </div>
                            </div>

                            <div className="space-y-3 mb-8">
                                <div className="flex justify-between text-sm font-bold">
                                    <span>3 / 10 Modules</span>
                                    <span>30%</span>
                                </div>
                                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-white rounded-full w-[30%]"></div>
                                </div>
                            </div>

                            <button className="w-full py-4 bg-white text-primary rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors shadow-xl shadow-primary/20">
                                Continue Learning <ArrowRight size={18} />
                            </button>
                        </CardContent>
                    </Card>

                    {/* Weekly Goals */}
                    <Card>
                        <CardHeader title="Weekly Goals" />
                        <CardContent>
                            <div className="mb-8">
                                <div className="flex justify-between items-end mb-3">
                                    <span className="text-sm font-bold text-gray-500 uppercase tracking-widest leading-none">Problems Solved</span>
                                    <span className="text-2xl font-black text-gray-900 leading-none">12<span className="text-gray-300 font-bold mx-1 text-lg">/</span>20</span>
                                </div>
                                <div className="h-3 bg-slate-50 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary rounded-full w-[60%]"></div>
                                </div>
                            </div>

                            <div className="flex justify-between">
                                {weeklySchedule.map((s, i) => (
                                    <div key={i} className="flex flex-col items-center gap-2">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${s.active
                                                ? 'bg-primary/10 border-primary text-primary'
                                                : 'bg-transparent border-gray-100 text-gray-300'
                                            }`}>
                                            {s.active && <CheckCircle2 size={16} />}
                                        </div>
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${s.active ? 'text-primary' : 'text-gray-300'}`}>
                                            {s.day}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Upcoming Assessments */}
                    <Card>
                        <CardHeader title="Upcoming Assessments" />
                        <CardContent className="space-y-4">
                            {upcoming.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 hover:border-primary/20 hover:bg-slate-50 transition-all group">
                                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex flex-col items-center justify-center group-hover:bg-white transition-colors">
                                        <Calendar size={18} className="text-gray-400 group-hover:text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-gray-800">{item.title}</h4>
                                        <div className="flex items-center gap-4 mt-1">
                                            <span className="flex items-center gap-1 text-xs font-bold text-gray-400 uppercase tracking-tighter">
                                                <Clock size={12} /> {item.time}
                                            </span>
                                        </div>
                                    </div>
                                    <button className="p-2 text-gray-300 hover:text-primary transition-colors">
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const Code2 = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
);

export default Dashboard;
