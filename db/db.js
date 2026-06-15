// db/db.js
import mongoose from 'mongoose';
import config from '../config/config.js';

export const connectDB = async () => {
    try {
        mongoose.set('strictQuery', true); 

        if (config.DB_URI.includes('srv')) {
            console.log('☁️  [資料庫引擎] 偵測到雲端憑證，正在開通雲端安全連線管道...');
        } else {
            console.log('💻 [資料庫引擎] 未偵測到雲端憑證，正在開通【本地端 Local】免密碼連線...');
        }

        await mongoose.connect(config.DB_URI);
        console.log('🎉 [系統] MongoDB 資料庫安全連線成功！');
    } catch (err) {
        console.error('🚨 [嚴重錯誤] 資料庫連線初始化失敗，伺服器拒絕裸奔開機！');
        console.error('❌ 失敗原因：', err.message);
        process.exit(1); 
    }
};