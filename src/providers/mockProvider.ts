import { FlightSearchInput, LowFlyerSearchResponse } from "../types/flight";

export const searchMockProvider = ({
  origin,
  destination,
  departDate,
  returnDate
}: FlightSearchInput): LowFlyerSearchResponse => {
  return {
    provider: "mock-provider",
    search: {
      origin,
      destination,
      departDate,
      returnDate
    },
    results: [
      {
        airline: "Delta",
        price: 287,
        currency: "USD",
        stops: 0,
        durationMinutes: 125,
        deepLink: null
      },
      {
        airline: "American Airlines",
        price: 305,
        currency: "USD",
        stops: 1,
        durationMinutes: 180,
        deepLink: null
      }
    ]
  };
};
