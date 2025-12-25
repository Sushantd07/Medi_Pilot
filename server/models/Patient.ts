import mongoose, { Schema, Document } from 'mongoose';

export interface IMedicine {
  name: string;
  dose: string;
  time: string;
  status: 'pending' | 'taken' | 'missed';
  day: string; // YYYY-MM-DD
  frequency?: string;
  instruction?: 'Before Meal' | 'After Meal' | 'Anytime';
}

export interface IPatient extends Document {
  name: string;
  age: number;
  conditions: string[];
  phone: string;
  medicines: IMedicine[];
  adherenceScore: number;
  createdAt: Date;
}

const MedicineSchema: Schema = new Schema({
  name: { type: String, required: true },
  dose: { type: String, required: true },
  time: { type: String, required: true },
  status: { type: String, enum: ['pending', 'taken', 'missed'], default: 'pending' },
  day: { type: String, required: true },
  frequency: { type: String, default: '1x/Day' },
  instruction: { type: String, enum: ['Before Meal', 'After Meal', 'Anytime'], default: 'Anytime' }
});

const PatientSchema: Schema = new Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  conditions: [{ type: String }],
  phone: { type: String },
  medicines: [MedicineSchema],
  adherenceScore: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IPatient>('Patient', PatientSchema);
