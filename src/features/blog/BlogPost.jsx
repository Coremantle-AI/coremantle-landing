const formatDate = iso =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

function Block({ block, index }) {
  switch (block.type) {
    case 'h2':
      return <h2 key={index}>{block.text}</h2>;
    case 'h3':
      return <h3 key={index}>{block.text}</h3>;
    case 'list':
      return (
        <ul key={index}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{item}</li>
          ))}
        </ul>
      );
    case 'quote':
      return <blockquote key={index}>{block.text}</blockquote>;
    case 'image':
      return (
        <figure className="blog-figure" data-wide={block.wide ? '' : undefined} key={index}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.src} alt={block.alt} loading="lazy" />
        </figure>
      );
    default:
      return <p key={index}>{block.text}</p>;
  }
}

/** Article body: eyebrow, title, byline/meta, then the rendered content blocks and author bio. */
export default function BlogPost({ post }) {
  return (
    <>
      <p className="blog-eyebrow">Blog</p>
      <h1>{post.title}</h1>
      <p className="blog-byline">
        By {post.author}
        {post.authorRole ? `, ${post.authorRole}` : ''}
      </p>
      <p className="blog-meta">
        {formatDate(post.date)} &nbsp;&middot;&nbsp; {post.readMinutes} min read
      </p>

      {post.authorBio && (
        <div className="blog-author-card">
          <span>About the author</span>
          <p>{post.authorBio}</p>
        </div>
      )}

      <div className="blog-body">
        {post.body.map((block, index) => (
          <Block block={block} index={index} key={index} />
        ))}
      </div>
    </>
  );
}
