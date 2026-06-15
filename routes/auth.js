// routes/auth.js
import express from 'express';
import bcrypt from 'bcrypt';
import UserModel from '../models/UserModel.js';

const router = express.Router();
const SALT_ROUNDS = 10; // bcrypt 鹽雜湊演算法的計算複雜度係數

// 1. 會員註冊 (POST /api/auth/register)
router.post('/register', async (req, res) => {
    try {
        const { username, password, email } = req.body;

        if (!username || !password || !email) {
            return res.status(400).json({ success: false, message: '所有欄位皆為必填' });
        }

        const existingUser = await UserModel.findOne({ username });
        if (existingUser) {
            return res.status(409).json({ success: false, message: '⚠️ 該帳號已被佔用' });
        }

        // 🔥【資安核心優化】：異步加鹽雜湊密碼，將明文徹底銷毀後再寫入資料庫
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        await UserModel.create({ 
            username, 
            password: hashedPassword, // 存入單向不可逆的密碼雜湊值
            email 
        });
        
        return res.status(201).json({ success: true, message: '🎉 註冊成功！請前往登入' });
    } catch (err) {
        console.error('註冊錯誤：', err.message);
        return res.status(500).json({ success: false, message: '伺服器內部錯誤' });
    }
});

// 2. 會員登入 (POST /api/auth/login)
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // 由於資料庫內存的是密碼雜湊值，我們必須先以 username 撈出用戶實體
        const user = await UserModel.findOne({ username });
        if (!user) {
            return res.status(401).json({ success: false, message: '❌ 帳號或密碼錯誤！' });
        }

        // 🔥【資安核心優化】：利用 bcrypt.compare() 將前端傳入的明文與資料庫的雜湊值安全比對
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(401).json({ success: false, message: '❌ 帳號或密碼錯誤！' });
        }

        // 驗證完全通過，核發 Session 持久化房卡
        req.session.user = {
            id: user._id,
            username: user.username
        };

        return res.status(200).json({ 
            success: true, 
            message: '🎉 登入成功！',
            user: { username: user.username }
        });
    } catch (err) {
        return res.status(500).json({ success: false, message: '伺服器內部錯誤' });
    }
});

// 3. 安全登出 (POST /api/auth/logout)
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ success: false, message: '登出失敗' });
        res.clearCookie('sid');
        return res.status(200).json({ success: true, message: '🔒 已安全登出' });
    });
});

export default router;