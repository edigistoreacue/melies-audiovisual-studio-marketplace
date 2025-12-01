import { api, APIError } from "encore.dev/api";
import db from "../db";

interface MarkReadRequest {
  id: number;
}

interface MarkReadResponse {
  success: boolean;
}

// Marks a message as read.
export const markRead = api<MarkReadRequest, MarkReadResponse>(
  { expose: true, method: "PATCH", path: "/messages/:id/read" },
  async ({ id }): Promise<MarkReadResponse> => {
    const result = await db.queryRow<{ id: number }>`
      UPDATE messages
      SET read = true
      WHERE id = ${id}
      RETURNING id
    `;

    if (!result) {
      throw APIError.notFound("Message non trouvé");
    }

    return { success: true };
  }
);
