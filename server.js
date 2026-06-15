const path = require('path');
console.log("Current Directory:", __dirname);
console.log("Checking for file:", path.join(__dirname, 'models', 'User.js'));
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// استدعاء الـ Models والميدل وير الأساسية
const User = require("./models/User");
const Order = require("./models/Order");
const protect = require("./middleware/authMiddleware");

// استدعاء الـ Routes المنفصلة
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

// الإعدادات والاتصال بقاعدة البيانات
dotenv.config();
connectDB();

// إنشاء الـ app
const app = express();

// تفعيل الـ CORS والميدل وير بشكل حاسم
app.use(cors());
app.use(express.json());

// ------------------ [ الـ Routes الأساسية ] ------------------

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("CUVA API Running Successfully");
});

// ------------------ [ الـ Routes بتاعة الأوردرات والأدمن ] ------------------

// 1. عمل أوردر جديد (للمستخدمين)
app.post("/api/orders", protect, async (req, res) => {
  try {
    const { items, shippingAddress, totalPrice } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    const newOrder = await Order.create({
      user: req.user.id, 
      items,
      shippingAddress,
      totalPrice
    });

    res.status(201).json({ message: "Order placed successfully! 🚀", order: newOrder });
  } catch (error) {
    console.error("🔥 ORDER CREATION ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

// 2. جلب جميع الأوردرات (خاص بالأدمن فقط)
app.get("/api/orders/admin", protect, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: "Access denied. Admins only!" });
    }

    const orders = await Order.find().populate("user", "name email");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. تحديث حالة الأوردر (خاص بالأدمن فقط)
app.put("/api/orders/:id/status", protect, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: "Access denied. Admins only!" });
    }

    const { status } = req.body;
    
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    res.json({ message: "Order status updated successfully! 📦", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -----------------------------------------------------------

// إجبار السيرفر على بورت 5000 الثابت والمستقر للمشروع (في آخر الملف دايماً 🔥)
const PORT = 5000; 

app.listen(PORT, () => {
  console.log(`🚀 CUVA Server is officially running on port ${PORT}`);
});