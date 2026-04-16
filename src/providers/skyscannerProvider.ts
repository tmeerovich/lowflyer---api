import axios from "axios";
import { env } from "../config/env";
import {
  FlightSearchInput,
  LowFlyerFlightResult,
  LowFlyerSearchResponse
} from "../types/flight";

const buildDateObject = (dateString: string) => ({
  year: Number(dateString.slice(0, 4)),
  month: Number(dateString.slice(5, 7)),
  day: Number(dateString.slice(8, 10))
});

const mapSkyscannerPollResponse = (
  pollData: any,
  origin: string,
  destination: string,
  departDate: string,
  returnDate: string
): LowFlyerSearchResponse => {
  const itineraries = pollData?.content?.results?.itineraries || {};
  const legs = pollData?.content?.results?.legs || {};
  const agents = pollData?.content?.results?.agents || {};
  const carriers = pollData?.content?.results?.carriers || {};

  const mappedResults: LowFlyerFlightResult[] = Object.values(itineraries)
    .slice(0, 10)
    .map((itinerary: any) => {
      const pricingOptions = itinerary?.pricingOptions || [];
      const firstPricingOption = pricingOptions[0];
      const legIds = itinerary?.legIds || [];
      const firstLeg = legIds.length > 0 ? (legs as any)[legIds[0]] : null;

      let airline = "Unknown Airline";
      const carrierIds = firstLeg?.carriers?.marketing || [];
      if (carrierIds.length > 0) {
        const firstCarrier = (carriers as any)[carrierIds[0]];
        if (firstCarrier?.name) airline = firstCarrier.name;
      }

      const agentIds = firstPricingOption?.agentIds || [];
      let deepLink: string | null = null;
      if (agentIds.length > 0) {
        const firstAgent = (agents as any)[agentIds[0]];
        if (firstAgent?.bookingProposition?.url) {
          deepLink = firstAgent.bookingProposition.url;
        }
      }

      return {
        airline,
        price:
          typeof firstPricingOption?.price?.amount === "number"
            ? firstPricingOption.price.amount
            : null,
        currency: env.skyscannerCurrency,
        stops: typeof firstLeg?.stopCount === "number" ? firstLeg.stopCount : null,
        durationMinutes:
          typeof firstLeg?.durationInMinutes === "number"
            ? firstLeg.durationInMinutes
            : null,
        deepLink
      };
    });

  return {
    provider: "skyscanner",
    search: { origin, destination, departDate, returnDate },
    results: mappedResults,
    message: "Skyscanner poll completed"
  };
};

export const searchSkyscannerProvider = async ({
  origin,
  destination,
  departDate,
  returnDate
}: FlightSearchInput): Promise<LowFlyerSearchResponse> => {
  const hasApiKey = !!env.skyscannerApiKey;
  const hasBaseUrl = !!env.skyscannerBaseUrl;

  if (!hasApiKey || !hasBaseUrl) {
    return {
      provider: "skyscanner",
      search: { origin, destination, departDate, returnDate },
      results: [],
      message: "Skyscanner provider is missing API configuration"
    };
  }

  const createUrl = `${env.skyscannerBaseUrl}/apiservices/v3/flights/live/search/create`;
  const createBody = {
    market: env.skyscannerMarket,
    locale: env.skyscannerLocale,
    currency: env.skyscannerCurrency,
    queryLegs: [
      {
        originPlaceId: { iata: origin },
        destinationPlaceId: { iata: destination },
        date: buildDateObject(departDate)
      }
    ],
    adults: 1
  };

  try {
    const createResponse = await axios.post(createUrl, createBody, {
      headers: {
        "x-api-key": env.skyscannerApiKey,
        "content-type": "application/json"
      }
    });

    const sessionToken = createResponse?.data?.sessionToken;

    if (!sessionToken) {
      return {
        provider: "skyscanner",
        search: { origin, destination, departDate, returnDate },
        results: [],
        message: "Skyscanner create succeeded but no sessionToken was returned",
        rawCreateResponse: createResponse.data
      };
    }

    const pollUrl = `${env.skyscannerBaseUrl}/apiservices/v3/flights/live/search/poll/${sessionToken}`;

    const pollResponse = await axios.post(
      pollUrl,
      {},
      {
        headers: {
          "x-api-key": env.skyscannerApiKey,
          "content-type": "application/json"
        }
      }
    );

    const mappedResponse = mapSkyscannerPollResponse(
      pollResponse.data,
      origin,
      destination,
      departDate,
      returnDate
    );

    return {
      ...mappedResponse,
      sessionToken
    };
  } catch (error: any) {
    return {
      provider: "skyscanner",
      search: { origin, destination, departDate, returnDate },
      results: [],
      message: "Skyscanner create/poll request failed",
      error: error?.response?.data || error?.message || "Unknown error"
    };
  }
};
