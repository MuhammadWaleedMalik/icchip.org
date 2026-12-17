import mongoose from "mongoose";

const SiteConfigSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: "icchips Technology Inc.",
    },
    addressLine1: {
      type: String,
      default: "Online inquiries only",
    },
    addressLine2: {
      type: String,
      default: "",
    },
    contactEmail: {
      type: String,
      default: "contact@icchip.invalid",
    },
    phoneNumber: {
      type: String,
      default: "12345678",
    },
  },
  { timestamps: true }
);

export default mongoose.models.SiteConfig || mongoose.model("SiteConfig", SiteConfigSchema);
