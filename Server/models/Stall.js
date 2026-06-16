import mongoose from 'mongoose';

const stallSchema = new mongoose.Schema(
  {
    exhibition: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Exhibition',
      required: true,
    },
    stallNumber: {
      type: String,
      required: [true, 'Stall number is required'],
      trim: true,
    },
    size: {
      type: String,
      enum: ['small', 'medium', 'large'],
      required: [true, 'Stall size is required'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    zone: {
      type: String,
      trim: true, // e.g. "A", "B", "Food Court", "Electronics"
    },
    // Grid position for the layout builder later
    gridRow: { type: Number },
    gridCol: { type: Number },

    status: {
      type: String,
      enum: ['available', 'booked', 'reserved', 'unavailable'],
      default: 'available',
    },
    bookedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

// One stall number must be unique within an exhibition
stallSchema.index({ exhibition: 1, stallNumber: 1 }, { unique: true });

export default mongoose.model('Stall', stallSchema);