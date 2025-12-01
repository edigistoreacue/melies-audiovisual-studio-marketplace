import { api, APIError } from "encore.dev/api";
import db from "../db";
import type { Studio } from "./list";

export interface Equipment {
  id: number;
  studioId: number;
  name: string;
  icon: string;
}

export interface StudioDetails extends Studio {
  equipment: Equipment[];
}

// Retrieves a studio by ID with equipment details.
export const get = api<{ id: number }, StudioDetails>(
  { expose: true, method: "GET", path: "/studios/:id" },
  async ({ id }): Promise<StudioDetails> => {
    const studio = await db.queryRow<{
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
    }>`SELECT * FROM studios WHERE id = ${id}`;

    if (!studio) {
      throw APIError.notFound("Studio non trouvé");
    }

    const equipment = await db.queryAll<{
      id: number;
      studio_id: number;
      name: string;
      icon: string;
    }>`SELECT * FROM equipment WHERE studio_id = ${id}`;

    return {
      id: studio.id,
      ownerId: studio.owner_id,
      name: studio.name,
      description: studio.description,
      category: studio.category,
      city: studio.city,
      address: studio.address,
      pricePerHour: studio.price_per_hour,
      mainImage: studio.main_image,
      images: studio.images,
      rating: studio.rating,
      reviewCount: studio.review_count,
      createdAt: studio.created_at,
      equipment: equipment.map((e) => ({
        id: e.id,
        studioId: e.studio_id,
        name: e.name,
        icon: e.icon,
      })),
    };
  }
);
