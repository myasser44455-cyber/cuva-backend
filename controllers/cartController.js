const Cart = require("../models/Cart");

exports.addToCart = async (req, res) => {
  try {
    const cart = await Cart.create(req.body);

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.find({ user: req.params.userId }).populate(
      "products.product"
    );

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};