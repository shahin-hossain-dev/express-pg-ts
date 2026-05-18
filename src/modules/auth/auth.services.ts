import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;

  //1.check in db
  //2. compare the password
  //3. generate token

  const userData = await pool.query(
    `
    SELECT * FROM users 
    WHERE email=$1
    `,
    [email],
  );

  const user = userData.rows[0];
  if (user.length === 0) {
    throw new Error("Invalid Credentials");
  }

  const matchPass = await bcrypt.compare(password, user.password);

  if (!matchPass) {
    throw new Error("Invalid Credentials");
  }

  const userPayload = {
    id: user.id,
    name: user.name,
    is_active: user.id_active,
    email: user.email,
  };

  const accessToken = jwt.sign(userPayload, config.jwtSecret, {
    expiresIn: "1d",
  });

  return { accessToken };
};

export const AuthServices = { loginUserIntoDB };
