import { Component, Input } from '@angular/core';

/** Passport-stamp styled badge used to call out an amenity or highlight. */
@Component({
  selector: 'app-stamp-badge',
  standalone: true,
  templateUrl: './stamp-badge.html',
  styleUrl: './stamp-badge.scss',
})
export class StampBadge {
  @Input({ required: true }) label = '';
  @Input() icon = 'star';
}
