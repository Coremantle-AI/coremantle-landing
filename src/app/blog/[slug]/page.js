import { notFound } from 'next/navigation';
import PageShell from '@/components/layout/PageShell';
import { pageMetadata } from '@/config/metadata';
import { ROUTES, SITE_URL } from '@/config/site';
import { BLOG_POSTS, getBlogPost } from '@/data/blog-posts';
import BlogPost from '@/features/blog/BlogPost';

export function generateStaticParams() {
  return BLOG_POSTS.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return pageMetadata({
    title: `${post.title} | Coremantle Blog`,
    description: post.excerpt,
    path: `${ROUTES.blog}/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}${ROUTES.blog}/${post.slug}`,
  };

  return (
    <PageShell
      page="blog"
      mainClassName="blog-post"
      contactForm={false}
      footer={{ tagline: 'Filling the data intelligence void for AI.', homeHref: `${ROUTES.home}#top` }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c') }}
      />
      <BlogPost post={post} />
    </PageShell>
  );
}
