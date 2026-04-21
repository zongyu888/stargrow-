export interface Post {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  tags: string[];
  author: string;
  time: string;
  views: number;
  comments: number;
  isSticky?: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  vipLevel: number;
}

export interface Comment {
  id: string;
  user: string;
  content: string;
  time: string;
}
