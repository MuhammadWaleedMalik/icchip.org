import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a name"],
    },
    fullName: {
      type: String,
      required: [true, "Please provide a full name"],
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
      select: false,
    },
    age: {
      type: Number,
      required: [true, "Please provide age"],
    },
    description: {
      type: String,
      required: [true, "Please provide description"],
    },
    experience: {
      type: String,
      required: [true, "Please provide experience"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
