import PageShell from '@/components/layout/PageShell';
import SectionIntro from '@/components/sections/SectionIntro';
import Wrap from '@/components/ui/Wrap';
import { pageMetadata } from '@/config/metadata';
import { ROUTES } from '@/config/site';
import { BLOG_POSTS } from '@/data/blog-posts';
import BlogList from '@/features/blog/BlogList';

export const metadata = pageMetadata({
  title: 'Blog | Coremantle',
  description:
    "Perspectives on sovereign AI, multilingual data and the language technology gap in India's AI ecosystem, from the Coremantle team.",
  path: ROUTES.blog,
});

export default function BlogPage() {
  return (
    <PageShell
      page="blog"
      contactForm={false}
      footer={{ tagline: 'Filling the data intelligence void for AI.', homeHref: ROUTES.home }}
    >
      <header className="blog-hero">
        <Wrap>
          <SectionIntro
            as="h1"
            eyebrow="Blog"
            title={
              <>
                Insights on the <em>AI data</em> that powers AI.
              </>
            }
            lede="Perspectives from the Coremantle team on building the data layer AI still doesn't understand - essays, research notes and field reports from the ground in India's language ecosystem."
          />
        </Wrap>
      </header>

      <section className="blog-list-section">
        <Wrap>
          <p className="blog-list-label">Latest from the blog</p>
          <BlogList posts={BLOG_POSTS} />
        </Wrap>
      </section>
    </PageShell>
  );
}
