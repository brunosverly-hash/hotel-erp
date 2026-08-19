import { Injectable } from '@angular/core';
import { Place } from '../models/place.model';
import { ReservationQuote, ReservationRequest, ReservationResult } from '../models/reservation.model';

const SERVICE_FEE_RATE = 0.08;

@Injectable({ providedIn: 'root' })
export class ReservationService {
  /** Checks the requested range against the place's already-booked ranges. */
  hasConflict(place: Place, checkIn: Date, checkOut: Date): boolean {
    return place.bookedRanges.some((range) => {
      const bookedStart = new Date(range.start);
      const bookedEnd = new Date(range.end);
      return checkIn < bookedEnd && checkOut > bookedStart;
    });
  }

  quote(place: Place, checkIn: Date, checkOut: Date): ReservationQuote {
    const nights = Math.max(0, Math.round((checkOut.getTime() - checkIn.getTime()) / 86_400_000));
    const subtotal = nights * place.pricePerNight;
    const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE);
    return {
      nights,
      pricePerNight: place.pricePerNight,
      subtotal,
      serviceFee,
      total: subtotal + serviceFee,
    };
  }

  reserve(place: Place, request: ReservationRequest): ReservationResult {
    if (request.checkOut <= request.checkIn) {
      return { ok: false, message: 'A data de saída deve ser depois da data de entrada.' };
    }
    if (this.hasConflict(place, request.checkIn, request.checkOut)) {
      return { ok: false, message: 'Essas datas já estão reservadas. Escolha outro período.' };
    }
    const quote = this.quote(place, request.checkIn, request.checkOut);
    place.bookedRanges = [
      ...place.bookedRanges,
      { start: request.checkIn.toISOString().slice(0, 10), end: request.checkOut.toISOString().slice(0, 10) },
    ];
    return {
      ok: true,
      message: `Reserva confirmada de ${request.checkIn.toLocaleDateString('pt-BR')} a ${request.checkOut.toLocaleDateString('pt-BR')}.`,
      quote,
    };
  }
}
