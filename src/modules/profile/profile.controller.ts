import type { Request, Response } from "express";
import { ProfileService } from "./profile.service";

const createProfile = async (req: Request, res: Response) => {
  console.log(req.body);
  try {
    const result = await ProfileService.createProfileIntoDb(req.body);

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

export const ProfileController = { createProfile };
