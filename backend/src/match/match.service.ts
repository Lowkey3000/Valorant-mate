import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchService {
    constructor(private prisma: PrismaService) { }

    async swipe(senderId: string, receiverId: string, liked: boolean) {
        if (!liked) {
            return this.prisma.match.create({
                data: { senderId, receiverId, status: 'REJECTED' },
            });
        }

        const swipe = await this.prisma.match.create({
            data: { senderId, receiverId, status: 'PENDING' },
        });

        const mutual = await this.prisma.match.findFirst({
            where: { senderId: receiverId, receiverId: senderId, status: 'PENDING' },
        });

        if (mutual) {
            await this.prisma.match.updateMany({
                where: { id: { in: [swipe.id, mutual.id] } },
                data: { status: 'MATCHED' },
            });
            const room = await this.prisma.chatRoom.create({
                data: {
                    matchId: swipe.id,
                    members: { connect: [{ id: senderId }, { id: receiverId }] },
                },
            });
            return { matched: true, chatRoomId: room.id };
        }

        return { matched: false };
    }

    async getMyMatches(userId: string) {
  const matches = await this.prisma.match.findMany({
    where: {
      status: 'MATCHED',
      OR: [{ senderId: userId }, { receiverId: userId }],
    },
    include: {
      sender: { select: { id: true, username: true, avatarUrl: true, rank: true } },
      receiver: { select: { id: true, username: true, avatarUrl: true, rank: true } },
      chatRoom: true,
    },
  });

  // Deduplicar por par de usuarios
  const seen = new Set<string>();
  return matches.filter(match => {
    const key = [match.senderId, match.receiverId].sort().join('-');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
}