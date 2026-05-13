import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import { Pool } from "pg";

const app: Application = express();
const port = 5000;

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); //extended holo nested data ke pawar jonno

//connection db config
const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_d91ZXaMbIqsL@ep-polished-fog-aqreex63.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require",
});

// db init

const initDb = async () => {
  try {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(20),
        email VARCHAR(20) UNIQUE NOT NULL ,
        password VARCHAR(20) NOT NULL,
        age INT,
        is_active BOOLEAN DEFAULT true,
        
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
        )
        `);
    console.log("database connected successfully");
  } catch (error) {
    console.log(error);
  }
};
initDb();

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "Express Server", author: "Next Level" });
});

app.post("/", async (req: Request, res: Response) => {
  //   console.log(req.body);

  const { name, age, password, email } = req.body;

  try {
    const result = await pool.query(
      `
    INSERT INTO users(name, age, email, password)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
      [name, age, email, password],
    );

    res.status(201).json({
      message: "Created Successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
      error: error,
    });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
