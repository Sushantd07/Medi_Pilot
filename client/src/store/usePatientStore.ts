import { create } from 'zustand';

// Mock Data
const MOCK_PATIENT: Patient = {
    _id: 'dummy_id_123',
    name: 'Ramesh Gupta',
    age: 65,
    conditions: ['Type 2 Diabetes', 'Hypertension'],
    phone: '+91 98765 43210',
    adherenceScore: 85,
    medicines: [
        {
            _id: 'med1', name: 'Metformin', dose: '500mg', time: '08:00', status: 'taken',
            day: '2025-12-25', frequency: '2x/Day', instruction: 'After Meal'
        },
        {
            _id: 'med2', name: 'Telmisartan', dose: '40mg', time: '09:00', status: 'pending',
            day: '2025-12-25', frequency: '1x/Day', instruction: 'Before Meal'
        },
        {
            _id: 'med3', name: 'Atorvastatin', dose: '10mg', time: '21:00', status: 'pending',
            day: '2025-12-25', frequency: '1x/Day', instruction: 'After Dinner'
        }
    ]
};

export interface Medicine {
    _id?: string;
    name: string;
    dose: string;
    time: string;
    status: 'pending' | 'taken' | 'missed';
    day: string;
    frequency?: string;
    instruction?: string;
}

export interface Patient {
    _id: string;
    name: string;
    age: number;
    conditions: string[];
    phone: string;
    medicines: Medicine[];
    adherenceScore: number;
}

interface PatientState {
    patient: Patient | null;
    loading: boolean;
    error: string | null;
    fetchPatient: (idOrName: string) => Promise<void>;
    markDose: (patientId: string, medicineName: string, day: string, status: 'taken' | 'missed' | 'pending') => Promise<void>;
    addMedicine: (patientId: string, medicine: Omit<Medicine, '_id' | 'status' | 'day'>) => Promise<void>;
    sendChatMessage: (patientId: string, message: string) => Promise<string>;
}

export const usePatientStore = create<PatientState>((set, get) => ({
    patient: null,
    loading: false,
    error: null,

    fetchPatient: async () => {
        set({ loading: true });
        // Simulate network delay
        setTimeout(() => {
            set({ patient: MOCK_PATIENT, loading: false });
        }, 800);
    },

    markDose: async (_pId, medicineName, day, status) => {
        const { patient } = get();
        if (!patient) return;

        const updatedMeds = patient.medicines.map(med =>
            (med.name === medicineName && med.day === day) ? { ...med, status } : med
        );

        // Simple adherence calc: taken / total
        const taken = updatedMeds.filter(m => m.status === 'taken').length;
        const total = updatedMeds.length;
        const newScore = total > 0 ? (taken / total) * 100 : 0;

        set({
            patient: {
                ...patient,
                medicines: updatedMeds,
                adherenceScore: newScore
            }
        });
    },

    addMedicine: async (_pId, medicine) => {
        const { patient } = get();
        if (!patient) return;

        // Simulate 7-day schedule generation locally
        const newMeds: Medicine[] = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            const dateStr = date.toISOString().split('T')[0];

            newMeds.push({
                ...medicine,
                _id: Math.random().toString(36).substr(2, 9),
                day: dateStr,
                status: 'pending'
            });
        }

        set({
            patient: {
                ...patient,
                medicines: [...patient.medicines, ...newMeds]
            }
        });
    },

    sendChatMessage: async (_pId, _message) => {
        // Mock AI response
        return "This is a mock response. In the full version, I would analyze your medical report.";
    }
}));
