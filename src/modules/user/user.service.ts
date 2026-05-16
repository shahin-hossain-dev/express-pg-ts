import type { Request } from "express";
import { pool } from "../../db";
import type { TUser } from "./user.interface";

const createUserIntoDB = async (payload: TUser) => {
  const { name, age, email, password } = payload;
  const result = await pool.query(
    `
    INSERT INTO users(name, age, email, password)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [name, age, email, password],
  );

  return result;
};

export const UserServices = { createUserIntoDB };
