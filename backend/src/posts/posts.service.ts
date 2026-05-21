import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async getFeed(currentUserId: string) {
    const posts = await this.prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: {
        author: {
          select: {
            id: true,
            username: true,
            avatarUrl: true,
            photo1: true,
            rank: true,
            mainAgent: true,
          },
        },
        likes: { select: { userId: true } },
        comments: {
          orderBy: { createdAt: 'asc' },
          include: {
            author: {
              select: {
                id: true,
                username: true,
                avatarUrl: true,
                photo1: true,
              },
            },
          },
        },
        _count: { select: { likes: true, comments: true } },
      },
    });

    return posts.map(post => ({
      ...post,
      likedByMe: post.likes.some(l => l.userId === currentUserId),
    }));
  }

  async createPost(authorId: string, dto: CreatePostDto) {
    return this.prisma.post.create({
      data: { content: dto.content ?? '', imageUrl: dto.imageUrl, authorId },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            avatarUrl: true,
            photo1: true,
            rank: true,
            mainAgent: true,
          },
        },
        likes: true,
        comments: true,
        _count: { select: { likes: true, comments: true } },
      },
    });
  }

  async deletePost(postId: string, userId: string) {
    return this.prisma.post.deleteMany({
      where: { id: postId, authorId: userId },
    });
  }

  async toggleLike(postId: string, userId: string) {
    const existing = await this.prisma.like.findUnique({
      where: { postId_userId: { postId, userId } },
    });

    if (existing) {
      await this.prisma.like.delete({
        where: { postId_userId: { postId, userId } },
      });
      return { liked: false };
    } else {
      await this.prisma.like.create({
        data: { postId, userId },
      });
      return { liked: true };
    }
  }

  async addComment(postId: string, authorId: string, dto: CreateCommentDto) {
    return this.prisma.comment.create({
      data: { content: dto.content, postId, authorId },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            avatarUrl: true,
            photo1: true,
          },
        },
      },
    });
  }

  async deleteComment(commentId: string, userId: string) {
    return this.prisma.comment.deleteMany({
      where: { id: commentId, authorId: userId },
    });
  }
}