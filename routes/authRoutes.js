const express = require("express");
const router = express.Router();

// 1. استدعاء كل الدالات في سطر واحد نضيف فوق خالص من الـ controller
const { register, login, getMe, updateUserProfile } = require("../controllers/authController");

// 2. استدعاء ميدل وير الحماية
const protect = require("../middleware/authMiddleware"); 

// 3. مسارات الـ Auth (Routes)
router.post("/register", register);
router.post("/login", login);

// جلب بيانات المستخدم الحالي
router.get("/me", protect, getMe);

// تحديث بيانات المستخدم الحالي (الـ PUT الجديد 🔥)
router.put("/profile", protect, updateUserProfile);

module.exports = router;