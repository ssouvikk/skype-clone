// Shared types consumed by web & backend

export type UserId = string;
export type ConversationId = string;
export type MessageId = string;

export interface UserProfile {
  id: UserId;
  displayName: string;
  avatarUrl?: string;
  presence: "online" | "away" | "offline";
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: MessageId;
  conversationId: ConversationId;
  senderId: UserId;
  kind: "text" | "image" | "file";
  body?: string;
  fileUrl?: string;
  createdAt: string;
  editedAt?: string;
  deliveredAt?: string;
  readAt?: string;
}

export interface TurnCredentials {
  username: string;
  credential: string;
  ttlSeconds: number;
  uris: string[];
}
