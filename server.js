// server.js
import express from "express";
import Stripe from "stripe";
import cors from "cors";

const app = express();
const stripe = new Stripe(sk_test_51SEWUhJ3makhj0JkNF5vs5mHZXhuu2dBYNydvp8QDoIJFSVMdzJDUKEblx8OXYbE08zCU6nR9hrnJO1RbfNTskxw00VfdbVQCI); // <-- replace with your key

app.use(cors());
app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Noah Built Course",
            },
            unit_amount: 6900, // $69 in cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(4242, () => console.log("Server running on port 4242"));
