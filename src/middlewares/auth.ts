import jwt from "jsonwebtoken";

function authMiddleware(req: any, res: any, next: any) {
  const token = req.headers.authorization;

  if (!token) return res.status(404).json({ error: "Empty token!" });

  const decodedData: any = jwt.verify(token, process.env.TOKEN_SECRET!);

  if (decodedData) {
    req.userId = decodedData.id;
    next();
  } else {
    res.status(404).json({ error: "Invalid token!" });
  }
}

export default authMiddleware;
