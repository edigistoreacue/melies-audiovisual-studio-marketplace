import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";

export interface Review {
  id: number;
  studioId: number;
  userId: number;
  userName: string;
  userAvatar: string | null;
  bookingId: number;
  rating: number;
  comment: string | null;
  createdAt: Date;
}

interface ListReviewsParams {
  studioId: Query<number>;
}

interface ListReviewsResponse {
  reviews: Review[];
}

// Retrieves all reviews for a studio.
export const list = api<ListReviewsParams, ListReviewsResponse>(
  { expose: true, method: "GET", path: "/reviews" },
  async ({ studioId }): Promise<ListReviewsResponse> => {
    const reviews = await db.queryAll<{
      id: number;
      studio_id: number;
      user_id: number;
      user_name: string;
      user_avatar: string | null;
      booking_id: number;
      rating: number;
      comment: string | null;
      created_at: Date;
    }>`
      SELECT r.*, u.name as user_name, u.avatar as user_avatar
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.studio_id = ${studioId}
      ORDER BY r.created_at DESC
    `;

    return {
      reviews: reviews.map((r) => ({
        id: r.id,
        studioId: r.studio_id,
        userId: r.user_id,
        userName: r.user_name,
        userAvatar: r.user_avatar,
        bookingId: r.booking_id,
        rating: r.rating,
        comment: r.comment,
        createdAt: r.created_at,
      })),
    };
  }
);
