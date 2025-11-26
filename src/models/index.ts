import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const contentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  link: { type: String, required: true },
  type: {
    type: String,
    enum: ["video", "tweet", "note"],
    default: "link",
  },
  // tags: [String],
  userId: { type: mongoose.Types.ObjectId, ref: "users", required: true },
});

const linkSchema = new mongoose.Schema({
  hash: String,
  share: { type: Boolean, default: false },
  contentId: { type: mongoose.Types.ObjectId, ref: "contents", required: true },
  userId: { type: mongoose.Types.ObjectId, ref: "users", required: true, unique: true },
});

const User = mongoose.model("users", userSchema);
const Content = mongoose.model("contents", contentSchema);
const Link = mongoose.model("links", linkSchema);

export { User, Content, Link };
