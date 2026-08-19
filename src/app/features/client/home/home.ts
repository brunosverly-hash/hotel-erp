import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PlacesService } from '../../../core/services/places.service';
import { Carousel } from '../../../shared/components/carousel/carousel';
import { StampBadge } from '../../../shared/components/stamp-badge/stamp-badge';
import { Place } from '../../../core/models/place.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, DecimalPipe, Carousel, StampBadge],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly placesService = inject(PlacesService);
  readonly places = this.placesService.places;

  kindLabel(kind: Place['kind']): string {
    return kind === 'hotel' ? 'Estância' : 'Roteiro guiado';
  }
}
