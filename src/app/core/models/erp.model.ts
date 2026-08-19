export interface SectorEntry {
  label: string;
  monthlyCost: number;
  monthlyRevenue?: number;
  note?: string;
}

export interface Sector {
  slug: string;
  name: string;
  icon: string;
  summary: string;
  entries: SectorEntry[];
}

export interface OccupancyPoint {
  month: string;
  occupancyRate: number; // 0-100
}
