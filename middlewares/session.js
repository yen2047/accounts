// middlewares/session.js
import session from 'express-session';
import MongoStore from 'connect-mongo';
import mongoose from 'mongoose';
import config from '../config/config.js';

export const initSessionMiddleware = () => {
    return session({
        name: 'sid', 
        secret: config.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
            client: mongoose.connection.getClient(), // 共享 Mongoose 連線池
            collectionName: 'mySessions'
        }),
        cookie: {
            httpOnly: true,        // 鎖死 Cookie，100% 防範前端 XSS 惡意腳本竊取
            secure: false,         
            maxAge: 1000 * 60 * 30  // 時效：30 分鐘
        }
    });
};