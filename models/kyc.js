const mongoose = require("mongoose");
const { type } = require("os");

const Schema = mongoose.Schema;

const kycSchema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    DOB: {
      type: Date,
      default: null,
      required: true,
    },
    phoneNumber: {
      type: Number,
      default: null,
      required: true,
    },
    profilePicture: {
      type: String,
      default: null,
    },
    idType: {
      type: String,
      required: true,
      enum: ["passport", "driver_license", "NIN", "PVC"],
    },
  },
  { timestamps: true }
);
const KYC = mongoose.model("KYC", kycSchema);

module.exports = KYC;
