import { api } from "encore.dev/api";
import db from "../db";

export interface User {
  id: number;
  email: string;
  name: string;
  avatar: string | null;
  userType: "client" | "studio" | "admin";
  phone: string | null;
  bio: string | null;
  createdAt: Date;
}

interface ListUsersResponse {
  users: User[];
}

// Retrieves all users.
export const list = api<void, ListUsersResponse>(
  { expose: true, method: "GET", path: "/users" },
  async (): Promise<ListUsersResponse> => {
    const users = await db.queryAll<{
      id: number;
      email: string;
      name: string;
      avatar: string | null;
      user_type: string;
      phone: string | null;
      bio: string | null;
      created_at: Date;
    }>`SELECT * FROM users ORDER BY created_at DESC`;

    return {
      users: users.map((u) => ({
        id: u.id,
        email: u.email,
        name: u.name,
        avatar: u.avatar,
        userType: u.user_type as "client" | "studio" | "admin",
        phone: u.phone,
        bio: u.bio,
        createdAt: u.created_at,
      })),
    };
  }
);
