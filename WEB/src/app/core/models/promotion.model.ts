export interface Promotion {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  eventDate?: string;
  discount: number;
  validUntil: string;
}