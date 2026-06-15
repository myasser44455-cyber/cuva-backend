const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// 1. دالة إنشاء حساب جديد
exports.register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      phone, 
      password: hashedPassword,
    });

    res.json(user);
  } catch (error) {
    console.error("🔥 ACTUAL REGISTER ERROR:", error); 
    res.status(500).json({ message: error.message });
  }
};

// 2. دالة تسجيل الدخول
exports.login = async (req, res) => {
  try { 
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email" });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // التوكن هنا بيحمل الـ id
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. دالة جلب بيانات المستخدم الحالي (تم التعديل هنا لتقرأ الميدل وير صح 🔥)
exports.getMe = async (req, res) => {
  try {
    // التأكد من قراءة req.user.id المفكوك من الـ Token
    const user = await User.findById(req.user.id).select("-password");
    
    if (!user) {
      return res.status(404).json({ message: "User not found in database" });
    }
    res.json(user);
  } catch (error) {
    console.error("🔥 GET ME ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// 4. دالة تحديث بيانات المستخدم الحالي
exports.updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.name || user.name;
    user.phone = req.body.phone || user.phone;
    
    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      isAdmin: updatedUser.isAdmin,
    });
  } catch (error) {
    console.error("🔥 UPDATE PROFILE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};