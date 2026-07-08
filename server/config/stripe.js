import dotenv from "dotenv";
dotenv.config();
import Stripe from "stripe";

let stripeInstance;

export const getStripe = () => {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is missing. Add it in server/.env");
  }

  if (!stripeInstance) {
    stripeInstance = new Stripe(secretKey);
  }

  return stripeInstance;
};

export default getStripe;
