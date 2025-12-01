import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";

export interface Studio {
  id: number;
  ownerId: number;
  name: string;
  description: string;
  category: string;
  city: string;
  address: string;
  pricePerHour: number;
  mainImage: string;
  images: string[];
  rating: number;
  reviewCount: number;
  createdAt: Date;
}

interface ListStudiosParams {
  city?: Query<string>;
  category?: Query<string>;
  minPrice?: Query<number>;
  maxPrice?: Query<number>;
}

interface ListStudiosResponse {
  studios: Studio[];
}

// Retrieves all studios with optional filters.
export const list = api<ListStudiosParams, ListStudiosResponse>(
  { expose: true, method: "GET", path: "/studios" },
  async (params): Promise<ListStudiosResponse> => {
    let query = "SELECT * FROM studios WHERE 1=1";
    const queryParams: any[] = [];
    let paramIndex = 1;

    if (params.city) {
      query += ` AND LOWER(city) LIKE LOWER($${paramIndex})`;
      queryParams.push(`%${params.city}%`);
      paramIndex++;
    }

    if (params.category) {
      query += ` AND category = $${paramIndex}`;
      queryParams.push(params.category);
      paramIndex++;
    }

    if (params.minPrice !== undefined) {
      query += ` AND price_per_hour >= $${paramIndex}`;
      queryParams.push(params.minPrice);
      paramIndex++;
    }

    if (params.maxPrice !== undefined) {
      query += ` AND price_per_hour <= $${paramIndex}`;
      queryParams.push(params.maxPrice);
      paramIndex++;
    }

    query += " ORDER BY rating DESC, review_count DESC";

    const studios = await db.rawQueryAll<{
      id: number;
      owner_id: number;
      name: string;
      description: string;
      category: string;
      city: string;
      address: string;
      price_per_hour: number;
      main_image: string;
      images: string[];
      rating: number;
      review_count: number;
      created_at: Date;
    }>(query, ...queryParams);

    return {
      studios: studios.map((s) => ({
        id: s.id,
        ownerId: s.owner_id,
        name: s.name,
        description: s.description,
        category: s.category,
        city: s.city,
        address: s.address,
        pricePerHour: s.price_per_hour,
        mainImage: s.main_image,
        images: s.images,
        rating: s.rating,
        reviewCount: s.review_count,
        createdAt: s.created_at,
      })),
    };
  }
);
