import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable({ providedIn: 'root' })
export class UploadService {
  private supabase: SupabaseClient;
  private readonly BUCKET = 'avatars';
  private readonly URL = 'https://qvowttypzyxhssjhoygn.supabase.co';
  private readonly KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF2b3d0dHlwenl4aHNzamhveWduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3MDU4MTQsImV4cCI6MjA5NDI4MTgxNH0.4uGaI7LE0CzOiHbKunhp5fZCHIdrXCRjkhE9k5KKXic';

  constructor() {
    this.supabase = createClient(this.URL, this.KEY);
  }

  async uploadPhoto(file: File, userId: string, index: number): Promise<string> {
    const ext = file.name.split('.').pop();
    const path = `${userId}/photo_${index}_${Date.now()}.${ext}`;

    const { error } = await this.supabase.storage
      .from(this.BUCKET)
      .upload(path, file, { upsert: true });

    if (error) throw error;

    const { data } = this.supabase.storage
      .from(this.BUCKET)
      .getPublicUrl(path);

    return data.publicUrl;
  }

  async deletePhoto(url: string): Promise<void> {
    const path = url.split(`${this.BUCKET}/`)[1];
    if (path) {
      await this.supabase.storage.from(this.BUCKET).remove([path]);
    }
  }

  async uploadPostImage(file: File, userId: string): Promise<string> {
  const ext = file.name.split('.').pop();
  const path = `${userId}/post_${Date.now()}.${ext}`;

  const { error } = await this.supabase.storage
    .from(this.BUCKET)
    .upload(path, file, { upsert: true });

  if (error) throw error;

  const { data } = this.supabase.storage
    .from(this.BUCKET)
    .getPublicUrl(path);

  return data.publicUrl;
}
}