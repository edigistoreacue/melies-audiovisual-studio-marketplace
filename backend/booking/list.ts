import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";

export interface Booking {
  id: number;
  studioId: number;
  clientId: number;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  createdAt: Date;
}

interface ListBookingsParams {
  clientId?: Query<number>;
  studioId?: Query<number>;
  status?: Query<string>;
}

interface ListBookingsResponse {
  bookings: Booking[];
}

// Retrieves all bookings with optional filters.
export const list = api<ListBookingsParams, ListBookingsResponse>(
  { expose: true, method: "GET", path: "/bookings" },
  async (params): Promise<ListBookingsResponse> => {
    let query = "SELECT * FROM bookings WHERE 1=1";
    const queryParams: any[] = [];
    let paramIndex = 1;

    if (params.clientId !== undefined) {
      query += ` AND client_id = $${paramIndex}`;
      queryParams.push(params.clientId);
      paramIndex++;
    }

    if (params.studioId !== undefined) {
      query += ` AND studio_id = $${paramIndex}`;
      queryParams.push(params.studioId);
      paramIndex++;
    }

    if (params.status) {
      query += ` AND status = $${paramIndex}`;
      queryParams.push(params.status);
      paramIndex++;
    }

    query += " ORDER BY start_date DESC";

    const bookings = await db.rawQueryAll<{
      id: number;
      studio_id: number;
      client_id: number;
      start_date: Date;
      end_date: Date;
      total_price: number;
      status: string;
      created_at: Date;
    }>(query, ...queryParams);

    return {
      bookings: bookings.map((b) => ({
        id: b.id,
        studioId: b.studio_id,
        clientId: b.client_id,
        startDate: b.start_date,
        endDate: b.end_date,
        totalPrice: b.total_price,
        status: b.status as "pending" | "confirmed" | "cancelled" | "completed",
        createdAt: b.created_at,
      })),
    };
  }
);
