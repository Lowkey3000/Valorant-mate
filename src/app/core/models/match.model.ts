import { User } from './user.model';

export interface Match {
    id: string;
    senderId: string;
    receiverId: string;
    status: 'PENDING' | 'MATCHED' | 'REJECTED';
    createdAt: string;
    sender: Partial<User>;
    receiver: Partial<User>;
    chatRoom?: ChatRoom;
}

export interface ChatRoom {
    id: string;
    matchId: string;
    createdAt: string;
}

export interface Message {
    id: string;
    content: string;
    senderId: string;
    chatRoomId: string;
    createdAt: string;
    sender: Partial<User>;
}