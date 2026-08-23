import { Request, Response } from "express";
import { pool } from "../db/pool";

export const getItems = async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM items ");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch items" });
  }
};
