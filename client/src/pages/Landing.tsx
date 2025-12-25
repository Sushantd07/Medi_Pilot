import { Button } from '@/components/ui/button';
import { ArrowRight, Activity, ShieldCheck, Star, Users, CheckCircle2, Menu, Sparkles, FileText, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Landing() {
    return (
        <div className="min-h-screen w-full bg-white font-sans text-slate-900 selection:bg-blue-100">

            {/* Navbar */}
            <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-xl sticky top-0 z-50 transition-all">
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                    <div className="flex items-center gap-2.5">
                        <div className="bg-[#0057FF] p-2 rounded-xl shadow-lg shadow-blue-200">
                            <Activity className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold tracking-tighter text-[#002B49]">MediPilot</span>
                    </div>

                    <div className="hidden md:flex gap-10 text-[15px] font-medium text-slate-600">
                        <Link to="/schedule" className="hover:text-[#0057FF] transition-colors">Features</Link>
                        <a href="#safety" className="hover:text-[#0057FF] transition-colors">Safety</a>
                        <a href="#partners" className="hover:text-[#0057FF] transition-colors">Partners</a>
                        <a href="#reviews" className="hover:text-[#0057FF] transition-colors">Reviews</a>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link to="/dashboard" className="hidden md:block text-sm font-semibold text-slate-600 hover:text-[#0057FF] transition-colors">Log In</Link>
                        <Link to="/dashboard">
                            <Button className="bg-[#0057FF] hover:bg-blue-700 text-white rounded-full px-7 py-6 font-semibold shadow-lg shadow-blue-100 transition-all hover:scale-105 active:scale-95">
                                Get the App
                            </Button>
                        </Link>
                        <Menu className="md:hidden w-6 h-6 text-slate-600 cursor-pointer" />
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-24 pb-32 overflow-hidden relative">
                {/* Subtle Background Elements */}
                <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[800px] h-[800px] bg-gradient-to-br from-blue-50 to-purple-50 rounded-full blur-3xl opacity-50 -z-10"></div>

                <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">

                    {/* Text Content */}
                    <div className="flex-1 max-w-2xl relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100/50 text-[#0057FF] text-xs font-bold tracking-widest uppercase mb-8">
                            <Star className="w-3.5 h-3.5 fill-current" /> #1 Rated Med Reminder
                        </div>

                        <h1 className="text-5xl lg:text-[72px] font-extrabold text-[#002B49] leading-[1.05] mb-8 tracking-tight">
                            Never Miss a<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0057FF] to-blue-400">
                                Medicine Again.
                            </span>
                        </h1>

                        <p className="text-xl text-slate-600 mb-10 leading-relaxed font-normal max-w-lg">
                            Manage your medications, track your health, and stay connected with caregivers. The <span className="font-semibold text-slate-800">smartest way</span> to stay healthy and compliant.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 mb-14">
                            <Link to="/dashboard">
                                <Button size="lg" className="h-16 px-10 text-lg bg-[#0057FF] hover:bg-blue-700 rounded-2xl shadow-xl shadow-blue-200/50 transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
                                    Start for Free <ArrowRight className="w-5 h-5" />
                                </Button>
                            </Link>
                            <Button variant="outline" size="lg" className="h-16 px-10 text-lg border-2 border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 rounded-2xl transition-all">
                                See How It Works
                            </Button>
                        </div>

                        <div className="flex items-center gap-8 text-slate-500 text-sm font-medium pt-8 border-t border-slate-100">
                            <div className="flex items-center gap-2.5">
                                <div className="bg-blue-50 p-1.5 rounded-full text-[#0057FF]">
                                    <Users className="w-4 h-4" />
                                </div>
                                <span>7 Million Users</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <div className="bg-teal-50 p-1.5 rounded-full text-teal-600">
                                    <ShieldCheck className="w-4 h-4" />
                                </div>
                                <span>HIPAA & GDPR Compliant</span>
                            </div>
                        </div>
                    </div>

                    {/* iPhone Mockup Graphic */}
                    <div className="flex-1 w-full max-w-[500px] relative perspective-[2000px]">
                        {/* Decorative blobs */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100/40 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>

                        {/* Phone Container */}
                        <div className="bg-slate-900 rounded-[55px] p-3 shadow-2xl border-4 border-slate-100 relative z-10 rotate-[-6deg] hover:rotate-0 transition-transform duration-700 ease-out origin-center group">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-900 rounded-b-2xl z-20"></div>

                            {/* Screen Content */}
                            <div className="bg-slate-50 rounded-[45px] overflow-hidden h-[800px] w-full relative">

                                {/* App Header */}
                                <div className="h-28 bg-gradient-to-b from-[#0057FF]/10 to-transparent pt-12 px-8 flex justify-between items-start">
                                    <div>
                                        <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Today</div>
                                        <div className="text-2xl font-bold text-[#002B49]">Good Morning</div>
                                    </div>
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-[#0057FF]">
                                        <Activity className="w-5 h-5" />
                                    </div>
                                </div>

                                {/* App Body */}
                                <div className="p-6 space-y-6">
                                    {/* Main Card */}
                                    <div className="bg-gradient-to-br from-[#0057FF] to-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-200/50 transform transition-transform group-hover:scale-105 duration-500">
                                        <div className="flex items-center justify-between mb-8">
                                            <div className="opacity-90 font-medium tracking-wide">NEXT DOSE</div>
                                            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                                                <Smartphone className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <div className="text-3xl font-bold mb-2">Amoxicillin</div>
                                        <div className="text-blue-100 text-lg mb-6">500mg • After Lunch</div>
                                        <div className="h-14 bg-white/20 rounded-2xl flex items-center px-4 gap-3 cursor-pointer hover:bg-white/30 transition-colors backdrop-blur-md">
                                            <div className="w-8 h-8 rounded-full bg-white text-[#0057FF] flex items-center justify-center">
                                                <ArrowRight className="w-4 h-4" />
                                            </div>
                                            <span className="font-bold">Mark as Taken</span>
                                        </div>
                                    </div>

                                    {/* List Items */}
                                    <div className="space-y-4">
                                        <div className="text-sm font-bold text-slate-400 uppercase tracking-wider px-2">Upcoming</div>
                                        {[
                                            { name: "Vitamin D3", time: "8:00 PM", status: "Pending" },
                                            { name: "Omega 3", time: "9:00 PM", status: "Pending" }
                                        ].map((m, i) => (
                                            <div key={i} className="h-20 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center px-5 gap-4 hover:shadow-md transition-shadow">
                                                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500">
                                                    <Activity className="w-6 h-6" />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="font-bold text-slate-800">{m.name}</div>
                                                    <div className="text-xs font-semibold text-slate-400">{m.time}</div>
                                                </div>
                                                <div className="w-8 h-8 bg-slate-50 rounded-full border border-slate-200"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Bottom Sheet Hint */}
                                <div className="absolute bottom-0 w-full h-24 bg-white/80 backdrop-blur-xl border-t border-slate-100 rounded-t-[40px] flex justify-around items-center px-6">
                                    <div className="w-12 h-1 rounded-full bg-slate-200 absolute top-3 left-1/2 -translate-x-1/2"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Report Summarizer Section - REDESIGNED */}
            <section className="py-24 bg-[#FAFAFA] border-y border-slate-100 relative overflow-hidden">
                {/* Decorative Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row-reverse items-center gap-20 relative z-10">

                    {/* Graphic Side */}
                    <div className="flex-1 w-full relative">
                        <div className="relative z-10 bg-white p-8 rounded-[40px] shadow-2xl shadow-purple-100/50 border border-slate-100/50">
                            <div className="absolute -top-6 -right-6 bg-yellow-400 text-yellow-900 text-xs font-bold px-4 py-2 rounded-full shadow-lg transform rotate-12">
                                NEW FEATURE
                            </div>

                            {/* Before: Complex Medical Text */}
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-6 opacity-60 scale-95 origin-bottom">
                                <div className="flex items-center gap-2 mb-3 text-slate-400">
                                    <FileText className="w-4 h-4" />
                                    <span className="text-xs font-bold uppercase">Raw Lab Report</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="w-full h-2 bg-slate-200 rounded-full"></div>
                                    <div className="w-3/4 h-2 bg-slate-200 rounded-full"></div>
                                    <div className="w-5/6 h-2 bg-slate-200 rounded-full"></div>
                                </div>
                            </div>

                            {/* After: AI Summary */}
                            <div className="bg-white p-8 rounded-3xl shadow-xl border border-purple-100 relative z-20">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-gradient-to-br from-purple-500 to-indigo-500 p-2 rounded-xl text-white shadow-lg shadow-purple-200">
                                        <Sparkles className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-800">MediPilot AI Summary</div>
                                        <div className="text-xs text-slate-500 font-medium">Just now</div>
                                    </div>
                                </div>
                                <p className="text-slate-600 leading-relaxed text-lg font-medium">
                                    "Your blood test shows slightly <span className="text-red-500 bg-red-50 px-1 rounded">low Iron levels</span>. Consider adding spinach and beans to your diet. All other vitals look great!"
                                </p>
                            </div>
                        </div>

                        {/* Glowing backdrops */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-100/30 blur-3xl -z-10 rounded-full"></div>
                    </div>

                    {/* Text Side */}
                    <div className="flex-1">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 text-purple-600 text-xs font-bold tracking-widest uppercase mb-6">
                            <Sparkles className="w-4 h-4" /> AI Powered
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#002B49] mb-6 leading-tight">
                            Medical Reports, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">Simplified.</span>
                        </h2>
                        <p className="text-xl text-slate-600 mb-8 leading-relaxed font-normal">
                            Stop Googling complex medical terms. MediPilot scans your lab reports and explains them in plain English, offering actionable advice you can trust.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Instant simplification for Lab PDFs & Images",
                                "Actionable dietary & lifestyle advice",
                                "Multi-language support for better accessibility"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-4 text-slate-700 font-medium text-lg bg-white p-3 rounded-xl border border-transparent hover:border-slate-100 hover:shadow-sm transition-all">
                                    <div className="bg-green-100 p-1 rounded-full text-green-600 flex-shrink-0">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Feature Grid */}
            <section id="features" className="bg-white py-32">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl font-extrabold text-[#002B49] mb-6">Why Trusted by Millions?</h2>
                        <p className="text-xl text-slate-500">We don't just remind you. We help you manage your entire journey to better health with state-of-the-art technology.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            { icon: CheckCircle2, title: "Intelligent Scheduling", desc: "Set reminders for before/after meals, specific frequencies (e.g. 3x/Day), and custom rules." },
                            { icon: Activity, title: "Health Tracking", desc: "Monitor vitals and see how meds affect your wellbeing." },
                            { icon: Users, title: "Caregiver Sync", desc: "Keep family members informed about your adherence." }
                        ].map((f, i) => (
                            <Link key={i} to={f.title === "Intelligent Scheduling" ? "/schedule" : "/dashboard"}>
                                <div className="bg-white p-10 rounded-[32px] shadow-lg shadow-slate-100 border border-slate-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer h-full">
                                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0057FF] mb-8 group-hover:bg-[#0057FF] group-hover:text-white transition-colors duration-300">
                                        <f.icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-[#002B49] mb-4">{f.title}</h3>
                                    <p className="text-slate-500 leading-relaxed text-lg">{f.desc}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
