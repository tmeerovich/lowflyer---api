import { env } from "../config/env";
import { searchMockProvider } from "../providers/mockProvider";
import { searchSkyscannerProvider } from "../providers/skyscannerProvider";
import { FlightSearchInput, LowFlyerSearchResponse } from "../types/flight";

export const searchFlightsService = async ({
  origin,
  destination,
  departDate,
  returnDate
}: FlightSearchInput): Promise<{
  success: boolean;
  data?: LowFlyerSearchResponse;
  message?: string;
  results?: [];
}> => {
  const selectedProvider = env.flightProvider;

  if (selectedProvider === "mock") {
    return {
      success: true,
      data: searchMockProvider({ origin, destination, departDate, returnDate })
    };
  }

  if (selectedProvider === "skyscanner") {
    return {
      success: true,
      data: await searchSkyscannerProvider({
        origin,
        destination,
        departDate,
        returnDate
      })
    };
  }

  return {
    success: false,
    message: `Unsupported provider: ${selectedProvider}`,
    results: []
  };
};
