import { Component, computed, inject, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { PlacesService } from '../../../core/services/places.service';
import { ReservationService } from '../../../core/services/reservation.service';
import { ReservationResult } from '../../../core/models/reservation.model';

@Component({
  selector: 'app-place-detail',
  standalone: true,
  imports: [
    RouterLink,
    DecimalPipe,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatInputModule,
    MatButtonModule,
    MatExpansionModule,
    MatIconModule,
  ],
  templateUrl: './place-detail.html',
  styleUrl: './place-detail.scss',
})
export class PlaceDetail {
  private readonly placesService = inject(PlacesService);
  private readonly reservationService = inject(ReservationService);

  /** Bound automatically from the :slug route param (withComponentInputBinding). */
  readonly slug = input.required<string>();

  readonly place = computed(() => this.placesService.getBySlug(this.slug()));

  readonly checkIn = new FormControl<Date | null>(null, Validators.required);
  readonly checkOut = new FormControl<Date | null>(null, Validators.required);
  readonly guests = new FormControl<number>(2, { nonNullable: true, validators: [Validators.min(1)] });

  private readonly formVersion = signal(0);

  readonly quote = computed(() => {
    this.formVersion();
    const place = this.place();
    const checkIn = this.checkIn.value;
    const checkOut = this.checkOut.value;
    if (!place || !checkIn || !checkOut || checkOut <= checkIn) return null;
    return this.reservationService.quote(place, checkIn, checkOut);
  });

  readonly result = signal<ReservationResult | null>(null);

  constructor() {
    this.checkIn.valueChanges.subscribe(() => this.formVersion.update((v) => v + 1));
    this.checkOut.valueChanges.subscribe(() => this.formVersion.update((v) => v + 1));
  }

  /** Disables days that fall inside an already-booked range for this place. */
  dateFilter = (date: Date | null): boolean => {
    const place = this.place();
    if (!date || !place) return true;
    return !place.bookedRanges.some((range) => {
      const start = new Date(range.start);
      const end = new Date(range.end);
      return date >= start && date <= end;
    });
  };

  reserve(): void {
    const place = this.place();
    const checkIn = this.checkIn.value;
    const checkOut = this.checkOut.value;
    if (!place || !checkIn || !checkOut) {
      this.result.set({ ok: false, message: 'Escolha as datas de entrada e saída.' });
      return;
    }
    const outcome = this.reservationService.reserve(place, {
      placeSlug: place.slug,
      checkIn,
      checkOut,
      guests: this.guests.value,
    });
    this.result.set(outcome);
    if (outcome.ok) {
      this.formVersion.update((v) => v + 1);
    }
  }
}
