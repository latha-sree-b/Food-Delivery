import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import { stripe } from "../config/stripe.js";

// PLACE ORDER
const placeOrder = async (req, res) => {
  try {
    const frontend_url = process.env.FRONTEND_URL;

    // 1. Save order in DB
    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
      payment: false,
    });

    await newOrder.save();

    // 2. Clear cart
    await userModel.findByIdAndUpdate(req.body.userId, {
      cartData: {},
    });

    // 3. Stripe line items
    const line_items = req.body.items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    // Delivery charge
    line_items.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: 200,
      },
      quantity: 1,
    });

    // 4. Create Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items,

      success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
    });

    res.json({
      success: true,
      session_url: session.url,
    });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Payment Error" });
  }
};

// VERIFY ORDER
const verifyOrder = async (req, res) => {
  try {
    const { orderId, success } = req.body;

    if (success === "true") {
      await orderModel.findByIdAndUpdate(orderId, {
        payment: true,
      });

      res.json({ success: true, message: "Payment Success" });
    } else {
      await orderModel.findByIdAndDelete(orderId);

      res.json({ success: false, message: "Payment Failed" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// USER ORDERS
const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({
      userId: req.body.userId,
    });

    res.json({ success: true, data: orders });
  } catch (error) {
    res.json({ success: false, message: "Error" });
  }
};

// ADMIN - LIST ORDERS
const listOrders = async (req, res) => {
  try {
    const user = await userModel.findById(req.body.userId);

    if (user.role !== "admin") {
      return res.json({ success: false, message: "Not Admin" });
    }

    const orders = await orderModel.find({});
    res.json({ success: true, data: orders });

  } catch (error) {
    res.json({ success: false, message: "Error" });
  }
};

// UPDATE STATUS
const updateStatus = async (req, res) => {
  try {
    const user = await userModel.findById(req.body.userId);

    if (user.role !== "admin") {
      return res.json({ success: false, message: "Not Admin" });
    }

    await orderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });

    res.json({ success: true, message: "Updated" });

  } catch (error) {
    res.json({ success: false, message: "Error" });
  }
};

export {
  placeOrder,
  verifyOrder,
  userOrders,
  listOrders,
  updateStatus,
};