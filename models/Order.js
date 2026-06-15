const mongoose = require("mongoose");

// 🔥 الخطوة السحرية: استدعاء موديل الـ User هنا مباشرة عشان نضمن تسجيله في الـ Schema
try {
    require("./User"); 
} catch (err) {
    console.log("User model already registered or path differs");
}

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // مربوط هنا صح
    required: true
  },
  items: [
    {
      id: { type: String, required: true },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      size: { type: String, required: true },
      quantity: { type: Number, required: true }
    }
  ],
  shippingAddress: {
    city: { type: String, required: true },
    addressDetails: { type: String, required: true }
  },
  totalPrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    default: "Pending"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);