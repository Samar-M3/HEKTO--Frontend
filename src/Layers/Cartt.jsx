import React, { useState } from "react";
import { Link } from "react-router";
import { usecart } from "../hooks/CartContext";
import { toast } from "react-toastify";
import SmartImage from "../Components/SmartImage";
import { startStripeCheckout } from "../utility/stripeCheckout";

function Cartt() {
  const { cart, removecart, updateQuantity } = usecart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="flex justify-center items-center h-[60vh] text-2xl font-semibold">
        Your cart is empty 🛒
      </div>
    );
  }

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      await startStripeCheckout(cart);
    } catch (err) {
      toast.error(err.message || "Unable to start Stripe checkout.");
      setIsCheckingOut(false);
    }
  };

  const subtotal = cart.reduce((acc, item) => {
    const price = Number(item.price);
    return acc + price * item.quantity;
  }, 0);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      <div className="grid grid-cols-6 font-semibold border-b pb-3">
        <p className="col-span-2">Product</p>
        <p className="text-center">Price</p>
        <p className="text-center">Quantity</p>
        <p className="text-center">Total</p>
        <p className="text-center">Action</p>
      </div>

      {cart.map((el) => {
        const price = Number(el.price);
        const total = price * el.quantity;

        return (
          <div key={el._id} className="grid grid-cols-6 items-center py-4 border-b">
            <div className="col-span-2 flex gap-4 items-center">
              <SmartImage
                src={el.image}
                alt={el.title}
                className="w-20 h-20 object-cover rounded"
                width={80}
                height={80}
                crop="fill"
              />
              <h2 className="font-semibold">{el.title}</h2>
            </div>

            <p className="text-center">Rs. {price}</p>

            <div className="flex justify-center gap-2">
              <button
                onClick={() =>
                  updateQuantity(el._id, Math.max(1, el.quantity - 1))
                }
                className="px-2 bg-gray-200 rounded"
              >
                -
              </button>

              <span>{el.quantity}</span>

              <button
                onClick={() => updateQuantity(el._id, el.quantity + 1)}
                className="px-2 bg-gray-200 rounded"
              >
                +
              </button>
            </div>
            <p className="text-center font-semibold">
              Rs. {Number(total).toFixed(2)}
            </p>
            <button
              onClick={() => removecart(el._id)}
              className="text-red-500 font-semibold"
            >
              Remove
            </button>
          </div>
        );
      })}

      <div className="flex justify-end mt-6">
        <div className="w-96 bg-gray-100 p-6 rounded-xl">
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>Rs. {Number(subtotal).toFixed(2)}</span>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <Link
              to="/payment"
              className="font-semibold text-sm py-2 px-4 rounded-2xl border border-gray-300 hover:bg-gray-200 flex items-center"
            >
              Payment Page
            </Link>
            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="font-bold text-lg py-2 px-4 rounded-2xl bg-purple-700 text-white hover:bg-purple-800 disabled:opacity-60 cursor-pointer"
            >
              {isCheckingOut ? "Processing..." : "Buy"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cartt;
