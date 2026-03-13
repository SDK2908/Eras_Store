import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

//ADD TO CART

export async function addToCart(req, res) {
  try {
    const { productId, quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        message: "Quantity must be greater than 0",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        message: "Not enough stock available",
      });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({
        user: req.user._id,
        cartItems: [{ product: productId, quantity }],
      });
    } else {
      const itemIndex = cart.cartItems.findIndex(
        (item) => item.product.toString() === productId
      );

      if (itemIndex > -1) {
        const newQty =
          cart.cartItems[itemIndex].quantity + quantity;

        if (newQty > product.stock) {
          return res.status(400).json({
            message: "Cannot add more than available stock",
          });
        }

        cart.cartItems[itemIndex].quantity = newQty;
      } else {
        cart.cartItems.push({
          product: productId,
          quantity,
        });
      }
    }

    const savedCart = await cart.save();
    res.status(200).json(savedCart);

  } catch (error) {
    console.error("Error in addToCart", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

//GET MY CART

export async function getMyCart(req, res) {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate("cartItems.product", "name price image stock");

    // If no cart exists, create empty cart
    if (!cart) {
      cart = await Cart.create({
        user: req.user._id,
        cartItems: [],
      });
    }

    res.status(200).json(cart);

  } catch (error) {
    console.error("Error in getMyCart", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

//UPDATE CART ITEM

export async function updateCartItem(req, res) {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    if (quantity < 0) {
      return res.status(400).json({
        message: "Quantity cannot be negative",
      });
    }

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const item = cart.cartItems.find(
      (item) => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: "Item not in cart" });
    }

    if (quantity === 0) {
      // Auto remove if quantity is 0
      cart.cartItems = cart.cartItems.filter(
        (item) => item.product.toString() !== productId
      );
    } else {
      if (quantity > product.stock) {
        return res.status(400).json({
          message: "Not enough stock available",
        });
      }

      item.quantity = quantity;
    }

    const updatedCart = await cart.save();
    res.status(200).json(updatedCart);

  } catch (error) {
    console.error("Error in updateCartItem", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

//REMOVE CART ITEM 

export async function removeCartItem(req, res) {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.cartItems = cart.cartItems.filter(
      (item) => item.product.toString() !== productId
    );

    const updatedCart = await cart.save();

    res.status(200).json(updatedCart);

  } catch (error) {
    console.error("Error in removeCartItem", error);
    res.status(500).json({ message: "Internal server error" });
  }
}