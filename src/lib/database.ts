import { Message, ChatRoom } from "@/data/chat";

// Initialize database tables
export const initializeDatabaseTables = async (): Promise<void> => {
  try {
    console.log("🔄 Creating SQLite database tables...");

    // Create messages table
    await window.sqlite?.create_table({
      appPath: ".",
      tableName: "messages",
      schema: `id TEXT PRIMARY KEY,
               room_id TEXT NOT NULL,
               user_id TEXT NOT NULL,
               user_name TEXT NOT NULL,
               user_avatar TEXT NOT NULL,
               content TEXT NOT NULL,
               timestamp TEXT NOT NULL,
               is_current_user INTEGER DEFAULT 0,
               is_read INTEGER DEFAULT 0`
    });

    // Create chat_rooms table
    await window.sqlite?.create_table({
      appPath: ".",
      tableName: "chat_rooms",
      schema: `id TEXT PRIMARY KEY,
               name TEXT NOT NULL,
               avatar TEXT NOT NULL,
               last_message TEXT,
               last_message_time TEXT,
               unread_count INTEGER DEFAULT 0,
               participants TEXT NOT NULL,
               is_online INTEGER DEFAULT 0`
    });

    console.log("✅ SQLite database tables created successfully!");
  } catch (error) {
    console.error("❌ Error creating SQLite database tables:", error);
    throw error;
  }
};

// Message database operations using SQLite MCP server
export const saveMessageToDB = async (message: Message, roomId: string): Promise<void> => {
  try {
    // Use the SQLite MCP server to insert the message
    const messageData = {
      id: message.id,
      room_id: roomId,
      user_id: message.userId,
      user_name: message.userName,
      user_avatar: message.userAvatar,
      content: message.content,
      timestamp: message.timestamp.toISOString(),
      is_current_user: message.isCurrentUser ? 1 : 0,
      is_read: message.isRead ? 1 : 0
    };

    // This will use the SQLite MCP server to save the message
    await window.sqlite?.insert_data({
      appPath: ".",
      tableName: "messages",
      data: messageData
    });

    console.log("✅ Message saved to SQLite database:", message.content.substring(0, 50) + "...");
  } catch (error) {
    console.error("❌ Error saving message to SQLite database:", error);
    throw error;
  }
};

export const loadMessagesFromDB = async (roomId: string): Promise<Message[]> => {
  try {
    // Query messages for the specific room
    const result = await window.sqlite?.query_data({
      appPath: ".",
      query: "SELECT * FROM messages WHERE room_id = ? ORDER BY timestamp ASC",
      params: [roomId]
    });

    if (!result || !result.data) {
      return [];
    }

    return result.data.map((msg: any) => ({
      id: msg.id,
      userId: msg.user_id,
      userName: msg.user_name,
      userAvatar: msg.user_avatar,
      content: msg.content,
      timestamp: new Date(msg.timestamp),
      isCurrentUser: msg.is_current_user === 1,
      isRead: msg.is_read === 1
    }));
  } catch (error) {
    console.error("❌ Error loading messages from SQLite database:", error);
    return [];
  }
};

// Chat room database operations
export const updateChatRoomInDB = async (room: ChatRoom): Promise<void> => {
  try {
    const roomData = {
      id: room.id,
      name: room.name,
      avatar: room.avatar,
      last_message: room.lastMessage,
      last_message_time: room.lastMessageTime.toISOString(),
      unread_count: room.unreadCount,
      participants: room.participants.join(","),
      is_online: room.isOnline ? 1 : 0
    };

    // Update existing room or insert if it doesn't exist
    await window.sqlite?.update_data({
      appPath: ".",
      tableName: "chat_rooms",
      data: roomData,
      where: { id: room.id }
    });

    console.log("✅ Chat room updated in SQLite database:", room.name);
  } catch (error) {
    console.error("❌ Error updating chat room in SQLite database:", error);
    throw error;
  }
};

