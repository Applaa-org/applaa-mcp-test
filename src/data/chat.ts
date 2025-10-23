export interface Message {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: Date;
  isCurrentUser?: boolean;
  isRead?: boolean;
}

export interface ChatRoom {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  participants: string[];
  isOnline?: boolean;
}

export const mockMessages: Message[] = [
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
  },
  {
    id: "3",
    userId: "user2",
    userName: "Sarah Chen",
    userAvatar: "https://picsum.photos/40/40?random=1",
    content: "That's awesome! Can't wait to see it.",
    timestamp: new Date(Date.now() - 2400000),
    isCurrentUser: false,
    isRead: true
  },
  {
    id: "4",
    userId: "currentUser",
    userName: "You",
    userAvatar: "https://picsum.photos/40/40?random=current",
    content: "I'll send you the demo link in a few minutes.",
    timestamp: new Date(Date.now() - 1800000),
    isCurrentUser: true,
    isRead: true
  }
];

export const mockChatRooms: ChatRoom[] = [
  {
    id: "room1",
    name: "Sarah Chen",
    avatar: "https://picsum.photos/50/50?random=1",
    lastMessage: "I'll send you the demo link in a few minutes.",
    lastMessageTime: new Date(Date.now() - 1800000),
    unreadCount: 0,
    participants: ["currentUser", "user2"],
    isOnline: true
  },
  {
    id: "room2",
    name: "Team Standup",
    avatar: "https://picsum.photos/50/50?random=2",
    lastMessage: "Don't forget about the meeting at 3 PM",
    lastMessageTime: new Date(Date.now() - 7200000),
    unreadCount: 2,
    participants: ["currentUser", "user3", "user4", "user5"],
    isOnline: false
  },
  {
    id: "room3",
    name: "Alex Rodriguez",
    avatar: "https://picsum.photos/50/50?random=3",
    lastMessage: "Thanks for the help with the bug fix!",
    lastMessageTime: new Date(Date.now() - 86400000),
    unreadCount: 0,
    participants: ["currentUser", "user6"],
    isOnline: true
  },
  {
    id: "room4",
    name: "Design Team",
    avatar: "https://picsum.photos/50/50?random=4",
    lastMessage: "New mockups are ready for review",
    lastMessageTime: new Date(Date.now() - 172800000),
    unreadCount: 5,
    participants: ["currentUser", "user7", "user8", "user9"],
    isOnline: false
  }
];