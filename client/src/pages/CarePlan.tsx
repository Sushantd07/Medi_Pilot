import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import DoseVisualizer from '@/components/3d/DoseVisualizer';
import { usePatientStore } from '@/store/usePatientStore';
import { useEffect } from 'react';

export default function CarePlan() {
    const { patient, fetchPatient } = usePatientStore();

    useEffect(() => {
        if (!patient) fetchPatient('ramesh');
    }, []);

    if (!patient) return <div>Loading...</div>;

    return (
        <div className="h-screen flex flex-col bg-gray-50">
            <div className="p-4 bg-white shadow-sm z-10">
                <h1 className="text-xl font-bold">Your Digital Medicine Cabinet</h1>
                <p className="text-sm text-gray-500">Rotate to explore your medicines</p>
            </div>

            <div className="flex-1">
                <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
                    <ambientLight intensity={0.8} />
                    <directionalLight position={[5, 10, 5]} intensity={1} />
                    <DoseVisualizer medicines={patient.medicines} />
                    <OrbitControls minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
                    <gridHelper args={[20, 20, 0xdddddd, 0xeeeeee]} />
                </Canvas>
            </div>

            <div className="p-4 bg-white border-t">
                <h3 className="font-semibold mb-2">Instructions</h3>
                <div className="space-y-2 text-sm text-gray-700">
                    {patient.medicines.map((med, idx) => (
                        <p key={idx}>• <strong>{med.name}:</strong> <span className="text-slate-600">{med.instruction || 'Follow prescription'}</span></p>
                    ))}
                    {patient.medicines.length === 0 && <p className="text-gray-400 italic">No medicines in your plan.</p>}
                </div>
            </div>
        </div>
    );
}
