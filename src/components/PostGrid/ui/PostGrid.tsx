import PostCard from '@/components/PostCard';
import React from 'react';
import './style.css';
import { IPost } from '@/shared/types/IPost';

interface PostsGridProps {
  posts: IPost[];
  onPostClick: (post: IPost) => void;
}

const PostsGrid: React.FC<PostsGridProps> = ({ posts, onPostClick }) => (
  <div className="posts-grid">
    {posts.length ? (
      posts.map((post) => <PostCard key={post.id} post={post} onClick={onPostClick} />)
    ) : (
      <p className="no-results__text">No posts found matching your search.</p>
    )}
  </div>
);

export default PostsGrid;
