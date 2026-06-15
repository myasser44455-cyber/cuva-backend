const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. تشييك هل الهيدر موجود وبيبدأ بـ Bearer فعلاً؟
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided or invalid format" });
  }

  try {
    // 2. قص كلمة "Bearer " وأخذ التوكن الصافي فقط (اللي بعد المسافة) 🔥
    const token = authHeader.split(" ")[1];

    // 3. فك التوكن الصافي
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    
    // 4. تخزين بيانات اليوزر المفكوكة عشان الـ Controllers تشوفها
    req.user = verified;

    next(); // عدي للخطوة اللي بعدها بأمان
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};