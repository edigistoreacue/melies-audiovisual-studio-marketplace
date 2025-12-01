import { api, APIError } from "encore.dev/api";
import db from "../db";
import type { User } from "./list";

// Retrieves a user by ID.
export const get = api<{ id: number }, User>(
  { expose: true, method: "GET", path: "/users/:id" },
  async ({ id }): Promise<User> => {
    const user = await db.queryRow<{
      id: number;
      email: string;
      name: string;
      avatar: string | null;
      user_type: string;
      phone: string | null;
      bio: string | null;
      created_at: Date;
    }>`SELECT * FROM users WHERE id = ${id}`;

    if (!user) {
      throw APIError.notFound("Utilisateur non trouvé");
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      userType: user.user_type as "client" | "studio" | "admin",
      phone: user.phone,
      bio: user.bio,
      createdAt: user.created_at,
    };
  }
);
