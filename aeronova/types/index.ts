export type FlightStatus = "On Time" | "Delayed" | "Cancelled" | "Boarding";

export type FlightResult = {
  id: string;
  number: string;
  fromCode: string;
  toCode: string;
  departureAt: string;
  arrivalAt: string;
  price: number;
  status: FlightStatus;
};
