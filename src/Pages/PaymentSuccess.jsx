import React, { useEffect } from "react";
import { Link } from "react-router";
import { usecart } from "../hooks/CartContext";

function PaymentSuccess() {
  const { clearCart } = usecart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="max-w-xl mx-auto px-6 py-20 text-center">
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-green-700 mb-3">
          Payment Successful!
        </h1>
        <p className="text-gray-700 mb-6">
          Thank you for your purchase. Your Stripe payment has been completed.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/shop"
            className="bg-purple-700 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-purple-800"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="border border-gray-300 px-6 py-2.5 rounded-lg font-medium hover:bg-gray-100"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentSuccess;
