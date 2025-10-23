import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Header from "@/components/Header";
import ChatSidebar from "@/components/ChatSidebar";
import ChatArea from "@/components/ChatArea";
import { mockChatRooms, mockMessages, Message, ChatRoom } from "@/data/chat";
import { showSuccess, showError } from "@/utils/toast";
import { useChatDatabase } from "@/hooks/useChatDatabase";

export default function Chat() {
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
  const [selectedRoomId, setSelectedRoomId] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [hasSentMessage, setHasSentMessage] = useState(false);
  const { saveMessage, loadMessages, updateChatRoom, loadChatRooms, isLoading, error, isInitialized } = useChatDatabase();

  const selectedRoom = chatRooms.find(room => room.id === selectedRoomId);

  // Load data from database on mount
  useEffect(() => {
    const loadData = async () => {
      if (!isInitialized) return;

      try {
        console.log("🔄 Loading chat data from database...");
        
        // Load chat rooms
        const rooms = await loadChatRooms();
        console.log(`✅ Loaded ${rooms.length} rooms from database`);
        
        if (rooms.length > 0) {
          setChatRooms(rooms);
          setSelectedRoomId(rooms[0].id);
          
          // Load messages for the first room
          const roomMessages = await loadMessages(rooms[0].id);
          console.log(`✅ Loaded ${roomMessages.length} messages for room ${rooms[0].id}`);
          setMessages(roomMessages);
        } else {
          // Fallback to mock data if database is empty
          console.log("⚠️ No rooms found in database, using mock data");
          setChatRooms(mockChatRooms);
          setSelectedRoomId(mockChatRooms[0].id);
          setMessages(mockMessages);
        }
      } catch (err) {
        console.error("❌ Error loading data:", err);
        showError("Failed to load chat data");
        // Fallback to mock data
        setChatRooms(mockChatRooms);
        setSelectedRoomId(mockChatRooms[0].id);
        setMessages(mockMessages);
      }
    };

    loadData();
  }, [isInitialized]);

  // Simulate real-time message updates
  useEffect(() => {
    const interval = setInterval(() => {
      setChatRooms(prev => prev.map(room => ({
        ...room,
        isOnline: Math.random() > 0.5
      })));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async (content: string) => {
    if (!isInitialized) {
      showError("Database not initialized. Please wait...");
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      userId: "currentUser",
      userName: "You",
      userAvatar: "https://picsum.photos/40/40?random=current",
      content,
      timestamp: new Date(),
      isCurrentUser: true,
      isRead: false
    };

    try {
      console.log("💾 Saving message to database:", content);
      
      // Save message to database
      await saveMessage(newMessage, selectedRoomId);
      
      // Update local state
      setMessages(prev => [...prev, newMessage]);
      
      // Update last message in room
      const updatedRoom = {
        ...selectedRoom!,
        lastMessage: content,
        lastMessageTime: new Date()
      };
      
      setChatRooms(prev => prev.map(room => 
        room.id === selectedRoomId ? updatedRoom : room
      ));
      
      // Update room in database
      await updateChatRoom(updatedRoom);

      setHasSentMessage(true);
      showSuccess("Message saved to database!");

      // Simulate receiving a response after 1-3 seconds
      setTimeout(async () => {
        const responses = [
          "That's interesting!",
          "I agree with you.",
          "Could you elaborate on that?",
          "Thanks for sharing!",
          "Let me think about that.",
          "Good point!"
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const responseMessage: Message = {
          id: (Date.now() + 1).toString(),
          userId: "user2",
          userName: selectedRoom?.name || "User",
          userAvatar: selectedRoom?.avatar || "https://picsum.photos/40/40?random=1",
          content: randomResponse,
          timestamp: new Date(),
          isCurrentUser: false,
          isRead: true
        };

        // Save response to database
        await saveMessage(responseMessage, selectedRoomId);
        
        setMessages(prev => [...prev, responseMessage]);
        showSuccess("New message received!");
      }, Math.random() * 2000 + 1000);
    } catch (err) {
      console.error("❌ Error sending message:", err);
      showError("Failed to send message");
    }
  };

  const handleRoomSelect = async (roomId: string) => {
    setSelectedRoomId(roomId);
    
    if (!isInitialized) return;

    try {
      // Load messages for the selected room
      const roomMessages = await loadMessages(roomId);
      setMessages(roomMessages);
      
      // Mark messages as read
      setMessages(prev => prev.map(msg => 
        msg.userId !== "currentUser" ? { ...msg, isRead: true } : msg
      ));
      
      // Clear unread count for this room
      setChatRooms(prev => prev.map(room => 
        room.id === roomId ? { ...room, unreadCount: 0 } : room
      ));
    } catch (err) {
      console.error("❌ Error loading room messages:", err);
      showError("Failed to load messages");
    }
  };

  const handleNewChat = () => {
    showSuccess("New chat feature coming soon!");
  };

  if (error) {
    showError(`Database error: ${error}`);
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header 
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Hidden on mobile when closed */}
        <div className={cn(
          "transition-all duration-300 ease-in-out",
          isSidebarOpen ? "w-full md:w-80" : "w-0 overflow-hidden"
        )}>
          <ChatSidebar
            chatRooms={chatRooms}
            selectedRoomId={selectedRoomId}
            onRoomSelect={handleRoomSelect}
            onNewChat={handleNewChat}
          />
        </div>
        
        {/* Chat Area */}
        <div className="flex-1 flex">
          {selectedRoom ? (
            <ChatArea
              messages={messages}
              onSendMessage={handleSendMessage}
              roomName={selectedRoom.name}
              roomAvatar={selectedRoom.avatar}
              isOnline={selectedRoom.isOnline}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {isInitialized ? "Select a conversation" : "Initializing database..."}
                </h3>
                <p className="text-gray-500">
                  {isInitialized 
                    ? "Choose a conversation from the sidebar to start messaging"
                    : "Please wait while we load your conversations..."
                  }
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {isLoading && (
        <div className="fixed bottom-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg">
          Saving to database...
        </div>
      )}
      
      {hasSentMessage && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">
          ✅ Messages are being saved to database!
        </div>
      )}
    </div>
  );
}