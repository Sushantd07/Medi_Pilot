import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { usePatientStore } from '@/store/usePatientStore';
import { useEffect } from 'react';

export default function History() {
    const { patient, fetchPatient } = usePatientStore();

    useEffect(() => {
        if (!patient) fetchPatient('dummy');
    }, [patient, fetchPatient]);


    const currentDay = 25; // Fixed for demo: Dec 25

    return (
        <div className="p-4 bg-gray-50 min-h-screen">
            <h1 className="text-2xl font-bold mb-6">Adherence History</h1>

            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>December 2025</CardTitle>
                </CardHeader>
                <CardContent>
                    {/* Simple Grid Heatmap */}
                    <div className="grid grid-cols-7 gap-2">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d} className="text-center text-xs font-bold text-gray-500">{d}</div>)}

                        {Array.from({ length: 31 }).map((_, i) => {
                            const day = i + 1;

                            // Simple logic: If we have meds for this day and they are taken -> green
                            // For demo simplicity, we'll mark days 1-24 as random good adherence
                            // Day 25 is today.
                            let status = 'future';
                            if (day < currentDay) status = (day % 3 === 0) ? 'partial' : 'perfect'; // Mock pattern
                            if (day === currentDay) status = 'today';
                            if (day > currentDay) status = 'future';

                            // Check actual store data for today (25th)
                            if (day === 25 && patient) {
                                const todaysMeds = patient.medicines.filter(m => m.day === '2025-12-25');
                                const allTaken = todaysMeds.length > 0 && todaysMeds.every(m => m.status === 'taken');
                                if (allTaken) status = 'perfect';
                                else if (todaysMeds.some(m => m.status === 'taken')) status = 'partial';
                                else status = 'today';
                            }

                            let bg = 'bg-gray-100';
                            let text = 'text-gray-400';

                            if (status === 'perfect') { bg = 'bg-green-500'; text = 'text-white'; }
                            if (status === 'partial') { bg = 'bg-yellow-400'; text = 'text-white'; }
                            if (status === 'today') { bg = 'bg-blue-500 ring-2 ring-blue-300'; text = 'text-white'; }

                            return (
                                <div key={i} className={`aspect-square rounded-md flex items-center justify-center text-xs font-bold transition-all ${bg} ${text}`}>
                                    {day}
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex gap-4 mt-4 text-xs">
                        <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded"></div> All Taken</div>
                        <div className="flex items-center gap-1"><div className="w-3 h-3 bg-yellow-400 rounded"></div> Missed Some</div>
                        <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded"></div> Today</div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