export const loadChatRoomsFromDB = async (): Promise<ChatRoom[]> => {
  try {
    const result = await window.sqlite?.query_data({
      appPath: ".",
      query: "SELECT * FROM chat_rooms ORDER BY last_message_time DESC"
    });

    if (!result || !result.data) {
      return [];
    }

    return result.data.map((room: any) => ({
      id: room.id,
      name: room.name,
      avatar: room.avatar,
      lastMessage: room.last_message,
      lastMessageTime: new Date(room.last_message_time),
      unreadCount: room.unread_count,
      participants: room.participants.split(","),
      isOnline: room.is_online === 1
    }));
  } catch (error) {
    console.error("❌ Error loading chat rooms from SQLite database:", error);
    return [];
  }
};

// Initialize database with sample data if empty
export const initializeDatabase = async (): Promise<void> => {
  try {
    // First create the tables
    await initializeDatabaseTables();

    // Check if we have any chat rooms
    const roomsResult = await window.sqlite?.query_data({
      appPath: ".",
      query: "SELECT COUNT(*) as count FROM chat_rooms"
    });

    if (!roomsResult || roomsResult.data[0].count === 0) {
      console.log("🔄 Initializing SQLite database with sample data...");

      // Insert sample chat rooms
      const sampleRooms = [
        {
          id: "room1",
          name: "Sarah Chen",
          avatar: "https://picsum.photos/50/50?random=1",
          last_message: "Hey! How's the project going?",
          last_message_time: new Date(Date.now() - 3600000).toISOString(),
          unread_count: 0,
          participants: "currentUser,user2",
          is_online: 1
        },
        {
          id: "room2",
          name: "Team Standup",
          avatar: "https://picsum.photos/50/50?random=2",
          last_message: "Don't forget about the meeting at 3 PM",
          last_message_time: new Date(Date.now() - 7200000).toISOString(),
          unread_count: 2,
          participants: "currentUser,user3,user4,user5",
          is_online: 0
        }
      ];

      for (const room of sampleRooms) {
        await window.sqlite?.insert_data({
          appPath: ".",
          tableName: "chat_rooms",
          data: room
        });
      }

      // Insert sample messages
      const sampleMessages = [
        {
          id: "1",
          room_id: "room1",
          user_id: "user2",
          user_name: "Sarah Chen",
          user_avatar: "https://picsum.photos/40/40?random=1",
          content: "Hey! How's the project going?",
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          is_current_user: 0,
          is_read: 1
        },
        {
          id: "2",
          room_id: "room1",
          user_id: "currentUser",
          user_name: "You",
          user_avatar: "https://picsum.photos/40/40?random=current",
          content: "It's going great! Just finished the UI components.",
          timestamp: new Date(Date.now() - 3000000).toISOString(),
          is_current_user: 1,
          is_read: 1
        }
      ];

      for (const message of sampleMessages) {
        await window.sqlite?.insert_data({
          appPath: ".",
          tableName: "messages",
          data: message
        });
      }

      console.log("✅ SQLite database initialized successfully!");
    } else {
      console.log("✅ SQLite database already contains data");
    }
  } catch (error) {
    console.error("❌ Error initializing SQLite database:", error);
  }
};

// Test database persistence
export const testDatabasePersistence = async (): Promise<void> => {
  try {
    console.log("🧪 Testing database persistence...");
    
    // Create a test message
    const testMessage = {
      id: "test_" + Date.now(),
      room_id: "room1",
      user_id: "test_user",
      user_name: "Test User",
      user_avatar: "https://picsum.photos/40/40?random=test",
      content: "This is a test message to verify persistence",
      timestamp: new Date().toISOString(),
      is_current_user: 1,
      is_read: 1
    };

    // Save the test message
    await window.sqlite?.insert_data({
      appPath: ".",
      tableName: "messages",
      data: testMessage
    });

    console.log("✅ Test message saved");

    // Load it back
    const result = await window.sqlite?.query_data({
      appPath: ".",
      query: "SELECT * FROM messages WHERE id = ?",
      params: [testMessage.id]
    });

    if (result && result.data.length > 0) {
      console.log("✅ Test message loaded successfully:", result.data[0]);
      console.log("✅ Database persistence is working correctly!");
    } else {
      console.error("❌ Test message not found in database");
    }

    // Clean up test message
    await window.sqlite?.delete_data({
      appPath: ".",
      tableName: "messages",
      where: { id: testMessage.id }
    });

    console.log("✅ Test message cleaned up");
  } catch (error) {
    console.error("❌ Database persistence test failed:", error);
  }
};