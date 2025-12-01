import { api } from "encore.dev/api";
import db from "../db";
import type { Message } from "./list";

interface SendMessageRequest {
  senderId: number;
  receiverId: number;
  content: string;
}

// Sends a new message.
export const send = api<SendMessageRequest, Message>(
  { expose: true, method: "POST", path: "/messages" },
  async (req): Promise<Message> => {
    const result = await db.queryRow<{
      id: number;
      sender_id: number;
      sender_name: string;
      sender_avatar: string | null;
      receiver_id: number;
      receiver_name: string;
      receiver_avatar: string | null;
      content: string;
      read: boolean;
      created_at: Date;
    }>`
      WITH inserted AS (
        INSERT INTO messages (sender_id, receiver_id, content)
        VALUES (${req.senderId}, ${req.receiverId}, ${req.content})
        RETURNING *
      )
      SELECT 
        i.*,
        s.name as sender_name,
        s.avatar as sender_avatar,
        r.name as receiver_name,
        r.avatar as receiver_avatar
      FROM inserted i
      JOIN users s ON i.sender_id = s.id
      JOIN users r ON i.receiver_id = r.id
    `;

    if (!result) {
      throw new Error("Échec de l'envoi du message");
    }

    return {
      id: result.id,
      senderId: result.sender_id,
      senderName: result.sender_name,
      senderAvatar: result.sender_avatar,
      receiverId: result.receiver_id,
      receiverName: result.receiver_name,
      receiverAvatar: result.receiver_avatar,
      content: result.content,
      read: result.read,
      createdAt: result.created_at,
    };
  }
);
