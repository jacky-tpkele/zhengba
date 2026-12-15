import Link from 'next/link';
import BlogImage from './BlogImage';
import { categoryBySlug } from '../../data/blog';

export default function BlogCard({ post, featured = false }) {
  const cat = categoryBySlug(post.cat);
  return (
    <Link className={'fr-bl-card' + (featured ? ' fr-bl-card-feat' : '')} href={'/blog/' + post.slug}>
      <BlogImage post={post} />
      <div className="fr-bl-card-b">
        <small>
          {cat ? cat.label : 'Blog'} · {post.displayDate}
        </small>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="fr-bl-card-more">
          Read article <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
