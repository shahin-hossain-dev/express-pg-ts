import type { Request, Response } from "express";
import { AuthServices } from "./auth.services";

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await AuthServices.loginUserIntoDB(req.body);
    res.status(200).json({
      success: true,
      message: "Login Successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

export const AuthController = { loginUser };
