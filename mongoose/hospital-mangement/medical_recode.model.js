import mongoose from "mongoose";

const medicalrecodeSchema = new mongoose.Schema({

},{timestamps:true});

export const MedicalRecode = mongoose.model('recode', medicalrecodeSchema);