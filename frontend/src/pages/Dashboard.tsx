import React from 'react';
import { Home, BookOpen, Award, PieChart, Zap } from '../components/Icons';
import AIChatInterface from '../components/AIChatInterface';

const Dashboard = () => {
    return (
        <div className="flex min-h-screen bg-gray-900 text-gray-100 font-sans">
            {/* Sidebar */}
            <aside className="w-64 border-r border-gray-800 bg-gray-900/50 backdrop-blur-md hidden md:flex flex-col">
                <div className="p-6 flex items-center space-x-3">
                    <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                        <Zap className="text-white w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                        LMS GenAI
                    </span>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {[
                        { name: 'Dashboard', icon: Home, active: true },
                        { name: 'My Courses', icon: BookOpen, active: false },
                        { name: 'Certificates', icon: Award, active: false },
                        { name: 'Analytics', icon: PieChart, active: false },
                    ].map((item) => (
                        <button
                            key={item.name}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${item.active
                                    ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 shadow-lg shadow-indigo-500/10'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.name}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <div className="flex items-center space-x-3 p-3 rounded-xl bg-gray-800/50 border border-gray-700">
                        <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                            JD
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-white">John Doe</p>
                            <p className="text-xs text-indigo-400">Pro Student</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Welcome back, John! 👋</h1>
                        <p className="text-gray-400 mt-1">You missed 2 assignments. Let's catch up!</p>
                    </div>
                    <button className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all">
                        Resume Learning
                    </button>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {[
                        { label: 'Courses in Progress', value: '4', color: 'from-blue-500 to-cyan-400' },
                        { label: 'Skills Mastered', value: '12', color: 'from-emerald-500 to-teal-400' },
                        { label: 'Learning Hours', value: '38h', color: 'from-orange-500 to-amber-400' },
                    ].map((stat, i) => (
                        <div key={i} className="glass p-6 rounded-2xl border-t border-white/5 relative overflow-hidden group hover:-translate-y-1 transition-transform">
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 blur-3xl rounded-full group-hover:opacity-20 transition-opacity`} />
                            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                            <p className="text-4xl font-bold text-white mt-2">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Split View: Course & AI Mentor */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
                    {/* Recent Activity */}
                    <div className="lg:col-span-2 space-y-6">
                        <h2 className="text-xl font-bold text-white">Continue Learning</h2>
                        <div className="glass p-6 rounded-2xl border border-gray-700 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded-full font-semibold border border-indigo-500/30">
                                    Backend Architecture
                                </div>
                                <span className="text-gray-400 text-sm">85% Complete</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">Advanced Microservices with Go</h3>
                            <p className="text-gray-400 mt-2 mb-6">Module 4: Implementing Event-Driven Patterns with Kafka</p>

                            {/* Progress Bar */}
                            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[85%]" />
                            </div>
                        </div>

                        <div className="glass p-6 rounded-2xl border border-gray-700 mt-4">
                            <h3 className="text-lg font-bold text-white mb-4">Upcoming Schedule</h3>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-4">
                                    <div className="w-2 h-12 bg-indigo-500 rounded-full"></div>
                                    <div>
                                        <p className="text-white font-medium">System Design Interview Prep</p>
                                        <p className="text-sm text-gray-400">Today, 4:00 PM • Live Session</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Mentor - Floating/Fixed */}
                    <div className="lg:col-span-1">
                        <AIChatInterface />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
