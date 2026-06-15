// config/config.js
import 'dotenv/config';

const { DB_USER, DB_PASSWORD, DB_HOST, DB_NAME, SESSION_SECRET, PORT } = process.env;
const dbName = DB_NAME || 'accounts_auth_db';

// 三元運算子智慧判定：有填雲端憑證就走雲端安全網址，沒填則自動退回本地端模式
const mongoURI = DB_USER && DB_PASSWORD && DB_HOST
    ? `mongodb+srv://${DB_USER}:${DB_PASSWORD}@${DB_HOST}/${dbName}?retryWrites=true&w=majority`
    : `mongodb://127.0.0.1:27017/${dbName}`;

export default {
    DB_URI: mongoURI,
    PORT: PORT || 3000,
    SESSION_SECRET: SESSION_SECRET || 'IndustrialFallbackKey2026'
};