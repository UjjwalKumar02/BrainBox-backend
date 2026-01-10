import mongoose from "mongoose";

async function MongodbConnect() {
  try {
    await mongoose.connect(process.env.MONGO_URL!);
    console.log("MongoDB connnected!");
  } catch (error) {
    console.log(error);
    return;
  }
}

export default MongodbConnect;
