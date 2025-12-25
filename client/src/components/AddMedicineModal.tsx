import { useState } from 'react';
import { X, Plus, Pill, Clock, Calendar, Utensils } from 'lucide-react';
import { Button } from './ui/button';
import { usePatientStore } from '@/store/usePatientStore';

interface AddMedicineModalProps {
    isOpen: boolean;
    onClose: () => void;
    patientId: string;
}

export default function AddMedicineModal({ isOpen, onClose, patientId }: AddMedicineModalProps) {
    const { addMedicine } = usePatientStore();
    const [formData, setFormData] = useState({
        name: '',
        dose: '',
        time: '',
        frequency: '1x/Day',
        instruction: 'After Meal'
    });
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await addMedicine(patientId, formData);
            setLoading(false);
            onClose();
            // Reset form
            setFormData({ name: '', dose: '', time: '', frequency: '1x/Day', instruction: 'After Meal' });
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 flex justify-between items-center text-white">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                            <Plus className="w-5 h-5" />
                        </div>
                        <h2 className="text-xl font-bold">Add Medicine</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">

                    {/* Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                            <Pill className="w-4 h-4 text-blue-500" /> Medicine Name
                        </label>
                        <input
                            required
                            type="text"
                            placeholder="e.g. Metformin"
                            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="flex gap-4">
                        {/* Dose */}
                        <div className="flex-1 space-y-2">
                            <label className="text-sm font-semibold text-slate-600">Dose</label>
                            <input
                                required
                                type="text"
                                placeholder="500mg"
                                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                                value={formData.dose}
                                onChange={(e) => setFormData({ ...formData, dose: e.target.value })}
                            />
                        </div>
                        {/* Time */}
                        <div className="flex-1 space-y-2">
                            <label className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                                <Clock className="w-4 h-4 text-blue-500" /> Time
                            </label>
                            <input
                                required
                                type="time"
                                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="flex gap-4">
                        {/* Frequency */}
                        <div className="flex-1 space-y-2">
                            <label className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-purple-500" /> Frequency
                            </label>
                            <select
                                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none appearance-none"
                                value={formData.frequency}
                                onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                            >
                                <option>1x/Day</option>
                                <option>2x/Day</option>
                                <option>3x/Day</option>
                                <option>Every 8 Hours</option>
                            </select>
                        </div>
                        {/* Instruction */}
                        <div className="flex-1 space-y-2">
                            <label className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                                <Utensils className="w-4 h-4 text-orange-500" /> Instruction
                            </label>
                            <select
                                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none appearance-none"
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
                        disabled={loading}
                        className="w-full h-14 text-lg font-bold rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 mt-4"
                    >
                        {loading ? 'Adding...' : 'Add to Schedule'}
                    </Button>
                </form>
            </div>
        </div>
    );
}
