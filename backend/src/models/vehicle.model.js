import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    truckNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true, 
    },

    model: {
      type: String,
      trim: true,
      default: "",
    },

    capacityKg: {
      type: Number,
      default: 0,
    },

    currentDriverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      default: null,
    },

    currentJourneyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Journey",
      default: null,
    },

    status: {
      type: String,
      enum: ["available", "running", "maintenance", "inactive"],
      default: "available",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);



export default mongoose.model("Vehicle", vehicleSchema);
