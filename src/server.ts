import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import { Pool } from "pg";

const app: Application = express();
const port = 5000;

//connection db
const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_d91ZXaMbIqsL@ep-polished-fog-aqreex63.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require",
});

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); //extended holo nested data ke pawar jonno

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "Express Server", author: "Next Level" });
});

app.post("/", async (req: Request, res: Response) => {
  //   console.log(req.body);

  const { name, age, password } = req.body;

  res.status(201).json({
    message: "Created Successfully",
    data: { name, age },
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
