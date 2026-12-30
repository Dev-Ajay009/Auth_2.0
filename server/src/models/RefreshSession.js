import mongoose from "mongoose";

const refreshSessionSchema = new mongoose.Schema(
  {
    jti: { type: String, required: true, unique: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  { timestamps: true },
);

const RefreshSession =
  mongoose.models.RefreshSession ??
  mongoose.model("RefreshSession", refreshSessionSchema);

export default RefreshSession;
