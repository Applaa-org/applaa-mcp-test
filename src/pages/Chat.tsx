import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Header from "@/components/Header";
import ChatSidebar from "@/components/ChatSidebar";
import ChatArea from "@/components/ChatArea";
import { mockChatRooms, mockMessages, Message, ChatRoom } from "@/data/chat";
import { showSuccess, showError } from "@/utils/toast";
import { useChatDatabase } from "@/hooks/useChatDatabase";

export default function Chat() {
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>(mockChatRooms);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(mockChatRooms[0].id);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { saveMessage, updateChatRoom, isLoading, error } = useChatDatabase();

  const selectedRoom = chatRooms.find(room => room.id === selectedRoomId);

  useEffect(() => {
    // Simulate real-time message updates
    const interval = setInterval(() => {
      // Randomly update online status
      setChatRooms(prev => prev.map(room => ({
        ...room,
        isOnline: Math.random() > 0.5
      })));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async (content: string) => {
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
  };

  const handleRoomSelect = (roomId: string) => {
    setSelectedRoomId(roomId);
    // Mark messages as read
    setMessages(prev => prev.map(msg => 
      msg.userId !== "currentUser" ? { ...msg, isRead: true } : msg
    ));
    // Clear unread count for this room
    setChatRooms(prev => prev.map(room => 
      room.id === roomId ? { ...room, unreadCount: 0 } : room
    ));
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
              messages={messages.filter(msg => 
                selectedRoom.participants.includes(msg.userId) || 
                msg.userId === "currentUser"
              )}
              onSendMessage={handleSendMessage}
              roomName={selectedRoom.name}
              roomAvatar={selectedRoom.avatar}
              isOnline={selectedRoom.isOnline}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Select a conversation
                </h3>
                <p className="text-gray-500">
                  Choose a conversation from the sidebar to start messaging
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
    </div>
  );
}