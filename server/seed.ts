import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Patient from './models/Patient';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/medipilot';

const mockPatients = [
    {
        name: "Ramesh Sharma",
        age: 62,
        conditions: ["Diabetes", "BP"],
        phone: "+919876543210",
        medicines: [
            { name: "Gluconorm 500mg", time: "08:00", dose: "1 tab", status: "pending", day: "2025-12-25" },
            { name: "Amlong 5mg", time: "21:00", dose: "1 tab", status: "taken", day: "2025-12-25" }
        ],
        adherenceScore: 78
    },
    {
        name: "Shanti Devi",
        age: 58,
        conditions: ["Thyroid"],
        phone: "+919876543211",
        medicines: [
            { name: "Thyronorm 50mcg", time: "06:00", dose: "1 tab", status: "pending", day: "2025-12-25" }
        ],
        adherenceScore: 90
    }
];

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log('Connected to DB for seeding...');
        await Patient.deleteMany({});
        await Patient.insertMany(mockPatients);
        console.log('✅ Mock data seeded!');
        process.exit(0);
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
