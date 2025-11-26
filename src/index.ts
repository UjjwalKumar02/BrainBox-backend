import express from "express";
import "dotenv/config";
import MongodbConnect from "./db/db.js";
import authRouter from "./routes/auth.js";
import userRouter from "./routes/user.js";
import cors from "cors";

await MongodbConnect();

const app = express();
app.use(cors({
  origin: ["http://localhost:5173", process.env.FRONTEND_URL!],
}));
app.use(express.json());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRouter);

app.listen(process.env.PORT, () => {
  console.log(`App is running on ${process.env.PORT}`);
});
