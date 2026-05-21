import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Post, Comment } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class PostsService {
  private readonly API = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getFeed() {
    return this.http.get<Post[]>(`${this.API}/posts`);
  }

  createPost(content: string, imageUrl?: string) {
    return this.http.post<Post>(`${this.API}/posts`, { content, imageUrl });
  }

  deletePost(postId: string) {
    return this.http.delete(`${this.API}/posts/${postId}`);
  }

  toggleLike(postId: string) {
    return this.http.post<{ liked: boolean }>(`${this.API}/posts/${postId}/like`, {});
  }

  addComment(postId: string, content: string) {
    return this.http.post<Comment>(`${this.API}/posts/${postId}/comments`, { content });
  }

  deleteComment(postId: string, commentId: string) {
    return this.http.delete(`${this.API}/posts/${postId}/comments/${commentId}`);
  }
}