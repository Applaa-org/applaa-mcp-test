import { useState } from "react";
import { MoreVertical, Check, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Message } from "@/data/chat";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: Message;
  onReact?: (messageId: string, emoji: string) => void;
  onReply?: (messageId: string) => void;
  onDelete?: (messageId: string) => void;
}

export default function MessageBubble({ 
  message, 
  onReact, 
  onReply, 
  onDelete 
}: MessageBubbleProps) {
  const [showMenu, setShowMenu] = useState(false);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={cn(
      "flex mb-4",
      message.isCurrentUser ? "justify-end" : "justify-start"
    )}>
      <div className={cn(
        "flex max-w-xs lg:max-w-md",
        message.isCurrentUser ? "flex-row-reverse" : "flex-row"
      )}>
        {!message.isCurrentUser && (
          <img
            src={message.userAvatar}
            alt={message.userName}
            className="w-8 h-8 rounded-full mr-3 mt-1"
          />
        )}
        
        <div className={cn(
          "relative group",
          message.isCurrentUser ? "ml-3" : "mr-3"
        )}>
          <div className={cn(
            "px-4 py-2 rounded-2xl",
            message.isCurrentUser
              ? "bg-blue-500 text-white rounded-br-sm"
              : "bg-gray-100 text-gray-900 rounded-bl-sm"
          )}>
            {!message.isCurrentUser && (
              <p className="text-xs font-medium mb-1">{message.userName}</p>
            )}
            <p className="text-sm">{message.content}</p>
            <div className={cn(
              "flex items-center justify-end mt-1",
              message.isCurrentUser ? "text-blue-100" : "text-gray-500"
            )}>
              <span className="text-xs">{formatTime(message.timestamp)}</span>
              {message.isCurrentUser && (
                <span className="ml-1">
                  {message.isRead ? (
                    <CheckCheck className="h-3 w-3" />
                  ) : (
                    <Check className="h-3 w-3" />
                  )}
                </span>
              )}
            </div>
          </div>
          
          <div className={cn(
            "absolute top-0 opacity-0 group-hover:opacity-100 transition-opacity",
            message.isCurrentUser ? "-left-8" : "-right-8"
          )}>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setShowMenu(!showMenu)}
            >
              <MoreVertical className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}