import SmartLink from '@/components/ui/SmartLink';
import { ArrowUpRightIcon } from '@/components/ui/icons';
import { ROUTES } from '@/config/site';

const formatDate = iso =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

/** Card grid of blog posts, newest first (listing order from the data file). */
export default function BlogList({ posts }) {
  return (
    <div className="blog-grid">
      {posts.map(post => (
        <article className="blog-card" data-reveal="" key={post.slug}>
          <SmartLink href={`${ROUTES.blog}/${post.slug}`} className="blog-card-link">
            <span className="blog-card-arrow" aria-hidden="true">
              <ArrowUpRightIcon />
            </span>
            <span className="blog-card-meta">
              {formatDate(post.date)} &middot; {post.readMinutes} min read
            </span>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <span className="blog-card-author">By {post.author}</span>
          </SmartLink>
        </article>
      ))}
    </div>
  );
}
