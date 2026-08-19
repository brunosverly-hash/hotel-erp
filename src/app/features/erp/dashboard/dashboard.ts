import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ErpService } from '../../../core/services/erp.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe, RouterLink, MatCardModule, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly erp = inject(ErpService);

  readonly occupancy = this.erp.occupancy;
  readonly currentOccupancy = this.erp.currentOccupancy;
  readonly totalCost = this.erp.totalMonthlyCost;
  readonly totalRevenue = this.erp.totalMonthlyRevenue;
  readonly sectors = this.erp.sectors;

  readonly net = computed(() => this.totalRevenue() - this.totalCost());

  sectorCost(slug: string): number {
    const sector = this.sectors().find((s) => s.slug === slug);
    return sector ? sector.entries.reduce((sum, e) => sum + e.monthlyCost, 0) : 0;
  }

  sectorRevenue(slug: string): number {
    const sector = this.sectors().find((s) => s.slug === slug);
    return sector ? sector.entries.reduce((sum, e) => sum + (e.monthlyRevenue ?? 0), 0) : 0;
  }
}
