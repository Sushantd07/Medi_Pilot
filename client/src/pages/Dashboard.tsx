import { useEffect } from 'react';
import { usePatientStore } from '@/store/usePatientStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, AlertCircle, Clock, Pill, TrendingUp, Calendar as CalendarIcon, Plus } from 'lucide-react';
import HeartbeatPulse from '@/components/3d/HeartbeatPulse';
import { Canvas } from '@react-three/fiber';
import AddMedicineModal from '@/components/AddMedicineModal';
import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { patient, fetchPatient, markDose, loading } = usePatientStore();
    const navigate = useNavigate();
    const [isAddMedOpen, setIsAddMedOpen] = useState(false);

    useEffect(() => {
        fetchPatient('ramesh');
        const interval = setInterval(() => fetchPatient('ramesh'), 5000);
        return () => clearInterval(interval);
    }, [fetchPatient]);

    if (loading && !patient) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-400 animate-pulse">
            Loading Care Navigator...
        </div>
    );

    if (!patient) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-red-500 font-medium">
            Patient not found. Please ensure database is connected.
        </div>
    );

    const todayStr = "2025-12-25"; // Mock date
    const todaysMeds = patient.medicines.filter(m => m.day === todayStr);
    const takenCount = todaysMeds.filter(m => m.status === 'taken').length;
    const totalCount = todaysMeds.length;
    const progress = totalCount > 0 ? (takenCount / totalCount) * 100 : 0;

    return (
        <div className="min-h-screen bg-slate-50 pb-24 relative font-sans">

            {/* 3D Background - Subtle */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none sticky top-0 h-screen overflow-hidden">
                <Canvas>
                    <ambientLight />
                    <HeartbeatPulse />
                </Canvas>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 py-8">

                {/* Header Section */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
                            Hello, {patient.name.split(' ')[0]} 👋
                        </h1>
                        <p className="text-slate-500 font-medium mt-1">Here's your daily health overview.</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            onClick={() => navigate('/schedule')}
                            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 gap-2 shadow-lg shadow-blue-200"
                        >
                            <Plus className="w-4 h-4" /> Add Med
                        </Button>
                        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
                            <CalendarIcon className="w-4 h-4 text-blue-500" />
                            <span className="text-sm font-semibold text-slate-600">Dec 25, 2025</span>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Adherence Card */}
                    <Card className="col-span-1 md:col-span-1 overflow-hidden relative border-none shadow-lg shadow-blue-100/50 bg-white rounded-2xl">
                        <CardContent className="p-6 flex flex-col items-center justify-center h-full relative z-10">
                            <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                                <svg className="w-full h-full transform -rotate-90 drop-shadow-md">
                                    <circle cx="64" cy="64" r="56" stroke="#f1f5f9" strokeWidth="12" fill="transparent" />
                                    <circle cx="64" cy="64" r="56" stroke="#3b82f6" strokeWidth="12" fill="transparent"
                                        strokeDasharray={351}
                                        strokeDashoffset={351 - (progress / 100) * 351}
                                        className="transition-all duration-1000 ease-out"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute flex flex-col items-center">
                                    <span className="text-3xl font-bold text-slate-800">{Math.round(patient.adherenceScore)}%</span>
                                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Score</span>
                                </div>
                            </div>
                            <p className="text-center text-sm font-medium text-slate-500">Daily Adherence</p>
                        </CardContent>
                    </Card>

                    {/* Next Dose Highlight */}
                    <Card className="col-span-1 md:col-span-2 border-none shadow-lg shadow-indigo-100/50 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-32 bg-white opacity-5 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
                        <CardContent className="p-8 flex flex-col justify-between h-full relative z-10">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-2 mb-2 opacity-90">
                                        <Clock className="w-5 h-5" /> <span className="text-sm font-semibold tracking-wide uppercase">Up Next</span>
                                    </div>
                                    <h2 className="text-3xl font-bold mb-1">Gluconorm 500mg</h2>
                                    <p className="text-blue-100 text-lg">Post-dinner • 1 Tablet</p>
                                </div>
                                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                                    <Pill className="w-8 h-8 text-white" />
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <Button className="bg-white text-blue-600 hover:bg-blue-50 border-none font-bold rounded-xl px-6 h-12 shadow-sm"
                                    onClick={() => {
                                        const nextMed = todaysMeds.find(m => m.status === 'pending');
                                        if (nextMed) markDose(patient._id, nextMed.name, nextMed.day, 'taken');
                                    }}>
                                    Mark as Taken
                                </Button>
                                <Button variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white rounded-xl h-12 px-6">
                                    Snooze 15m
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Timeline Section */}
                <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-slate-400" /> Today's Timeline
                </h3>

                <div className="space-y-4">
                    {todaysMeds.map((med, idx) => (
                        <div key={idx} className={`group flex items-center p-4 bg-white rounded-xl border border-slate-100 shadow-sm transition-all hover:shadow-md ${med.status === 'taken' ? 'opacity-75 bg-slate-50' : ''}`}>

                            {/* Time Column */}
                            <div className="w-20 flex flex-col items-center justify-center border-r border-slate-100 pr-4 mr-4">
                                <span className="text-lg font-bold text-slate-700">{med.time}</span>
                                <span className="text-xs text-slate-400 uppercase font-semibold">Today</span>
                            </div>

                            {/* Info Column */}
                            <div className="flex-1">
                                <h4 className={`text-lg font-bold ${med.status === 'taken' ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                                    {med.name}
                                </h4>
                                <p className="text-sm text-slate-500 font-medium">
                                    {med.dose} • <span className="text-blue-500">{med.instruction || 'After Meal'}</span>
                                </p>
                            </div>

                            {/* Action Column */}
                            <div>
                                {med.status === 'pending' ? (
                                    <Button size="icon" className="rounded-full w-12 h-12 bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors shadow-sm" onClick={() => markDose(patient._id, med.name, med.day, 'taken')}>
                                        <Check className="w-6 h-6" />
                                    </Button>
                                ) : (
                                    med.status === 'taken' ? (
                                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                            <Check className="w-6 h-6" />
                                        </div>
                                    ) : (
                                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                                            <AlertCircle className="w-6 h-6" />
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {patient && (
                <AddMedicineModal
                    isOpen={isAddMedOpen}
                    onClose={() => setIsAddMedOpen(false)}
                    patientId={patient._id}
                />
            )}
        </div>
    );
}
