// middlewares/auth.js

export const requireAuth = (req, res, next) => {
    if (req.session && req.session.user) {
        return next(); // 憑證有效，放行通關
    }

    // ❌ 憑證無效，不重導向網頁，而是精準噴回 HTTP 401 訊號
    console.log('🔒 [安全哨兵] 攔截到未授權的非法 API 存取！');
    return res.status(401).json({
        success: false,
        message: '⚠️ 【拒絕存取】憑證無效或尚未登入，請先登入！'
    });
};