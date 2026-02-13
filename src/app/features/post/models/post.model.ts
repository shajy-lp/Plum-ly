export interface Post {
  id: string;
  authorId: string;
  caption?: string;
  imageUrl: string;
  createdAt: string;
  likesCount: number;
  likedByMe?: boolean;
  commentsCount?: number;
}
