import { Request, Response } from "express";
import { searchFlightsService } from "../services/flightService";
import { searchPlacesService } from "../services/placeService";
import { searchSchema } from "../validators/searchValidator";

export const getPlaces = (req: Request, res: Response) => {
  const query = String(req.query.q || "");
  const places = searchPlacesService(query);

  return res.status(200).json({
    success: true,
    query,
    results: places
  });
};

export const searchFlights = async (req: Request, res: Response) => {
  const result = searchSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid search request",
      errors: result.error.flatten().fieldErrors
    });
  }

  const flightResults = await searchFlightsService(result.data);
  return res.status(200).json(flightResults);
};
