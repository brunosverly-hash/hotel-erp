export interface ReservationRequest {
  placeSlug: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
}

export interface ReservationQuote {
  nights: number;
  pricePerNight: number;
  subtotal: number;
  serviceFee: number;
  total: number;
}

export interface ReservationResult {
  ok: boolean;
  message: string;
  quote?: ReservationQuote;
}
