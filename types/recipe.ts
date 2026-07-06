export interface Recipe {
  id: number;
  name: string;
  image: string;
  cookTimeMinutes?: number;
  prepTimeMinutes?: number;
  servings?: number;
  rating?: number;
  reviewCount?: number;
  tags?: string[];
  ingredients?: string[];
  instructions?: string[];
  cuisine?: string;
  difficulty?: string;
  caloriesPerServing?: number;
}
