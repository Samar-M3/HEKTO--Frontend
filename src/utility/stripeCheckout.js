import { loadStripe } from "@stripe/stripe-js";
import BaseUrl from "../constant";

export const stripePromise = loadStripe(
  "pk_test_51SvBGALxl7yKMmldvUawcaVJU0UWUZd9e89Fh38GhaaB9UFlompBu25LX5rydAYkWE7n6OZZWxXhJ0l3u64wcp2y00hn4KJUjJ"
);

/**
 * Initiates a Stripe Checkout session via the backend and redirects to Stripe.
 * @param {Array} cartItems
 */
export async function startStripeCheckout(cartItems) {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    throw new Error("Your cart is empty.");
  }

  await stripePromise;

  const response = await fetch(`${BaseUrl}api/v1/payment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ cartItems }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data?.url) {
    throw new Error(data?.error || data?.message || "Unable to start Stripe checkout.");
  }

  window.location.href = data.url;
}
