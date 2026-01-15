import { Router } from "express";
import { z } from "zod";
import authMiddleware from "../middlewares/auth.js";
import { Content, Link, User } from "../models/index.js";
import generateHash from "../utils/generateHash.js";

const userRouter = Router();

// get all user's content
userRouter.get("/content", authMiddleware, async (req, res) => {
  try {
    const contents = await Content.find({ userId: req.userId });
    res.status(200).json({ contents });
  } catch (error) {
    res
      .status(504)
      .json({ error: "Error while fetching all contents" + error });
    console.log(error);
  }
});

// create new content
userRouter.post("/content", authMiddleware, async (req, res) => {
  const contentReqModel = z.object({
    title: z.string().min(1),
    link: z.string().min(3),
    // tags: z.array(z.string()),
    type: z.enum(["video", "tweet", "note"]),
  });

  const result = contentReqModel.safeParse(req.body);

  if (!result.success) {
    console.log(result.error);
    return res.status(403).json({ error: result.error });
  }

  const { title, link, type } = result.data;

  try {
    await Content.create({
      title,
      link,
      type,
      userId: req.userId,
    });

    res.status(200).json({ message: "Content got added!" });
  } catch (error) {
    console.log(error);
    res.status(504).json({ error: "Error while adding content" });
  }
});

// delete content
userRouter.delete(
  "/content/:contentId",
  authMiddleware,
  async (req: any, res) => {
    const contentId = req.params.contentId;

    try {
      const content = await Content.findOne({
        _id: contentId,
        userId: req.userId,
      });

      if (!content) {
        return res.status(404).json({ error: "Content not found!" });
      }

      await Content.deleteOne({ _id: content.id });
      res.status(200).json({ message: "Content deleted successfully!" });
    } catch (error) {
      console.log(error);
      req.status(504).json({ error: "Error while deleting content!" + error });
    }
  }
);

// Make the brain sharable or not
userRouter.post("/brain/share", authMiddleware, async (req, res) => {
  const { contentId, share } = req.body;
  try {
    if (share) {
      const brain = await Link.findOne({ contentId });

      // if share is true and Link does not exists in db
      if (!brain) {
        const hash = generateHash(10);

        await Link.create({
          hash,
          share: true,
          contentId,
          userId: req.userId,
        });
        return res.json({ hash });
      }

      const isAlreadyTrue = brain.share;

      if (isAlreadyTrue) {
        return res.json({ hash: brain.hash });
      }
    }

    await Link.updateOne(
      { contentId, userId: req.userId },
      {
        share: false,
      }
    );
    res.json({ message: "Share is off!" });
  } catch (error) {
    res.json({ error: `Error while toggling share link: ${error}` });
    console.log(error);
  }
});

// Sharable link
userRouter.get("/brain/:hash", async (req, res) => {
  const { hash } = req.params;

  try {
    const brain = await Link.findOne({ hash }).populate(["contents", "users"]);

    if (!brain) return res.json({ error: "Link not found!" });

    res.json({ brain });
  } catch (error) {
    res.json({ error: error });
    console.log(error);
  }
});

export default userRouter;
