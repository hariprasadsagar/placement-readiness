import { useNavigate } from 'react-router-dom';
import { Code, Video, BarChart3 } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans">
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden bg-slate-50">
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
                        Ace Your Placement
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Practice, assess, and prepare for your dream job with our comprehensive placement readiness platform.
                    </p>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="bg-primary hover:bg-indigo-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg hover:shadow-xl active:scale-95"
                    >
                        Get Started
                    </button>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-16">Key Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Feature 1 */}
                        <div className="p-8 border border-gray-100 rounded-3xl hover:border-primary/20 hover:shadow-2xl transition-all group bg-white">
                            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                                <Code className="text-primary group-hover:text-white" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold mb-3">Practice Problems</h3>
                            <p className="text-gray-500 leading-relaxed">
                                Solve hundreds of data structure and algorithm problems curated by industry experts.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="p-8 border border-gray-100 rounded-3xl hover:border-primary/20 hover:shadow-2xl transition-all group bg-white">
                            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                                <Video className="text-primary group-hover:text-white" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold mb-3">Mock Interviews</h3>
                            <p className="text-gray-500 leading-relaxed">
                                Experience real-world interview scenarios with our interactive video assessment modules.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="p-8 border border-gray-100 rounded-3xl hover:border-primary/20 hover:shadow-2xl transition-all group bg-white">
                            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                                <BarChart3 className="text-primary group-hover:text-white" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold mb-3">Track Progress</h3>
                            <p className="text-gray-500 leading-relaxed">
                                Visualize your growth with detailed analytics and performance benchmarking against peers.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-gray-50 bg-slate-50">
                <div className="container mx-auto px-6 text-center text-gray-500">
                    <p>© 2026 Placement Prep. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
