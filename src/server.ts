import express, {
  type Application,
  type Request,
  type Response,
} from "express";

const app: Application = express();
const port = 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("");
});
app.get("/user", (req: Request, res: Response) => {
  res.send("User Info");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
