import type { Request } from "express";
import { pool } from "../../db";
import type { TUser } from "./user.interface";
import bcrypt from "bcryptjs";

const createUserIntoDB = async (payload: TUser) => {
  const { name, age, email, password } = payload;

  const salt = await bcrypt.genSalt(10);
  const hashPass = await bcrypt.hash(password, salt);

  const result = await pool.query(
    `
    INSERT INTO users(name, age, email, password)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [name, age, email, hashPass],
  );

  delete result.rows[0].password;
  delete result.rows[0].is_active;

  return result;
};

const getUserFromDB = async () => {
  const result = await pool.query(`
    SELECT * FROM users
    `);

  return result;
};

const getSingleUserFromDB = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM users WHERE id=$1
    `,
    [id],
  );
  return result;
};

const updateUserIntoDB = async (body: TUser, id: string) => {
  const { name, password, age, is_active } = body;
  const result = await pool.query(
    `
    UPDATE users 
    SET 
    name=COALESCE($1,name), 
    password=COALESCE($2,password), 
    age=COALESCE($3,age), 
    is_active=COALESCE($4,is_active)
    WHERE id=$5
    RETURNING *
    `,
    [name, password, age, is_active, id],
  );

  return result;
};

const deleteSingleUserIntoDB = async (id: string) => {
  const result = await pool.query(
    `
    DELETE from users 
    WHERE id=$1
    `,
    [id],
  );

  return result;
};

export const UserServices = {
  createUserIntoDB,
  getUserFromDB,
  getSingleUserFromDB,
  updateUserIntoDB,
  deleteSingleUserIntoDB,
};
