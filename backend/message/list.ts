import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";

export interface Message {
  id: number;
  senderId: number;
  senderName: string;
  senderAvatar: string | null;
  receiverId: number;
  receiverName: string;
  receiverAvatar: string | null;
  content: string;
  read: boolean;
  createdAt: Date;
}

interface ListMessagesParams {
  userId: Query<number>;
}

interface ListMessagesResponse {
  messages: Message[];
}

// Retrieves all messages for a user.
export const list = api<ListMessagesParams, ListMessagesResponse>(
  { expose: true, method: "GET", path: "/messages" },
  async ({ userId }): Promise<ListMessagesResponse> => {
    const messages = await db.queryAll<{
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
      SELECT 
        m.*,
        s.name as sender_name,
        s.avatar as sender_avatar,
        r.name as receiver_name,
        r.avatar as receiver_avatar
      FROM messages m
      JOIN users s ON m.sender_id = s.id
      JOIN users r ON m.receiver_id = r.id
      WHERE m.sender_id = ${userId} OR m.receiver_id = ${userId}
      ORDER BY m.created_at DESC
    `;

    return {
      messages: messages.map((m) => ({
        id: m.id,
        senderId: m.sender_id,
        senderName: m.sender_name,
        senderAvatar: m.sender_avatar,
        receiverId: m.receiver_id,
        receiverName: m.receiver_name,
        receiverAvatar: m.receiver_avatar,
        content: m.content,
        read: m.read,
        createdAt: m.created_at,
      })),
    };
  }
);
