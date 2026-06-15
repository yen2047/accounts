// routes/account.js
import express from 'express';
import AccountModel from '../models/AccountModel.js';

const router = express.Router();

// 1. 取得專屬帳目清單 (GET /api/accounts)
router.get('/', async (req, res) => {
    try {
        const dataList = await AccountModel.find({ userId: req.session.user.id }).sort({ time: -1 });
        return res.status(200).json({ 
            success: true, 
            username: req.session.user.username,
            data: dataList 
        });
    } catch (err) {
        return res.status(500).json({ success: false, message: '讀取數據異常' });
    }
});

// 2. 新增單筆帳目 (POST /api/accounts)
router.post('/', async (req, res) => {
    try {
        const { title, time, type, amount, remarks } = req.body;
        
        if (!title || !time || !type || !amount) {
            return res.status(400).json({ success: false, message: '缺少必填欄位' });
        }

        const newRecord = await AccountModel.create({
            userId: req.session.user.id, 
            title,
            time,
            type: Number(type),
            amount: Number(amount),
            remarks
        });
        return res.status(201).json({ success: true, message: '帳目儲存成功', data: newRecord });
    } catch (err) {
        return res.status(500).json({ success: false, message: '新增失敗' });
    }
});

// 3. 刪除單筆帳目 (DELETE /api/accounts/:id)
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deletedItem = await AccountModel.findOneAndDelete({ _id: id, userId: req.session.user.id });
        
        if (!deletedItem) return res.status(404).json({ success: false, message: '項目不存在或權限不足' });
        return res.status(200).json({ success: true, message: '移除成功' });
    } catch (err) {
        return res.status(500).json({ success: false, message: '刪除失敗' });
    }
});

export default router;