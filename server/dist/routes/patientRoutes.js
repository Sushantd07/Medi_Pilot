"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Patient_1 = __importDefault(require("../models/Patient"));
const router = express_1.default.Router();
// Helper to find patient by ID or Name
const findPatient = (idOrName) => __awaiter(void 0, void 0, void 0, function* () {
    if (idOrName.match(/^[0-9a-fA-F]{24}$/)) {
        return yield Patient_1.default.findById(idOrName);
    }
    else {
        // Case insensitive search by name
        return yield Patient_1.default.findOne({ name: { $regex: new RegExp(`^${idOrName}$`, 'i') } });
    }
});
// Create Patient (or Mock)
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const patient = new Patient_1.default(req.body);
        yield patient.save();
        res.status(201).json(patient);
    }
    catch (err) {
        console.error('Error creating patient:', err);
        res.status(500).json({ error: 'Failed to create patient', details: String(err) });
    }
}));
// Get Patient Dashboard
router.get('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const patient = yield findPatient(req.params.id);
        if (!patient)
            return res.status(404).json({ error: 'Patient not found' });
        res.json(patient);
    }
    catch (err) {
        console.error(`Error fetching patient ${req.params.id}:`, err);
        res.status(500).json({ error: 'Server error', details: String(err) });
    }
}));
// Log Dose (Taken/Missed)
router.put('/:id/meds', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { medicineName, day, status } = req.body;
    try {
        const patient = yield findPatient(req.params.id);
        if (!patient)
            return res.status(404).json({ error: 'Patient not found' });
        const med = patient.medicines.find(m => m.name === medicineName && m.day === day && m.status === 'pending');
        // If not found pending, maybe find any matching that day?
        const targetMed = patient.medicines.find(m => m.name === medicineName && m.day === day);
        if (targetMed) {
            targetMed.status = status;
            // Recalculate Adherence Score
            const total = patient.medicines.length;
            const taken = patient.medicines.filter(m => m.status === 'taken').length;
            patient.adherenceScore = Math.round((taken / total) * 100) || 0;
            yield patient.save();
            res.json(patient);
        }
        else {
            res.status(404).json({ error: 'Medicine not found for this day' });
        }
    }
    catch (err) {
        console.error('Error updating meds:', err);
        res.status(500).json({ error: 'Update failed', details: String(err) });
    }
}));
// Adherence History (Simple aggregation)
router.get('/:id/history', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const patient = yield findPatient(req.params.id);
        if (!patient)
            return res.status(404).json({ error: 'Patient not found' });
        res.json(patient.medicines);
    }
    catch (err) {
        console.error('Error fetching history:', err);
        res.status(500).json({ error: 'Server error', details: String(err) });
    }
}));
// WhatsApp Chat Simulator
router.post('/:id/chat', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { message } = req.body; // e.g., "Taken"
    try {
        const patient = yield findPatient(req.params.id);
        if (!patient)
            return res.status(404).json({ error: 'Patient not found' });
        let botReply = "I didn't understand that.";
        if (message.toLowerCase().includes('taken')) {
            botReply = "Great job! I've updated your adherence score.";
        }
        else if (message.toLowerCase().includes('missed')) {
            botReply = "Oh no! Try to take it as soon as possible.";
        }
        res.json({ reply: botReply, timestamp: new Date() });
    }
    catch (err) {
        console.error('Error in chat:', err);
        res.status(500).json({ error: 'Server error', details: String(err) });
    }
}));
exports.default = router;
