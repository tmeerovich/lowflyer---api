import { z } from "zod";

export const searchSchema = z
  .object({
    origin: z
      .string()
      .length(3, "Origin must be a 3-letter airport code")
      .transform((value) => value.toUpperCase()),
    destination: z
      .string()
      .length(3, "Destination must be a 3-letter airport code")
      .transform((value) => value.toUpperCase()),
    departDate: z.string().min(1, "Depart date is required"),
    returnDate: z.string().min(1, "Return date is required")
  })
  .refine((data) => data.origin !== data.destination, {
    message: "Origin and destination cannot be the same",
    path: ["destination"]
  });
