import mongoose from "mongoose";

const caseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    caseNumber: { type: String, required: true },
    description: { type: String },
    translations: {
      type: Object,
      default: {}
    },
    status: {
      type: String,
      enum: ["processing", "ready", "closed"],
      default: "processing"
    },
    aiSummary: {
      type: String,
      default: ""
    },
    keyPoints: {
      type: [String],
      default: []
    },
    documents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document",
        filename: String,
        path: String,
        uploadedAt: { type: Date, default: Date.now }
      }
    ],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);


export default mongoose.model("Case", caseSchema);