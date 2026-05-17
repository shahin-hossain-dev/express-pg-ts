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

const getUser = async (req: Request, res: Response) => {
  try {
    const result = await UserServices.getUserFromDB();

    res.status(200).json({
      success: true,
      message: "Data Successfully retrive",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: error,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await UserServices.getSingleUserFromDB(id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
        data: {},
      });
    }

    res.status(200).json({
      success: true,
      message: "Data Successfully retrived",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: error,
    });
  }
};

const updateSingleUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const body = req.body;

  try {
    const result = await UserServices.updateUserIntoDB(body, id as string);

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
        data: {},
      });
    }

    res.status(200).json({
      success: true,
      message: "Uer Updated Successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: error,
    });
  }
};

const deleteSingleUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await UserServices.deleteSingleUserIntoDB(id as string);

    res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: error,
    });
  }
};

export const UserController = {
  createUser,
  getUser,
  getSingleUser,
  updateSingleUser,
  deleteSingleUser,
};
