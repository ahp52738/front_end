export type Journey = {
  from_zone: number;
  to_zone: number;
};

export type JourneyWithFare = Journey & { fare: number };

export type DailyRequest = {
  journeys: Journey[];
};

export type DailyResponse = {
  journeys: JourneyWithFare[];
  total_fare: number;
};
