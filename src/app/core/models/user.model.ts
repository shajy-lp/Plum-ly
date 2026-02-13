export interface User {
  id: number;
  username: string;
  password?: string;
  name: string;
  profilePic: string;
  bio: string;
  following?: string[];  // list of userIds the user follows
  followersCount?: number;
}