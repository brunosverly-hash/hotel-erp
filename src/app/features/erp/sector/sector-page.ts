import { Component, computed, inject, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ErpService } from '../../../core/services/erp.service';

@Component({
  selector: 'app-sector-page',
  standalone: true,
  imports: [DecimalPipe, RouterLink, MatIconModule],
  templateUrl: './sector-page.html',
  styleUrl: './sector-page.scss',
})
export class SectorPage {
  private readonly erp = inject(ErpService);

  /** Bound from the :slug route param. */
  readonly slug = input.required<string>();

  readonly sector = computed(() => this.erp.getSector(this.slug()));

  readonly totalCost = computed(
    () => this.sector()?.entries.reduce((sum, e) => sum + e.monthlyCost, 0) ?? 0,
  );

  readonly totalRevenue = computed(
    () => this.sector()?.entries.reduce((sum, e) => sum + (e.monthlyRevenue ?? 0), 0) ?? 0,
  );

  readonly net = computed(() => this.totalRevenue() - this.totalCost());
}
