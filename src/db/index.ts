import { Pool } from "pg";
import config from "../config";

//connection db config
export const pool = new Pool({
  connectionString: config.connectionString,
});
// db init

export const initDb = async () => {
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

    await pool.query(`
    CREATE TABLE IF NOT EXISTS profiles(
    id SERIAL PRIMARY KEY,
    user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    bio TEXT,
    address TEXT,
    phone VARCHAR(15),
    gender VARCHAR(10),

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    
    )
    `);
    console.log("database connected successfully");
  } catch (error) {
    console.log(error);
  }
};
