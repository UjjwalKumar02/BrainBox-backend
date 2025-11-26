import { Router } from "express";
import { z } from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/index.js";

const authRouter = Router();

// signup route
authRouter.post("/signup", async (req, res) => {
  const signupReqModel = z.object({
    username: z.string().min(3),
    password: z.string().min(5).max(10),
  });

  const result = signupReqModel.safeParse(req.body);

  if (!result.success) {
    console.log(result.error);
    return res.status(403).json({ error: result.error });
  }

  const { username, password } = result.data!;

  try {
    const hashPassword = await bcrypt.hash(password, 10);

    await User.create({ username, password: hashPassword });

    res.status(200).json({ message: "Signup successful!" });
  } catch (error) {
    res.status(504).json({ error: "Error in creating a new user: " + error });
    console.log(error);
  }
});

// signup route
authRouter.post("/signin", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    const isPasswordCorrect = await bcrypt.compare(password, user?.password!);

    if (!isPasswordCorrect) {
      return res.status(404).json({ error: "Invalid crendentials!" });
    }

    const token = jwt.sign({ id: user?._id }, process.env.TOKEN_SECRET!);

    res.status(200).json({ token, message: "Signin successful!" });
  } catch (error) {
    res.status(504).json({ error: "Error in signin: " + error });
    console.log(error);
  }
});

export default authRouter;
