import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other", ""], default: "" },
  address: { type: String, default: "" },
  age: { type: Number, min: 0, max: 120, default: null },
  profilePicture: { type: String, default: "" },
});

const User = mongoose.model("User", userSchema);

export default User;
