import mongoose from "mongoose";

const { Schema } = mongoose;

const subscriptionSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    hotelId: { type: String, index: true }, // Optional for Global Sub
    planType: { type: String, enum: ["monthly", "global_monthly"], default: "monthly", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ["active", "cancelled", "expired"], default: "active", required: true },
    stripeSubscriptionId: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

subscriptionSchema.index({ userId: 1, hotelId: 1 });
subscriptionSchema.index({ userId: 1, planType: 1 });

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;

