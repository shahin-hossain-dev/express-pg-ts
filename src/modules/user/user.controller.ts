import type { Request, Response } from "express";
import { pool } from "../../db";
import { UserServices } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  //   console.log(req.body);
  //   const { name, age, password, email } = req.body;
  try {
    const result = await UserServices.createUserIntoDB(req.body);

    res.status(201).json({
      success: true,
      message: "Created Successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

export const UserController = { createUser };
