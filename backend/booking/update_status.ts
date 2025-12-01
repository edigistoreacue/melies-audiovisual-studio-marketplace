import { api, APIError } from "encore.dev/api";
import db from "../db";

interface UpdateStatusRequest {
  id: number;
  status: "pending" | "confirmed" | "cancelled" | "completed";
}

interface UpdateStatusResponse {
  success: boolean;
}

// Updates the status of a booking.
export const updateStatus = api<UpdateStatusRequest, UpdateStatusResponse>(
  { expose: true, method: "PATCH", path: "/bookings/:id/status" },
  async (req): Promise<UpdateStatusResponse> => {
    const result = await db.queryRow<{ id: number }>`
      UPDATE bookings
      SET status = ${req.status}
      WHERE id = ${req.id}
      RETURNING id
    `;

    if (!result) {
      throw APIError.notFound("Réservation non trouvée");
    }

    return { success: true };
  }
);
