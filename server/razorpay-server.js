const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const Razorpay = require("razorpay");

const app = express();
app.use(cors());
app.use(express.json());

const KEY_ID = process.env.RAZORPAY_KEY_ID || "";
const KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "";

if (!KEY_ID || !KEY_SECRET) {
  console.warn("WARNING: Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET environment variables.");
}

const razorpay = new Razorpay({ key_id: KEY_ID, key_secret: KEY_SECRET });

const PACK_PRICES_INR = {
  coins10k: 50,
  vip_pass: 99,
  food_biryani: 29,
  cloth_royal: 49,
  cloth_cyber: 49,
  cloth_frost: 49,
  cloth_agni: 49
};

app.post("/api/razorpay/create-order", async (req, res) => {
  try {
    const { packId, amountInr } = req.body || {};
    const price = PACK_PRICES_INR[packId] || Number(amountInr) || 99;
    const order = await razorpay.orders.create({
      amount: Math.round(price * 100),
      currency: "INR",
      receipt: `afterfall_${packId || "vip"}_${Date.now()}`
    });
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: KEY_ID
    });
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to create order" });
  }
});

app.post("/api/razorpay/verify-payment", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ verified: false, error: "Missing payment fields" });
  }
  const expected = crypto
    .createHmac("sha256", KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const verified = expected === razorpay_signature;
  if (!verified) {
    return res.status(400).json({ verified: false, error: "Invalid signature" });
  }
  return res.json({ verified: true, paymentId: razorpay_payment_id });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Afterfall Razorpay server listening on port ${PORT}`));
