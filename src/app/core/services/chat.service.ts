import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { io, Socket } from 'socket.io-client';
import { Message } from '../models/match.model';

@Injectable({ providedIn: 'root' })
export class ChatService {
    private readonly API = 'http://localhost:3000/api';
    private socket: Socket | null = null;

    messages = signal<Message[]>([]);

    constructor(private http: HttpClient) { }

    connect() {
        this.socket = io('http://localhost:3000');
    }

    disconnect() {
        this.socket?.disconnect();
        this.socket = null;
    }

    joinRoom(chatRoomId: string) {
        this.socket?.emit('joinRoom', chatRoomId);
        this.socket?.on('newMessage', (message: Message) => {
            this.messages.update(msgs => [...msgs, message]);
        });
    }

    sendMessage(senderId: string, chatRoomId: string, content: string) {
        this.socket?.emit('sendMessage', { senderId, chatRoomId, content });
    }

    getMessages(chatRoomId: string) {
        return this.http.get<Message[]>(`${this.API}/chat/${chatRoomId}/messages`);
    }

    clearMessages() {
        this.messages.set([]);
    }
}