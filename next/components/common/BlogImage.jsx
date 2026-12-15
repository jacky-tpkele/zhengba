import Link from 'next/link';

/** Shared 16:9 media slot. An empty `image` renders a labelled placeholder. */
export default function BlogImage({ post, className = '' }) {
  return (
    <div className={'fr-bl-media ' + className}>
      {post.image ? (
        <img src={post.image} alt={post.title} loading="lazy" />
      ) : (
        <div className="fr-bl-ph" role="img" aria-label={'Image placeholder for ' + post.title}>
          <span className="fr-bl-ph-t">Image placeholder</span>
          <small className="fr-bl-ph-s">{'/assets/images/blog/' + post.slug + '.webp'}</small>
        </div>
      )}
    </div>
  );
}

export function BlogPostLink({ post, children, className = '' }) {
  return (
    <Link className={className} href={'/blog/' + post.slug}>
      {children}
    </Link>
  );
}
