export const env = {
  port: process.env.PORT || "4000",
  flightProvider: process.env.FLIGHT_PROVIDER || "mock",
  skyscannerApiKey: process.env.SKYSCANNER_API_KEY || "",
  skyscannerBaseUrl:
    process.env.SKYSCANNER_BASE_URL || "https://partners.api.skyscanner.net",
  skyscannerMarket: process.env.SKYSCANNER_MARKET || "US",
  skyscannerLocale: process.env.SKYSCANNER_LOCALE || "en-US",
  skyscannerCurrency: process.env.SKYSCANNER_CURRENCY || "USD"
};
