import { Controller, Get, Post, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { PostsService } from './posts.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateCommentDto } from './dto/create-comment.dto';

@UseGuards(JwtAuthGuard)
@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  @Get()
  getFeed(@Request() req: any) {
    return this.postsService.getFeed(req.user.id);
  }

  @Post()
  createPost(@Request() req: any, @Body() dto: CreatePostDto) {
    return this.postsService.createPost(req.user.id, dto);
  }

  @Delete(':id')
  deletePost(@Request() req: any, @Param('id') id: string) {
    return this.postsService.deletePost(id, req.user.id);
  }

  @Post(':id/like')
  toggleLike(@Request() req: any, @Param('id') id: string) {
    return this.postsService.toggleLike(id, req.user.id);
  }

  @Post(':id/comments')
  addComment(@Request() req: any, @Param('id') id: string, @Body() dto: CreateCommentDto) {
    return this.postsService.addComment(id, req.user.id, dto);
  }

  @Delete(':id/comments/:commentId')
  deleteComment(@Request() req: any, @Param('commentId') commentId: string) {
    return this.postsService.deleteComment(commentId, req.user.id);
  }
}