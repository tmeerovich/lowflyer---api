import { Request, Response } from "express";

export const getHealth = (_req: Request, res: Response) => {
  res.status(200).json({
    ok: true,
    service: "lowflyer-api",
    version: "v1",
    message: "API is running"
  });
};
