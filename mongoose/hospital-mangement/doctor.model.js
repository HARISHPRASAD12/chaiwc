import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    salary: {
        type: String,
        required: true,
    },
    qualification: {
        type: String,
        required: true
    },
    exprieneInYears: {
        type: Number,
        default: 0
    },
    worksInOtherHospitals: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "hospital"
        }
    ]
}, { timestamps: true });

export const Doctor = mongoose.model('doctor', doctorSchema);