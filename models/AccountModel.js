// models/AccountModel.js
import mongoose from 'mongoose';

const AccountSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true }, // 關聯綁定機制
    title: { type: String, required: true },    
    time: { type: String, required: true },     
    type: { type: Number, required: true },     // 1 收入，-1 支出
    amount: { type: Number, required: true },   
    remarks: { type: String }                   
}, { timestamps: true });

export default mongoose.model('accounts', AccountSchema);