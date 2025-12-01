import { api } from "encore.dev/api";

export interface Category {
  name: string;
  icon: string;
  count: number;
}

interface CategoriesResponse {
  categories: Category[];
}

// Retrieves all studio categories.
export const categories = api<void, CategoriesResponse>(
  { expose: true, method: "GET", path: "/studios/categories" },
  async (): Promise<CategoriesResponse> => {
    return {
      categories: [
        { name: "Enregistrement", icon: "Mic", count: 12 },
        { name: "Plateau TV", icon: "Tv", count: 8 },
        { name: "Studio Photo", icon: "Camera", count: 15 },
        { name: "Casting", icon: "Users", count: 6 },
        { name: "Montage", icon: "Film", count: 10 },
        { name: "Projection", icon: "Projector", count: 4 },
      ],
    };
  }
);
