import { useState } from "react";
import { Search, Plus, MoreVertical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { ChatRoom } from "@/data/chat";

interface ChatSidebarProps {
  chatRooms: ChatRoom[];
  selectedRoomId: string;
  onRoomSelect: (roomId: string) => void;
  onNewChat?: () => void;
}

export default function ChatSidebar({ 
  chatRooms, 
  selectedRoomId, 
  onRoomSelect, 
  onNewChat 
}: ChatSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRooms = chatRooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    if (days < 7) return `${days}d`;
    return date.toLocaleDateString();
  };

  return (
    <div className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-full bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <Button 
            size="icon" 
            className="bg-blue-500 hover:bg-blue-600"
            onClick={onNewChat}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              onClick={() => onRoomSelect(room.id)}
              className={cn(
                "flex items-center p-3 rounded-lg cursor-pointer transition-colors mb-1",
                selectedRoomId === room.id
                  ? "bg-blue-50 border border-blue-200"
                  : "hover:bg-gray-50"
              )}
            >
              <div className="relative mr-3">
                <img
                  src={room.avatar}
                  alt={room.name}
                  className="w-12 h-12 rounded-full"
                />
                {room.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium text-gray-900 truncate">
                    {room.name}
                  </h3>
                  <span className="text-xs text-gray-500">
                    {formatTime(room.lastMessageTime)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 truncate">
                  {room.lastMessage}
                </p>
              </div>
              
              {room.unreadCount > 0 && (
                <div className="ml-2 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {room.unreadCount}
                </div>
              )}
              
              <Button
                variant="ghost"
                size="icon"
                className="ml-2 h-6 w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  // Handle more options
                }}
              >
                <MoreVertical className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}