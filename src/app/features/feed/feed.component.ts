import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import { Post, Comment as PostComment } from '../../core/models/user.model';
import { UploadService } from '../../core/services/upload.service';  
import { Router } from '@angular/router';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feed.html',
  styleUrls: ['./feed.css']
})
export class FeedComponent implements OnInit {
  posts: Post[] = [];
  newContent = '';
  loading = false;
  posting = false;
  currentUserId = '';
  currentUsername = '';
  expandedComments: Set<string> = new Set();
  commentInputs: Record<string, string> = {};
   selectedImageFile: File | null = null;
selectedImageUrl: string | null = null;
uploading = false;

  private readonly API = 'http://localhost:3000/api';

  constructor(private http: HttpClient, private auth: AuthService, private uploadService: UploadService, public router: Router) {}

  goToProfile(userId: string) {
    this.router.navigate(['/profile', userId]);
  }

  ngOnInit() {
    const user = this.auth.currentUser();
    if (user) {
      this.currentUserId = user.id;
      this.currentUsername = user.username;
    }
    this.loadFeed();
  }

  loadFeed() {
    this.loading = true;
    this.http.get<Post[]>(`${this.API}/posts`).subscribe({
      next: (posts: Post[]) => { this.posts = posts; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

 async submitPost() {
  if ((!this.newContent.trim() && !this.selectedImageFile) || this.posting) return;
  this.posting = true;
  let imageUrl: string | undefined;

  if (this.selectedImageFile) {
    this.uploading = true;
    try {
      imageUrl = await this.uploadService.uploadPostImage(
        this.selectedImageFile,
        this.currentUserId
      );
    } catch (e) {
      console.error('Error subiendo imagen:', e);
      this.posting = false;
      this.uploading = false;
      return;
    }
    this.uploading = false;
  }

  this.http.post<Post>(`${this.API}/posts`, { content: this.newContent.trim() || '', imageUrl }).subscribe({
    next: (post: Post) => {
      this.posts.unshift({ ...post, likedByMe: false });
      this.newContent = '';
      this.selectedImageFile = null;
      this.selectedImageUrl = null;
      this.posting = false;
    },
    error: (e) => {
      console.error('Error publicando:', e);
      this.posting = false;
    }
  });
}

  toggleLike(post: Post) {
    this.http.post<{ liked: boolean }>(`${this.API}/posts/${post.id}/like`, {}).subscribe((res: { liked: boolean }) => {
      post.likedByMe = res.liked;
      if (post._count) {
        post._count.likes += res.liked ? 1 : -1;
      }
    });
  }
  toggleComments(postId: string) {
  if (this.expandedComments.has(postId)) {
    this.expandedComments.delete(postId);
  } else {
    this.expandedComments.add(postId);
  }
}

  submitComment(post: Post) {
    const content = this.commentInputs[post.id]?.trim();
    if (!content) return;
    this.http.post<PostComment>(`${this.API}/posts/${post.id}/comments`, { content }).subscribe((comment: PostComment) => {
      post.comments.push(comment);
      if (post._count) post._count.comments++;
      this.commentInputs[post.id] = '';
    });
  }

  deletePost(post: Post) {
    this.http.delete(`${this.API}/posts/${post.id}`).subscribe(() => {
      this.posts = this.posts.filter(p => p.id !== post.id);
    });
  }

  deleteComment(post: Post, commentId: string) {
    this.http.delete(`${this.API}/posts/${post.id}/comments/${commentId}`).subscribe(() => {
      post.comments = post.comments.filter((c: PostComment) => c.id !== commentId);
      if (post._count) post._count.comments--;
    });
  }
  onImageSelected(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  this.selectedImageFile = file;
  const reader = new FileReader();
  reader.onload = (e) => {
    this.selectedImageUrl = e.target?.result as string;
  };
  reader.readAsDataURL(file);
}

removeImage() {
  this.selectedImageFile = null;
  this.selectedImageUrl = null;
}

  getAvatar(username: string) {
    return username?.charAt(0).toUpperCase() || '?';
  }

  timeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return 'ahora';
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h`;
    return `${Math.floor(h / 24)}d`;
  }
}