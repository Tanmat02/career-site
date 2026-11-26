// 브라우저로 보내도 되는 공개 목록 정보만 담는다.
export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  description: string;
  category?: string;
  tags: string[];
  thumbnail?: string;
  draft: boolean;
};

export type PostPage = {
  page: number;
  totalPages: number;
  posts: PostSummary[];
};
