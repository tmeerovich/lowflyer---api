export type FlightSearchInput = {
  origin: string;
  destination: string;
  departDate: string;
  returnDate: string;
};

export type LowFlyerFlightResult = {
  airline: string;
  price: number | null;
  currency: string;
  stops: number | null;
  durationMinutes?: number | null;
  deepLink?: string | null;
};

export type LowFlyerSearchResponse = {
  provider: string;
  search: FlightSearchInput;
  results: LowFlyerFlightResult[];
  message?: string;
  sessionToken?: string;
  rawCreateResponse?: unknown;
  error?: unknown;
};
