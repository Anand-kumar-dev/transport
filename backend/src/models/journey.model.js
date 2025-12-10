import mongoose from "mongoose";

const journeySchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
      index: true,
    },

    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      required: true,
      index: true,
    },

    startLocation: {
      address: { type: String },
      coords: {
        type: { type: String, enum: ["Point"], default: "Point" },
        coordinates: { type: [Number], default: [0, 0] }, 
      },
    },

    endLocation: {
      address: { type: String },
      coords: {
        type: { type: String, enum: ["Point"], default: "Point" },
        coordinates: { type: [Number], default: [0, 0] },
      },
    },

    loadDetails: {
      material: { type: String, trim: true },
      weightKg: { type: Number },
      extraInfo: { type: String },
    },

    trackingToken: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    lastLocation: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: [0, 0] }, 
      updatedAt: { type: Date },
    },

    status: {
      type: String,
      enum: [
        "completed",
         "ongoing",

      ],
      default: "completed",
    },

    startedAt: { type: Date },
    endedAt: { type: Date },
    estimatedArrival: { type: Date },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

journeySchema.index({ lastLocation: "2dsphere" });

journeySchema.index({ vehicleId: 1, status: 1 });
journeySchema.index({ driverId: 1, status: 1 });
journeySchema.index({ ownerId: 1 });

export default mongoose.model("Journey", journeySchema);
