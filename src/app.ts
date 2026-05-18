import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import { userRoutes } from "./modules/user/user.routes";
import { profileRoutes } from "./modules/profile/profile.routes";

const app: Application = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); //extended holo nested data ke pawar jonno

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "Express Server", author: "Next Level" });
});

app.use("/api/users", userRoutes);
app.use("/api/profile", profileRoutes);

export default app;
