import { useState, useEffect, useCallback } from "react";
import { Message, ChatRoom } from "@/data/chat";
import { 
  saveMessageToDB, 
  loadMessagesFromDB, 
  updateChatRoomInDB, 
  loadChatRoomsFromDB 
} from "@/lib/database";

export const useChatDatabase = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveMessage = useCallback(async (message: Message, roomId: string) => {
    try {
      setIsLoading(true);
      setError(null);
      await saveMessageToDB(message, roomId);
      console.log("✅ Message saved to database:", message.content.substring(0, 50) + "...");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to save message";
      setError(errorMessage);
      console.error("❌ Error saving message:", err);
      throw err; // Re-throw so caller can handle
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadMessages = useCallback(async (roomId: string): Promise<Message[]> => {
    try {
      setIsLoading(true);
      setError(null);
      const messages = await loadMessagesFromDB(roomId);
      console.log(`✅ Loaded ${messages.length} messages for room ${roomId}`);
      return messages;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to load messages";
      setError(errorMessage);
      console.error("❌ Error loading messages:", err);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateChatRoom = useCallback(async (room: ChatRoom) => {
    try {
      setIsLoading(true);
      setError(null);
      await updateChatRoomInDB(room);
      console.log("✅ Chat room updated:", room.name);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to update chat room";
      setError(errorMessage);
      console.error("❌ Error updating chat room:", err);
      throw err; // Re-throw so caller can handle
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadChatRooms = useCallback(async (): Promise<ChatRoom[]> => {
    try {
      setIsLoading(true);
      setError(null);
      const rooms = await loadChatRoomsFromDB();
      console.log(`✅ Loaded ${rooms.length} chat rooms from database`);
      return rooms;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to load chat rooms";
      setError(errorMessage);
      console.error("❌ Error loading chat rooms:", err);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Clear error function
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    saveMessage,
    loadMessages,
    updateChatRoom,
    loadChatRooms,
    isLoading,
    error,
    clearError
  };
};