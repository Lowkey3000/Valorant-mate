export interface User {
  id: string;
  email: string;
  username: string;
  riotId?: string;
  rank: Rank;
  mainAgent?: string;
  bio?: string;
  avatarUrl?: string;
  photo1?: string;
  photo2?: string;
  photo3?: string;
  createdAt: string;
  stats?: PlayerStats;
}

export interface PlayerStats {
  id: string;
  kd: number;
  winRate: number;
  headshot: number;
  topAgent?: string;
}

export interface Post {
  id: string;
  content: string;
  imageUrl?: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  author: Partial<User>;
  likes: Like[];
  comments: Comment[];
  _count?: { likes: number; comments: number };
  likedByMe?: boolean;
}

export interface Like {
  id: string;
  postId: string;
  userId: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  content: string;
  postId: string;
  authorId: string;
  createdAt: string;
  author: Partial<User>;
}

export type Rank =
  | 'IRON'
  | 'BRONZE'
  | 'SILVER'
  | 'GOLD'
  | 'PLATINUM'
  | 'DIAMOND'
  | 'ASCENDANT'
  | 'IMMORTAL'
  | 'RADIANT';