import { pool } from "../../db";

const createProfileIntoDb = async (payload: any) => {
  const { bio, address, phone, gender, user_id } = payload;

  const result = await pool.query(
    `
    INSERT INTO profile(bio, address, phone, gender, user_id)
    VALUES ($1, $2, $3, $4, $5)

    RETURNING *
    `,
    [bio, address, phone, gender, user_id],
  );
  return result;
};

export const ProfileService = { createProfileIntoDb };
