// app.js
import express from 'express';
import config from './config/config.js';
import { connectDB } from './db/db.js';
import { initSessionMiddleware } from './middlewares/session.js';
import { requireAuth } from './middlewares/auth.js';

import authRouter from './routes/auth.js';
import accountRouter from './routes/account.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public')); 

async function bootServer() {
    await connectDB();
    app.use(initSessionMiddleware());

    // 集中掛載 API 端點
    app.use('/api/auth', authRouter);            
    app.use('/api/accounts', requireAuth, accountRouter); 

    app.listen(config.PORT, () => {
        console.log(`====================================================`);
        console.log(`🚀 RESTful 記帳安全系統在 http://localhost:${config.PORT} 正式開張！`);
        console.log(`🔒 密碼採用 bcrypt 高級雜湊防禦，資料庫資料安全穩固。`);
        console.log(`====================================================`);
    });
}

bootServer();