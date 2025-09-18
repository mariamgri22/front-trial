import React from 'react';
import './style.css';
import { IPost } from '@/shared/types/IPost';
interface PostCardProps {
  post: IPost;
  onClick: (post: IPost) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => (
  <article className="post-card" onClick={() => onClick(post)}>
    <div className="post-card__image-wrapper">
      <img
        src={post.img}
        srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
        alt={post.title}
        className="post-card__image"
      />
    </div>
    <div className="post-card__content">
      <div className="post-card__category">{post.tags}</div>
      <h2 className="post-card__title">{post.title}</h2>
      <div className="post-card__meta">
        <span className="post-card__author">{post.autor}</span>
        <span className="post-card__separator">•</span>
        <span className="post-card__date">{post.date}</span>
        <span className="post-card__separator">•</span>
        <span className="post-card__date">{post.views} Views</span>
      </div>
      <p className="post-card__excerpt">{post.text}</p>
    </div>
  </article>
);

export default PostCard;
