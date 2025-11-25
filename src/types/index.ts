export interface Car {
  id: string;
  brand: string;
  model: string;
  type: CarType;
  seats: number;
  priceRange: PriceRange;
  fuelType: FuelType;
  size: CarSize;
  features: string[];
  image?: string;
}

export type CarType = 'hatchback' | 'sedan' | 'suv' | 'coupe' | 'wagon' | 'minivan' | 'pickup';
export type PriceRange = 'budget' | 'mid' | 'premium' | 'luxury';
export type FuelType = 'petrol' | 'diesel' | 'hybrid' | 'electric';
export type CarSize = 'small' | 'medium' | 'large';

export interface QuestionAnswer {
  id: string;
  label: string;
  value: any;
}

export interface Question {
  id: string;
  title: string;
  type: 'single' | 'multiple';
  answers: QuestionAnswer[];
}

export interface UserPreferences {
  seats?: string;
  carType?: CarType[];
  priceRange?: PriceRange | 'unknown';
  fuelType?: FuelType[];
  size?: CarSize[];
  usage?: string;
  experience?: string;
}

export interface Recommendation {
  score: number;
  reasoning: string[];
  recommendedCars: Car[];
}