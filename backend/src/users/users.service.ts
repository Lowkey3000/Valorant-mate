import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) { }

  async create(data: { email: string; username: string; passwordHash: string }) {
    return this.prisma.user.create({ data });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: { stats: true },
    });
  }

  async updateProfile(id: string, data: Partial<{ bio: string; mainAgent: string; riotId: string; avatarUrl: string }>) {
    return this.prisma.user.update({ where: { id }, data });
  }

  async findDiscoverable(currentUserId: string) {
    const swiped = await this.prisma.match.findMany({
      where: { senderId: currentUserId },
      select: { receiverId: true },
    });
    const exclude = [currentUserId, ...swiped.map(m => m.receiverId)];
    return this.prisma.user.findMany({
      where: { id: { notIn: exclude } },
      include: { stats: true },
      take: 20,
    });
  }
}