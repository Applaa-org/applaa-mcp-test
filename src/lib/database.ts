import { Message, ChatRoom } from "@/data/chat";
import { 
  saveMessageAPI, 
  loadMessagesAPI, 
  updateChatRoomAPI, 
  loadChatRoomsAPI 
} from "./api-mock";

// Message database operations
export const saveMessageToDB = async (message: Message, roomId: string): Promise<void> => {
  try {
    // Convert Message interface to API format
    const apiMessage = {
      id: message.id,
      user_id: message.userId,
      user_name: message.userName,
      user_avatar: message.userAvatar,
      content: message.content,
      timestamp: message.timestamp.toISOString(),
      is_current_user: message.isCurrentUser || false,
      is_read: message.isRead || false
    };
    
    await saveMessageAPI(apiMessage);
    console.log("Message saved successfully:", message.content);
  } catch (error) {
    console.error("Error saving message to database:", error);
    throw error;
  }
};

export const loadMessagesFromDB = async (roomId: string): Promise<Message[]> => {
  try {
    return await loadMessagesAPI(roomId);
  } catch (error) {
    console.error("Error loading messages from database:", error);
    return [];
  }
};

// Chat room database operations
export const updateChatRoomInDB = async (room: ChatRoom): Promise<void> => {
  try {
    // Convert ChatRoom interface to API format
    const apiRoom = {
      id: room.id,
      name: room.name,
      avatar: room.avatar,
      last_message: room.lastMessage,
      last_message_time: room.lastMessageTime.toISOString(),
      unread_count: room.unreadCount,
      participants: room.participants.join(","),
      is_online: room.isOnline || false
    };
    
    await updateChatRoomAPI(apiRoom);
    console.log("Chat room updated successfully:", room.name);
  } catch (error) {
    console.error("Error updating chat room in database:", error);
    throw error;
  }
};

export const loadChatRoomsFromDB = async (): Promise<ChatRoom[]> => {
  try {
    return await loadChatRoomsAPI();
  } catch (error) {
    console.error("Error loading chat rooms from database:", error);
    return [];
  }
};