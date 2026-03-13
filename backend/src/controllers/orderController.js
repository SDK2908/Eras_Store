import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";

export async function createOrder(req, res) {
  try {
    const { shippingInfo } = req.body;

    if (
      !shippingInfo ||
      !shippingInfo.phone ||
      !shippingInfo.address ||
      !shippingInfo.address.street ||
      !shippingInfo.address.city ||
      !shippingInfo.address.state ||
      !shippingInfo.address.pincode ||
      !shippingInfo.address.country
    ) {
      return res
        .status(400)
        .json({ message: "Complete shipping details required" });
    }

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart || cart.cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalPrice = 0;
    const orderItems = [];

    for (const item of cart.cartItems) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Not enough stock for ${product.name}`,
        });
      }

      totalPrice += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
      });

      await Product.findByIdAndUpdate(
        product._id,
        { $inc: { stock: -item.quantity } },
        { returnDocument: "after" }
      );
    }

    const newOrder = new Order({
      user: req.user._id,
      orderItems,
      totalPrice,
      shippingInfo,
    });

    const savedOrder = await newOrder.save();

    await Cart.findOneAndUpdate(
      { user: req.user._id },
      { cartItems: [] },
      { returnDocument: "after" }
    );

    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getMyOrders(req, res) {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("orderItems.product", "name price image")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getAllOrders(req, res) {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("orderItems.product", "name price")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function payOrder(req, res) {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.paymentStatus = "paid";
    order.paidAt = new Date();

    const updatedOrder = await order.save();

    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function updateOrderStatus(req, res) {
  try {
    const { status } = req.body;

    if (!["pending", "shipped", "delivered"].includes(status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;

    const updatedOrder = await order.save();

    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}