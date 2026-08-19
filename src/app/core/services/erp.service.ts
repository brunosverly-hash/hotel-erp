import { Injectable, computed, signal } from '@angular/core';
import { OccupancyPoint, Sector } from '../models/erp.model';

const SECTORS: Sector[] = [
  {
    slug: 'alimentos',
    name: 'Alimentos & Restaurante',
    icon: 'restaurant',
    summary: 'Custos de cozinha e receita gerada pelo restaurante e room service.',
    entries: [
      { label: 'Insumos e hortifruti', monthlyCost: 38500, note: 'Fornecedores locais' },
      { label: 'Brigada de cozinha (salários)', monthlyCost: 42000 },
      { label: 'Adega e bar', monthlyCost: 15800 },
      { label: 'Receita do restaurante', monthlyCost: 0, monthlyRevenue: 121400 },
      { label: 'Receita de room service', monthlyCost: 0, monthlyRevenue: 18900 },
    ],
  },
  {
    slug: 'funcionarios',
    name: 'Funcionários & Salários',
    icon: 'groups',
    summary: 'Folha de pagamento, benefícios e treinamentos da equipe.',
    entries: [
      { label: 'Recepção e concierge', monthlyCost: 34200 },
      { label: 'Governança e limpeza', monthlyCost: 29800 },
      { label: 'Manutenção e jardinagem', monthlyCost: 21500 },
      { label: 'Guias e atividades', monthlyCost: 26700 },
      { label: 'Benefícios e vale-transporte', monthlyCost: 12300 },
    ],
  },
  {
    slug: 'operacao',
    name: 'Custo de Operação',
    icon: 'bolt',
    summary: 'Contas correntes que mantêm a propriedade funcionando todos os dias.',
    entries: [
      { label: 'Energia elétrica', monthlyCost: 18400 },
      { label: 'Água e saneamento', monthlyCost: 6900 },
      { label: 'Gás', monthlyCost: 4100 },
      { label: 'Internet e telefonia', monthlyCost: 2600 },
      { label: 'Lavanderia', monthlyCost: 7300 },
    ],
  },
  {
    slug: 'manutencao',
    name: 'Manutenção',
    icon: 'build',
    summary: 'Conservação de estrutura, equipamentos e áreas de lazer.',
    entries: [
      { label: 'Ar-condicionado', monthlyCost: 5200 },
      { label: 'Elevadores', monthlyCost: 3100 },
      { label: 'Piscina', monthlyCost: 4700 },
      { label: 'Jardinagem e paisagismo', monthlyCost: 6800 },
      { label: 'Pintura e reparos gerais', monthlyCost: 5600 },
    ],
  },
  {
    slug: 'marketing',
    name: 'Marketing & Divulgação',
    icon: 'campaign',
    summary: 'Aquisição de hóspedes e produção de conteúdo.',
    entries: [
      { label: 'Anúncios (mídia paga)', monthlyCost: 14200 },
      { label: 'Fotografia e filmagens', monthlyCost: 8900 },
      { label: 'Agências de viagem parceiras (comissão)', monthlyCost: 11300 },
      { label: 'Redes sociais e conteúdo', monthlyCost: 5400 },
    ],
  },
];

const OCCUPANCY: OccupancyPoint[] = [
  { month: 'Mar', occupancyRate: 58 },
  { month: 'Abr', occupancyRate: 63 },
  { month: 'Mai', occupancyRate: 71 },
  { month: 'Jun', occupancyRate: 66 },
  { month: 'Jul', occupancyRate: 82 },
  { month: 'Ago', occupancyRate: 88 },
];

@Injectable({ providedIn: 'root' })
export class ErpService {
  private readonly _sectors = signal<Sector[]>(SECTORS);
  readonly sectors = this._sectors.asReadonly();

  private readonly _occupancy = signal<OccupancyPoint[]>(OCCUPANCY);
  readonly occupancy = this._occupancy.asReadonly();

  readonly currentOccupancy = computed(() => {
    const points = this._occupancy();
    return points.length ? points[points.length - 1].occupancyRate : 0;
  });

  readonly totalMonthlyCost = computed(() =>
    this._sectors().reduce((sum, sector) => sum + sector.entries.reduce((s, e) => s + e.monthlyCost, 0), 0),
  );

  readonly totalMonthlyRevenue = computed(() =>
    this._sectors().reduce((sum, sector) => sum + sector.entries.reduce((s, e) => s + (e.monthlyRevenue ?? 0), 0), 0),
  );

  getSector(slug: string): Sector | undefined {
    return this._sectors().find((s) => s.slug === slug);
  }
}
