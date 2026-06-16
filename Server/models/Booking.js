import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    exhibition: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Exhibition',
      required: true,
    },
    stall: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Stall',
      required: true,
    },
    exhibitor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // ── Payment block ───────────────────────────────────────────
    // Designed so Stripe can slot in later without schema changes
    payment: {
      amount: { type: Number, required: true },
      currency: { type: String, default: 'INR' },
      status: {
        type: String,
        enum: ['pending', 'paid', 'failed', 'refunded'],
        default: 'pending',
      },
      method: {
        type: String,
        enum: ['virtual', 'stripe', 'razorpay'],
        default: 'virtual',
      },

      // Stripe fields — null until integrated
      stripePaymentIntentId: { type: String, default: null },
      stripeClientSecret: { type: String, default: null },

      // Virtual payment ref
      transactionId: { type: String, default: null },

      paidAt: { type: Date, default: null },
    },

    // ── Booking status ──────────────────────────────────────────
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'rejected'],
      default: 'pending',
    },

    // ── QR / Ticket ─────────────────────────────────────────────
    qrData: { type: String, default: null }, 
    qrImage: { type: String, default: null },     // stringified JSON for QR
    ticketNumber: { type: String, unique: true },  // human-readable e.g. TKT-2024-0001

    notes: { type: String }, // admin notes on rejection etc.
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);