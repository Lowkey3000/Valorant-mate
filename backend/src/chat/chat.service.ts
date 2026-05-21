import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChatService {
    constructor(private prisma: PrismaService) { }

    async saveMessage(senderId: string, chatRoomId: string, content: string) {
        return this.prisma.message.create({
            data: { senderId, chatRoomId, content },
            include: {
                sender: { select: { id: true, username: true, avatarUrl: true } },
            },
        });
    }

    async getMessages(chatRoomId: string) {
        return this.prisma.message.findMany({
            where: { chatRoomId },
            orderBy: { createdAt: 'asc' },
            take: 50,
            include: {
                sender: { select: { id: true, username: true, avatarUrl: true } },
            },
        });
    }
}