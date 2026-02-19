import React, { useState } from 'react';
import {
    Search,
    Code2,
    ChevronRight,
    Filter,
    CheckCircle2,
    Terminal,
    Trophy,
    Flame
} from 'lucide-react';

const problemsMock = [
    { id: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Arrays', status: 'Solved', acceptance: '49.1%' },
    { id: 2, title: 'Reverse Link List', difficulty: 'Easy', category: 'Linked List', status: 'Solved', acceptance: '72.4%' },
    { id: 3, title: 'Longest Palindromic Substring', difficulty: 'Medium', category: 'Dynamic Programming', status: 'Attempted', acceptance: '32.1%' },
    { id: 4, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', category: 'Trees', status: 'Not Started', acceptance: '64.8%' },
    { id: 5, title: 'Sudoku Solver', difficulty: 'Hard', category: 'Backtracking', status: 'Not Started', acceptance: '58.2%' },
    { id: 6, title: 'Merge K Sorted Lists', difficulty: 'Hard', category: 'Heap', status: 'Solved', acceptance: '48.9%' },
    { id: 7, title: 'Trapping Rain Water', difficulty: 'Hard', category: 'Arrays', status: 'Not Started', acceptance: '59.4%' },
    { id: 8, title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stacks', status: 'Solved', acceptance: '40.6%' },
];

const categories = ['All', 'Arrays', 'Linked List', 'Dynamic Programming', 'Trees', 'Backtracking', 'Heap', 'Stacks'];

const Practice = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProblems = problemsMock.filter(p =>
        (selectedCategory === 'All' || p.category === selectedCategory) &&
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                        <Terminal className="text-primary" size={36} /> Practice Hub
                    </h1>
                    <p className="text-gray-500 font-medium">Master Data Structures and Algorithms with curated problem sets.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500">
                            <Flame size={20} fill="currentColor" />
                        </div>
                        <div>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Streak</p>
                            <p className="text-lg font-bold">12 Days</p>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-primary">
                            <Trophy size={20} />
                        </div>
                        <div>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Rank</p>
                            <p className="text-lg font-bold">Expert</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">

                {/* Sidebar Categories */}
                <aside className="xl:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Categories</h3>
                        <div className="space-y-1">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`w-full text-left px-4 py-3 rounded-xl transition-all font-semibold italic text-sm ${selectedCategory === cat
                                            ? 'bg-primary/10 text-primary border-l-4 border-primary'
                                            : 'text-gray-500 hover:bg-slate-50 hover:text-gray-700'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-primary p-6 rounded-3xl text-white">
                        <h3 className="text-lg font-black mb-2">Daily Challenge</h3>
                        <p className="text-white/70 text-sm mb-4">Solve "Word Ladder II" today to earn double XP and a special badge.</p>
                        <button className="w-full py-3 bg-white text-primary rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg">
                            Start Challenge
                        </button>
                    </div>
                </aside>

                {/* Problem List Section */}
                <div className="xl:col-span-3 space-y-6">
                    {/* Search and Filter Bar */}
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                            <input
                                type="text"
                                placeholder="Search problems by name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-gray-700"
                            />
                        </div>
                        <button className="h-14 px-6 bg-white border border-gray-100 rounded-2xl flex items-center gap-2 font-bold text-gray-500 hover:text-primary transition-colors">
                            <Filter size={20} /> Filters
                        </button>
                    </div>

                    {/* Problem Table */}
                    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="bg-slate-50/50 border-bottom border-gray-100">
                                        <th className="px-8 py-5 text-left text-xs font-black text-gray-400 uppercase tracking-widest w-16">Status</th>
                                        <th className="px-6 py-5 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Problem Title</th>
                                        <th className="px-6 py-5 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Category</th>
                                        <th className="px-6 py-5 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Difficulty</th>
                                        <th className="px-6 py-5 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Acceptance</th>
                                        <th className="px-8 py-5 text-right"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {filteredProblems.map((problem) => (
                                        <tr key={problem.id} className="group hover:bg-slate-50/80 transition-all cursor-pointer">
                                            <td className="px-8 py-4">
                                                {problem.status === 'Solved' ? (
                                                    <div className="w-6 h-6 rounded-lg bg-green-50 flex items-center justify-center text-green-500">
                                                        <CheckCircle2 size={16} />
                                                    </div>
                                                ) : problem.status === 'Attempted' ? (
                                                    <div className="w-6 h-6 rounded-lg bg-orange-50 flex items-center justify-center text-orange-400">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse"></div>
                                                    </div>
                                                ) : (
                                                    <div className="w-6 h-6 rounded-lg bg-gray-50 border border-gray-100"></div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-bold text-gray-700 group-hover:text-primary transition-colors">{problem.title}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-xs font-bold text-gray-400 uppercase bg-gray-50 px-3 py-1 rounded-full">{problem.category}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`text-xs font-black italic tracking-wide ${problem.difficulty === 'Easy' ? 'text-green-500' :
                                                        problem.difficulty === 'Medium' ? 'text-orange-500' :
                                                            'text-red-500'
                                                    }`}>
                                                    {problem.difficulty}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-medium text-gray-500">{problem.acceptance}</span>
                                            </td>
                                            <td className="px-8 py-4 text-right opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                                                <button className="bg-primary text-white p-2 rounded-xl shadow-lg shadow-primary/20">
                                                    <ChevronRight size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredProblems.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="px-8 py-20 text-center text-gray-400 italic">
                                                No problems found matching your criteria.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        {/* Pagination Placeholder */}
                        <div className="p-8 border-t border-gray-50 flex justify-center">
                            <div className="flex gap-2">
                                {[1, 2, 3].map(n => (
                                    <button key={n} className={`w-10 h-10 rounded-xl font-bold flex items-center justify-center transition-all ${n === 1 ? 'bg-primary text-white shadow-lg' : 'bg-white border border-gray-100 text-gray-400 hover:text-primary'}`}>
                                        {n}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Practice;
