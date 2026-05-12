import mongoose from "mongoose";

const SiteConfigSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: "icchips Technology Inc.",
    },
    addressLine1: {
      type: String,
      default: "2355 West Chandler Blvd.",
    },
    addressLine2: {
      type: String,
      default: "Chandler, Arizona, USA",
    },
    contactEmail: {
      type: String,
      default: "contact@icchips.com",
    },
    phoneNumber: {
      type: String,
      default: "+1 (480) 792-7200",
    },
  },
  { timestamps: true }
);

export default mongoose.models.SiteConfig || mongoose.model("SiteConfig", SiteConfigSchema);
