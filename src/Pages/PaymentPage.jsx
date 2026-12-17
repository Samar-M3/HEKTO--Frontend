import React, { useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import { usecart } from "../hooks/CartContext";
import SmartImage from "../Components/SmartImage";
import { startStripeCheckout } from "../utility/stripeCheckout";

function PaymentPage() {
  const { cart } = usecart();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0
  );

  const handlePayWithStripe = async () => {
    setIsProcessing(true);
    try {
      await startStripeCheckout(cart);
    } catch (err) {
      toast.error(err.message || "Payment failed to initialize.");
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Payment</h1>
        <p className="text-gray-600 mb-6">
          Your cart is empty. Add products to your cart before proceeding to payment.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/shop"
            className="bg-pink-500 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-pink-600"
          >
            Continue Shopping
          </Link>
          <Link
            to="/mycart"
            className="border border-gray-300 px-6 py-2.5 rounded-lg font-medium hover:bg-gray-100"
          >
            View Cart
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Payment &amp; Checkout</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Order Items</h2>
          <div className="divide-y">
            {cart.map((item) => {
              const price = Number(item.price);
              return (
                <div key={item._id} className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-4">
                    <SmartImage
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 object-cover rounded"
                      width={64}
                      height={64}
                      crop="fill"
                    />
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity} × Rs. {price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold">
                    Rs. {(price * item.quantity).toFixed(2)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gray-50 border rounded-xl p-6 h-fit shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="flex justify-between text-gray-600 mb-2">
            <span>Items ({cart.reduce((sum, i) => sum + i.quantity, 0)})</span>
            <span>Rs. {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-3 mt-3">
            <span>Total</span>
            <span>Rs. {subtotal.toFixed(2)}</span>
          </div>

          <button
            onClick={handlePayWithStripe}
            disabled={isProcessing}
            className="w-full mt-6 bg-purple-700 text-white py-3 rounded-lg font-semibold hover:bg-purple-800 disabled:opacity-60 cursor-pointer"
          >
            {isProcessing ? "Redirecting to Stripe..." : "Pay with Stripe"}
          </button>

          <Link
            to="/mycart"
            className="block text-center text-sm text-gray-600 hover:underline mt-4"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
