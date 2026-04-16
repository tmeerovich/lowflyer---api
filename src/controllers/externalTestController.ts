import { Request, Response } from "express";
import { fetchExternalTestMessage } from "../providers/externalTestProvider";

export const getExternalTest = async (_req: Request, res: Response) => {
  try {
    const result = await fetchExternalTestMessage();

    return res.status(200).json({
      success: true,
      data: result
    });
  } catch (_error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch external test data"
    });
  }
};
