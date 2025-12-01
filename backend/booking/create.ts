import { api } from "encore.dev/api";
import db from "../db";
import type { Booking } from "./list";

interface CreateBookingRequest {
  studioId: number;
  clientId: number;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
}

// Creates a new booking.
export const create = api<CreateBookingRequest, Booking>(
  { expose: true, method: "POST", path: "/bookings" },
  async (req): Promise<Booking> => {
    const result = await db.queryRow<{
      id: number;
      studio_id: number;
      client_id: number;
      start_date: Date;
      end_date: Date;
      total_price: number;
      status: string;
      created_at: Date;
    }>`
      INSERT INTO bookings (studio_id, client_id, start_date, end_date, total_price, status)
      VALUES (${req.studioId}, ${req.clientId}, ${req.startDate}, ${req.endDate}, ${req.totalPrice}, 'pending')
      RETURNING *
    `;

    if (!result) {
      throw new Error("Échec de la création de la réservation");
    }

    return {
      id: result.id,
      studioId: result.studio_id,
      clientId: result.client_id,
      startDate: result.start_date,
      endDate: result.end_date,
      totalPrice: result.total_price,
      status: result.status as "pending" | "confirmed" | "cancelled" | "completed",
      createdAt: result.created_at,
    };
  }
);
