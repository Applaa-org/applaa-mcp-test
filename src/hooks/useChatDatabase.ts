import { useState, useEffect, useCallback } from "react";
import { Message, ChatRoom } from "@/data/chat";
import { 
  saveMessageToDB, 
  loadMessagesFromDB, 
  updateChatRoomInDB, 
  loadChatRoomsFromDB,
  initializeDatabase,
  testDatabasePersistence
} from "@/lib/database";

export const useChatDatabase = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize database on mount
  useEffect(() => {
    const initDB = async () => {
      try {
        setIsLoading(true);
        console.log("🔄 Starting database initialization...");
        
        // Initialize database with tables and sample data
        await initializeDatabase();
        
        // Test database persistence
        await testDatabasePersistence();
        
        setIsInitialized(true);
        console.log("✅ Database initialization complete");
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to initialize database";
        setError(errorMessage);
        console.error("❌ Database initialization failed:", err);
      } finally {
        setIsLoading(false);
      }
    };

    initDB();
  }, []);

  const saveMessage = useCallback(async (message: Message, roomId: string) => {
    if (!isInitialized) {
      console.warn("⚠️ Database not initialized, message not saved");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      await saveMessageToDB(message, roomId);
      console.log("✅ Message saved to database:", message.content.substring(0, 50) + "...");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to save message";
      setError(errorMessage);
      console.error("❌ Error saving message:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [isInitialized]);

  const loadMessages = useCallback(async (roomId: string): Promise<Message[]> => {
    if (!isInitialized) {
      console.warn("⚠️ Database not initialized, returning empty messages");
      return [];
    }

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
  }, [isInitialized]);

  const updateChatRoom = useCallback(async (room: ChatRoom) => {
    if (!isInitialized) {
      console.warn("⚠️ Database not initialized, room not updated");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      await updateChatRoomInDB(room);
      console.log("✅ Chat room updated:", room.name);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to update chat room";
      setError(errorMessage);
      console.error("❌ Error updating chat room:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [isInitialized]);

  const loadChatRooms = useCallback(async (): Promise<ChatRoom[]> => {
    if (!isInitialized) {
      console.warn("⚠️ Database not initialized, returning empty rooms");
      return [];
    }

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
  }, [isInitialized]);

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
    isInitialized,
    clearError
  };
};