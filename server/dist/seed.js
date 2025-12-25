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
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const Patient_1 = __importDefault(require("./models/Patient"));
dotenv_1.default.config();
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
mongoose_1.default.connect(MONGODB_URI)
    .then(() => __awaiter(void 0, void 0, void 0, function* () {
    console.log('Connected to DB for seeding...');
    yield Patient_1.default.deleteMany({});
    yield Patient_1.default.insertMany(mockPatients);
    console.log('✅ Mock data seeded!');
    process.exit(0);
}))
    .catch(err => {
    console.error(err);
    process.exit(1);
});
