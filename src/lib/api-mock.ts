import { Message, ChatRoom } from "@/data/chat";

// Mock database storage (in-memory for now, but structured like real API calls)
let mockMessagesDB: Message[] = [];
let mockChatRoomsDB: ChatRoom[] = [];

// Initialize with some data
export const initializeMockDB = () => {
  mockMessagesDB = [
    {
      id: "1",
      userId: "user2",
      userName: "Sarah Chen",
      userAvatar: "https://picsum.photos/40/40?random=1",
      content: "Hey! How's the project going?",
      timestamp: new Date(Date.now() - 3600000),
      isCurrentUser: false,
      isRead: true
    },
    {
      id: "2",
      userId: "currentUser",
      userName: "You",
      userAvatar: "https://picsum.photos/40/40?random=current",
      content: "It's going great! Just finished the UI components.",
      timestamp: new Date(Date.now() - 3000000),
      isCurrentUser: true,
      isRead: true
    }
  ];

  mockChatRoomsDB = [
    {
      id: "room1",
      name: "Sarah Chen",
      avatar: "https://picsum.photos/50/50?random=1",
      lastMessage: "I'll send you the demo link in a few minutes.",
      lastMessageTime: new Date(Date.now() - 1800000),
      unreadCount: 0,
      participants: ["currentUser", "user2"],
      isOnline: true
    }
  ];
};

// Mock API calls that simulate database operations
export const saveMessageAPI = async (message: any): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newMessage: Message = {
        id: message.id,
        userId: message.user_id,
        userName: message.user_name,
        userAvatar: message.user_avatar,
        content: message.content,
        timestamp: new Date(message.timestamp),
        isCurrentUser: message.is_current_user,
        isRead: message.is_read
      };
      
      mockMessagesDB.push(newMessage);
      console.log("Message saved to mock database:", newMessage);
      resolve();
    }, 100); // Simulate network delay
  });
};

export const loadMessagesAPI = async (roomId: string): Promise<Message[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Filter messages for the specific room (simplified for demo)
      const roomMessages = mockMessagesDB.filter(msg => 
        roomId === "room1" || roomId === "room2"
      );
      console.log("Messages loaded from mock database for room", roomId, ":", roomMessages);
      resolve(roomMessages);
    }, 150); // Simulate network delay
  });
};

export const updateChatRoomAPI = async (room: any): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const roomIndex = mockChatRoomsDB.findIndex(r => r.id === room.id);
      if (roomIndex !== -1) {
        const updatedRoom: ChatRoom = {
          id: room.id,
          name: room.name,
          avatar: room.avatar,
          lastMessage: room.last_message,
          lastMessageTime: new Date(room.last_message_time),
          unreadCount: room.unread_count,
          participants: room.participants.split(","),
          isOnline: room.is_online
        };
        
        mockChatRoomsDB[roomIndex] = updatedRoom;
        console.log("Chat room updated in mock database:", updatedRoom);
      }
      resolve();
    }, 100); // Simulate network delay
  });
};

export const loadChatRoomsAPI = async (): Promise<ChatRoom[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Chat rooms loaded from mock database:", mockChatRoomsDB);
      resolve([...mockChatRoomsDB]);
    }, 150); // Simulate network delay
  });
};

// Initialize the mock database
initializeMockDB();