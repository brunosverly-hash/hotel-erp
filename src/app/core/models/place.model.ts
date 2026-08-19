export interface FaqItem {
  question: string;
  answer: string;
}

export interface Place {
  slug: string;
  name: string;
  kind: 'hotel' | 'viagem';
  tagline: string;
  description: string;
  location: string;
  address: string;
  heroImage: string;
  gallery: string[];
  pricePerNight: number;
  hasRestaurant: boolean;
  menuHighlights: string[];
  amenities: string[];
  faq: FaqItem[];
  bookedRanges: { start: string; end: string }[];
}
