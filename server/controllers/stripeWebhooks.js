import stripe from "stripe";
import Booking from "../models/Booking.js";
import Subscription from "../models/Subscription.js";

// API to handle Stripe Webhooks
// POST /api/stripe
export const stripeWebhooks = async (request, response) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    console.log("STRIPE WEBHOOK: missing STRIPE_SECRET_KEY");
    return response.status(500).json({ received: false });
  }
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    console.log("STRIPE WEBHOOK: missing STRIPE_WEBHOOK_SECRET");
    return response.status(500).json({ received: false });
  }

  // Stripe Gateway Initialize
  const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);

  const sig = request.headers["stripe-signature"];

  let event;

  try {
    event = stripeInstance.webhooks.constructEvent(request.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.log("STRIPE WEBHOOK constructEvent error:", err?.message);
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  try {
    if (event.type === "payment_intent.succeeded") {
      const paymentIntent = event.data.object;
      const paymentIntentId = paymentIntent.id;

      // Getting Session Metadata
      const sessions = await stripeInstance.checkout.sessions.list({
        payment_intent: paymentIntentId,
        limit: 1,
      });

      const bookingId = sessions?.data?.[0]?.metadata?.bookingId;
      if (bookingId) {
        await Booking.findByIdAndUpdate(bookingId, { isPaid: true, paymentMethod: "Stripe" });
      } else {
        console.log("STRIPE WEBHOOK: bookingId missing in session metadata");
      }
    } else if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      if (session.mode === "subscription") {
        const userId = session?.metadata?.userId;
        const hotelId = session?.metadata?.hotelId;
        const planType = session?.metadata?.planType || "monthly";
        const stripeSubscriptionId = session.subscription;

        if (!userId || !stripeSubscriptionId) {
          console.log("STRIPE WEBHOOK: subscription metadata missing", { userId, stripeSubscriptionId });
        } else {
          const sub = await stripeInstance.subscriptions.retrieve(String(stripeSubscriptionId));
          const startDate = new Date((sub.current_period_start || Math.floor(Date.now() / 1000)) * 1000);
          const endDate = new Date((sub.current_period_end || Math.floor(Date.now() / 1000)) * 1000);

          await Subscription.findOneAndUpdate(
            { stripeSubscriptionId: String(stripeSubscriptionId) },
            {
              userId: String(userId),
              hotelId: hotelId === "global" ? undefined : String(hotelId),
              planType: String(planType),
              startDate,
              endDate,
              status: "active",
              stripeSubscriptionId: String(stripeSubscriptionId),
            },
            { upsert: true, new: true }
          );
        }
      }
    } else {
      console.log("Unhandled event type:", event.type);
    }

    return response.json({ received: true });
  } catch (err) {
    console.log("STRIPE WEBHOOK handler error:", err);
    return response.status(500).json({ received: false });
  }
};
