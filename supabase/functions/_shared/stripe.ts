import Stripe from "npm:stripe@16.7.0";

const stripeSecretKey = Deno.env.get("STRIPE_SECRET_KEY");

if (!stripeSecretKey) {
  throw new Error("Missing STRIPE_SECRET_KEY for Edge Functions.");
}

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: "2024-06-20",
});
