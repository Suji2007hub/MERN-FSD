const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"]
    },

    loanType: {
      type: String,
      enum: ["HOME", "PERSONAL", "EDUCATION", "VEHICLE"],
      required: [true, "Loan type is required"]
    },

    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [10000, "Amount must be at least 10,000"],
      max: [10000000, "Amount cannot exceed 10,000,000"]
    },

    tenureMonths: {
      type: Number,
      required: [true, "Tenure is required"],
      min: [6, "Tenure must be at least 6 months"],
      max: [360, "Tenure cannot exceed 360 months"],
      validate: {
        validator: Number.isInteger,
        message: "Tenure must be a whole number"
      }
    },

    purpose: {
      type: String,
      required: [true, "Purpose is required"],
      trim: true,
      minlength: [10, "Purpose must be at least 10 characters"],
      maxlength: [200, "Purpose cannot exceed 200 characters"]
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "CANCELLED"],
      default: "PENDING"
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    remarks: {
      type: String,
      trim: true,
      maxlength: [300, "Remarks cannot exceed 300 characters"],
      default: ""
    },

    reviewedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

const Request = mongoose.model("Request", requestSchema);

module.exports = Request;