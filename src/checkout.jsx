import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

// ← INSERT your publishable key here
const stripePromise = loadStripe("pk_test_51SEWUhJ3makhj0JkbXAwz2ew5c0pdYpAJY2vwVsKmHf8O2KD7HbEz5LqA2bregldAAUGIaeEZjxyyqMm39JVjV5G002FZB79pO");

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Payment method created! ID: " + paymentMethod.id);
      // Here you would call your backend to create the actual payment
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-md shadow-md max-w-md mx-auto text-center">
      <h2 className="text-2xl font-['Playfair_Display'] mb-4">Checkout</h2>
      <p className="mb-6">Enter your card information below:</p>
      <div className="mb-6 border p-4 rounded-md">
        <CardElement />
      </div>
      <button
        type="submit"
        className="px-6 py-3 rounded-md bg-[#1f8a5a] text-white font-semibold hover:bg-[#6b4f36] transition-all"
      >
        Pay $69
      </button>
    </form>
  );
}

export default function Checkout() {
  return (
    <Elements stripe={stripePromise}>
      <div className="min-h-screen bg-[#f6eee3] flex items-center justify-center py-20">
        <CheckoutForm />
      </div>
    </Elements>
  );
}
