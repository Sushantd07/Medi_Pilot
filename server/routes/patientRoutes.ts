import express from 'express';
import Patient from '../models/Patient';

const router = express.Router();

// Helper to find patient by ID or Name
const findPatient = async (idOrName: string) => {
    if (idOrName.match(/^[0-9a-fA-F]{24}$/)) {
        return await Patient.findById(idOrName);
    } else {
        // Case insensitive search by name
        return await Patient.findOne({ name: { $regex: new RegExp(`^${idOrName}$`, 'i') } });
    }
};

// Create Patient (or Mock)
router.post('/', async (req, res) => {
    try {
        const patient = new Patient(req.body);
        await patient.save();
        res.status(201).json(patient);
    } catch (err) {
        console.error('Error creating patient:', err);
        res.status(500).json({ error: 'Failed to create patient', details: String(err) });
    }
});

// Get Patient Dashboard
router.get('/:id', async (req, res) => {
    try {
        const patient = await findPatient(req.params.id);
        if (!patient) return res.status(404).json({ error: 'Patient not found' });
        res.json(patient);
    } catch (err) {
        console.error(`Error fetching patient ${req.params.id}:`, err);
        res.status(500).json({ error: 'Server error', details: String(err) });
    }
});

// Add Medicine
router.post('/:id/medicines', async (req, res) => {
    try {
        const patient = await findPatient(req.params.id);
        if (!patient) return res.status(404).json({ error: 'Patient not found' });

        const { name, dose, time, frequency, instruction } = req.body;

        // Generate for the next 7 days to simulate a real schedule
        const newMeds = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            const dateStr = date.toISOString().split('T')[0];

            newMeds.push({
                name, dose, time, frequency, instruction,
                day: dateStr,
                status: 'pending' as const
            });
        }

        patient.medicines.push(...(newMeds as any)); // Type cast for simplicity, schema handles it
        await patient.save();

        res.status(201).json(patient);
    } catch (err) {
        console.error('Error adding medicine:', err);
        res.status(500).json({ error: 'Failed to add medicine', details: String(err) });
    }
});

// Log Dose (Taken/Missed)
router.put('/:id/meds', async (req, res) => {
    const { medicineName, day, status } = req.body;
    try {
        const patient = await findPatient(req.params.id);
        if (!patient) return res.status(404).json({ error: 'Patient not found' });

        const med = patient.medicines.find(m => m.name === medicineName && m.day === day && m.status === 'pending');
        // If not found pending, maybe find any matching that day?
        const targetMed = patient.medicines.find(m => m.name === medicineName && m.day === day);

        if (targetMed) {
            targetMed.status = status;

            // Recalculate Adherence Score
            const total = patient.medicines.length;
            const taken = patient.medicines.filter(m => m.status === 'taken').length;
            patient.adherenceScore = Math.round((taken / total) * 100) || 0;

            await patient.save();
            res.json(patient);
        } else {
            res.status(404).json({ error: 'Medicine not found for this day' });
        }
    } catch (err) {
        console.error('Error updating meds:', err);
        res.status(500).json({ error: 'Update failed', details: String(err) });
    }
});

// Adherence History (Simple aggregation)
router.get('/:id/history', async (req, res) => {
    try {
        const patient = await findPatient(req.params.id);
        if (!patient) return res.status(404).json({ error: 'Patient not found' });
        res.json(patient.medicines);
    } catch (err) {
        console.error('Error fetching history:', err);
        res.status(500).json({ error: 'Server error', details: String(err) });
    }
});

// WhatsApp Chat Simulator
router.post('/:id/chat', async (req, res) => {
    const { message } = req.body; // e.g., "Taken"
    try {
        const patient = await findPatient(req.params.id);
        if (!patient) return res.status(404).json({ error: 'Patient not found' });

        let botReply = "I didn't understand that.";
        if (message.toLowerCase().includes('taken')) {
            botReply = "Great job! I've updated your adherence score.";
        } else if (message.toLowerCase().includes('missed')) {
            botReply = "Oh no! Try to take it as soon as possible.";
        }

        res.json({ reply: botReply, timestamp: new Date() });
    } catch (err) {
        console.error('Error in chat:', err);
        res.status(500).json({ error: 'Server error', details: String(err) });
    }
});

export default router;
