import React from "react";
import { Link } from "react-router";

function PaymentCancel() {
  return (
    <div className="max-w-xl mx-auto px-6 py-20 text-center">
      <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-red-700 mb-3">
          Payment Cancelled
        </h1>
        <p className="text-gray-700 mb-6">
          Your payment was cancelled. Your cart items are still saved if you want to try again.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/payment"
            className="bg-purple-700 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-purple-800"
          >
            Try Payment Again
          </Link>
          <Link
            to="/mycart"
            className="border border-gray-300 px-6 py-2.5 rounded-lg font-medium hover:bg-gray-100"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentCancel;
