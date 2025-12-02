import mongoose from "mongoose";

const fundraiserSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    goalAmount: {
      type: Number,
      required: true,
      min: 1,
    },
    donatedAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    image: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export const Fundraiser = mongoose.model("Fundraiser", fundraiserSchema);

