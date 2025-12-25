import { useEffect, useState } from 'react';
import { usePatientStore } from '@/store/usePatientStore';
import { Button } from '@/components/ui/button';
import { Plus, Clock, Calendar, Utensils, Pill, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
// import { Card, CardContent } from '@/components/ui/card'; // Unused

export default function Schedule() {
    const { patient, fetchPatient, addMedicine, markDose, loading } = usePatientStore();
    // const navigate = useNavigate(); // Unused
    const [formData, setFormData] = useState({
        name: '',
        dose: '',
        time: '',
        frequency: '1x/Day',
        instruction: 'After Meal'
    });
    const [selectedDate, setSelectedDate] = useState(new Date("2025-12-25").toISOString().split('T')[0]);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!patient) fetchPatient('ramesh');
    }, [fetchPatient, patient]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!patient) return;

        setSubmitting(true);
        try {
            await addMedicine(patient._id, formData);
            setFormData({ name: '', dose: '', time: '', frequency: '1x/Day', instruction: 'After Meal' });
            // Optional: Show success toast
        } catch (error) {
            console.error(error);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading && !patient) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-400">Loading Schedule...</div>
    );

    return (
        <div className="min-h-screen bg-slate-50 pb-24 font-sans">

            {/* Header */}
            <header className="bg-white border-b border-slate-100 sticky top-0 z-10">
                <div className="max-w-3xl mx-auto px-6 h-16 relative flex items-center justify-center">
                    <Link to="/dashboard" className="absolute left-6 flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors">
                        <ChevronLeft className="w-5 h-5" /> <span className="hidden sm:inline">Back</span>
                    </Link>
                    <h1 className="font-bold text-slate-800 text-lg">Manage Schedule</h1>
                </div>
            </header>

            <div className="max-w-3xl mx-auto px-6 py-8">

                <div className="grid gap-8">

                    {/* Add Medicine Form */}
                    <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-8">
                        <div className="flex flex-col items-center gap-3 mb-6 text-center">
                            <div className="bg-blue-100 p-3 rounded-2xl text-blue-600 shadow-sm shadow-blue-100">
                                <Plus className="w-7 h-7" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">Add New Medicine</h2>
                                <p className="text-slate-500 text-sm mt-0.5">Add details to set up smart reminders.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Pill className="w-4 h-4 text-blue-500" /> Medicine Name
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. Metformin"
                                        className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none transition-all"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Dose</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. 500mg"
                                        className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none transition-all"
                                        value={formData.dose}
                                        onChange={(e) => setFormData({ ...formData, dose: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-blue-500" /> Time
                                    </label>
                                    <input
                                        required
                                        type="time"
                                        className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none transition-all"
                                        value={formData.time}
                                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-purple-500" /> Frequency
                                    </label>
                                    <select
                                        className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none appearance-none cursor-pointer"
                                        value={formData.frequency}
                                        onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                                    >
                                        <option>1x/Day</option>
                                        <option>2x/Day</option>
                                        <option>3x/Day</option>
                                        <option>Every 8 Hours</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Utensils className="w-4 h-4 text-orange-500" /> Instruction
                                    </label>
                                    <select
                                        className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none appearance-none cursor-pointer"
                                        value={formData.instruction}
                                        onChange={(e) => setFormData({ ...formData, instruction: e.target.value })}
                                    >
                                        <option>After Meal</option>
                                        <option>Before Meal</option>
                                        <option>Anytime</option>
                                    </select>
                                </div>
                            </div>

                            <Button
                                disabled={submitting}
                                className="w-full h-14 text-lg font-bold rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200"
                            >
                                {submitting ? 'Adding...' : 'Add Medicine to Schedule'}
                            </Button>
                        </form>
                    </div>

                    {/* Date Selector (Horizontal Sliding) */}
                    <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">Upcoming Schedule</h3>

                        {/* Horizontal Date List */}
                        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar -mx-6 px-6 snap-x mb-6 md:justify-center">
                            {Array.from({ length: 14 }).map((_, i) => {
                                const date = new Date("2025-12-25"); // Start from demo today
                                date.setDate(date.getDate() + i);
                                const dateStr = date.toISOString().split('T')[0];
                                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                                const dayNum = date.getDate();
                                const isSelected = selectedDate === dateStr;

                                return (
                                    <button
                                        key={dateStr}
                                        onClick={() => setSelectedDate(dateStr)}
                                        className={`flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all snap-start border ${isSelected ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200 scale-105' : 'bg-white text-slate-500 border-slate-100 hover:border-blue-200'}`}
                                    >
                                        <span className={`text-xs font-medium uppercase ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>{dayName}</span>
                                        <span className="text-2xl font-bold">{dayNum}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Filtered Schedule List */}
                    <div>
                        <div className="space-y-4">
                            {(() => {
                                // Filter by Selected Date
                                const filteredMeds = patient?.medicines?.filter(m => m.day === selectedDate) || [];

                                if (filteredMeds.length === 0) {
                                    return (
                                        <div className="text-center py-12 flex flex-col items-center justify-center bg-white rounded-3xl border border-dashed border-slate-200">
                                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                                                <Calendar className="w-8 h-8" />
                                            </div>
                                            <p className="text-slate-500 font-medium">No medicines on this day.</p>
                                        </div>
                                    );
                                }

                                return (
                                    <div className="animate-in fade-in zoom-in-95 duration-300">
                                        <h4 className="text-slate-500 font-medium mb-4 flex items-center justify-center gap-2 text-sm text-center">
                                            <Calendar className="w-4 h-4" />
                                            Schedule for {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                                        </h4>
                                        <div className="space-y-3">
                                            {filteredMeds.sort((a, b) => a.time.localeCompare(b.time)).map((med, idx) => (
                                                <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 hover:shadow-md transition-all">
                                                    <div className="flex items-center gap-4">
                                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${med.status === 'taken' ? 'bg-green-100 text-green-600' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600'}`}>
                                                            <Pill className="w-7 h-7" />
                                                        </div>
                                                        <div>
                                                            <h4 className={`font-bold text-lg ${med.status === 'taken' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{med.name}</h4>
                                                            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium mt-1">
                                                                <span className="bg-slate-100 px-2 py-0.5 rounded-md text-xs font-bold text-slate-600">{med.time}</span>
                                                                <span>{med.dose}</span>
                                                                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                                                <span className={med.instruction === 'Before Meal' ? 'text-orange-500' : 'text-blue-500'}>{med.instruction || 'Anytime'}</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {med.status === 'taken' ? (
                                                        <button
                                                            onClick={() => patient && markDose(patient._id, med.name, med.day, 'pending')}
                                                            className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide border border-green-100 hover:bg-green-100 transition-colors"
                                                            title="Tap to mark as not taken"
                                                        >
                                                            Taken
                                                        </button>
                                                    ) : (
                                                        <Button
                                                            onClick={() => patient && markDose(patient._id, med.name, med.day, 'taken')}
                                                            className="h-10 w-10 rounded-full p-0 bg-slate-100 text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-none"
                                                            title="Mark as taken"
                                                        >
                                                            <Pill className="w-5 h-5" />
                                                        </Button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })()}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
