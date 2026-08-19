import { Injectable, signal } from '@angular/core';
import { Place } from '../models/place.model';

const PLACES: Place[] = [
  {
    slug: 'serra-do-veu',
    name: 'Vireo Serra do Véu',
    kind: 'hotel',
    tagline: 'Suítes de pedra e lareira acesa entre a neblina da serra.',
    description:
      'Um refúgio de 18 suítes encravado na encosta, construído em pedra local e madeira de reflorestamento. As manhãs começam com neblina baixa sobre o vale e terminam com fondue diante da lareira.',
    location: 'Serra do Véu, MG',
    address: 'Estrada do Mirante, km 7 — Serra do Véu, MG',
    heroImage: 'https://picsum.photos/seed/serra-do-veu-hero/1600/1000',
    gallery: [
      'https://picsum.photos/seed/serra-do-veu-1/800/600',
      'https://picsum.photos/seed/serra-do-veu-2/800/600',
      'https://picsum.photos/seed/serra-do-veu-3/800/600',
    ],
    pricePerNight: 890,
    hasRestaurant: true,
    menuHighlights: ['Truta do rio ao capim-limão', 'Fondue de queijos da serra', 'Pão de fermentação natural diário'],
    amenities: ['Lareira em todas as suítes', 'Trilhas guiadas', 'Spa com águas termais', 'Observatório de estrelas'],
    faq: [
      {
        question: 'O hotel é adequado para crianças?',
        answer: 'Sim, recebemos famílias a partir de 6 anos. Trilhas e observatório têm roteiros específicos para crianças.',
      },
      {
        question: 'Há transporte a partir da cidade mais próxima?',
        answer: 'Oferecemos transfer privativo a partir de Extrema (MG), mediante reserva com 48h de antecedência.',
      },
      {
        question: 'Os pets são bem-vindos?',
        answer: 'Aceitamos pets de pequeno porte em suítes térreas específicas, com taxa adicional.',
      },
    ],
    bookedRanges: [
      { start: '2026-08-20', end: '2026-08-24' },
      { start: '2026-09-05', end: '2026-09-10' },
    ],
  },
  {
    slug: 'costa-ostra',
    name: 'Vireo Costa Ostra',
    kind: 'hotel',
    tagline: 'Bangalôs de frente para o mar, na maré baixa da vila de pescadores.',
    description:
      'Doze bangalôs sobre pilotis, de frente para uma baía calma. A vila de pescadores ao lado fornece o peixe do dia e o ritmo lento da estadia.',
    location: 'Costa Ostra, BA',
    address: 'Praia da Enseada, s/n — Vila de Costa Ostra, BA',
    heroImage: 'https://picsum.photos/seed/costa-ostra-hero/1600/1000',
    gallery: [
      'https://picsum.photos/seed/costa-ostra-1/800/600',
      'https://picsum.photos/seed/costa-ostra-2/800/600',
      'https://picsum.photos/seed/costa-ostra-3/800/600',
    ],
    pricePerNight: 1240,
    hasRestaurant: true,
    menuHighlights: ['Ostras da baía in natura', 'Moqueca de peixe branco', 'Sorvete de fruta-pão'],
    amenities: ['Bangalôs sobre a água', 'Passeio de saveiro ao pôr do sol', 'Piscina de água salgada', 'Aulas de culinária local'],
    faq: [
      {
        question: 'Qual a melhor época para visitar?',
        answer: 'De abril a setembro o mar está mais calmo, ideal para o passeio de saveiro e mergulho livre.',
      },
      {
        question: 'O café da manhã está incluso?',
        answer: 'Sim, café da manhã e um lanche da tarde estão inclusos em todas as diárias.',
      },
      {
        question: 'Existe Wi-Fi nos bangalôs?',
        answer: 'Sim, com sinal reforçado nas áreas comuns; nos bangalôs o sinal é intencionalmente mais discreto.',
      },
    ],
    bookedRanges: [
      { start: '2026-08-15', end: '2026-08-18' },
      { start: '2026-10-01', end: '2026-10-07' },
    ],
  },
  {
    slug: 'deserto-de-sal',
    name: 'Vireo Deserto de Sal',
    kind: 'viagem',
    tagline: 'Roteiro de 5 dias por salares e vulcões, com acampamento de luxo.',
    description:
      'Roteiro guiado por salares brancos e vulcões adormecidos, com noites em tendas equipadas e um observatório astronômico privativo em cada parada.',
    location: 'Altiplano, Deserto de Sal',
    address: 'Ponto de encontro: Terminal de San Rafael — Altiplano',
    heroImage: 'https://picsum.photos/seed/deserto-de-sal-hero/1600/1000',
    gallery: [
      'https://picsum.photos/seed/deserto-de-sal-1/800/600',
      'https://picsum.photos/seed/deserto-de-sal-2/800/600',
      'https://picsum.photos/seed/deserto-de-sal-3/800/600',
    ],
    pricePerNight: 1580,
    hasRestaurant: true,
    menuHighlights: ['Quinoa do altiplano com cordeiro', 'Chá de coca e ervas locais', 'Pão de sal cozido em brasa'],
    amenities: ['Tendas com cama king', 'Guia certificado em astronomia', 'Banheira de imersão ao ar livre', 'Transporte 4x4 incluso'],
    faq: [
      {
        question: 'O roteiro inclui todas as refeições?',
        answer: 'Sim, café da manhã, almoço e jantar estão inclusos durante os 5 dias de roteiro.',
      },
      {
        question: 'É preciso experiência prévia em altitude?',
        answer: 'Não, mas recomendamos 2 dias de aclimatação antes do início e acompanhamento médico disponível 24h.',
      },
      {
        question: 'Quantas pessoas por grupo?',
        answer: 'Grupos fechados de até 8 pessoas, garantindo atenção próxima do guia.',
      },
    ],
    bookedRanges: [
      { start: '2026-08-25', end: '2026-08-30' },
      { start: '2026-09-15', end: '2026-09-20' },
    ],
  },
];

@Injectable({ providedIn: 'root' })
export class PlacesService {
  private readonly _places = signal<Place[]>(PLACES);
  readonly places = this._places.asReadonly();

  getBySlug(slug: string): Place | undefined {
    return this._places().find((p) => p.slug === slug);
  }
}
