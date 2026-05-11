import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, RefreshCcw, User } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/Footer";
import Header from "../../../components/Header";
import { getPostBySlug, getPosts } from "../../../lib/posts";
import { siteConfig } from "../../../lib/site";

export const revalidate = 600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  const canonical = `${siteConfig.blogUrl}/blog/${post.slug}`;

  return {
    title: post.seoTitle || post.title,
    description: post.metaDescription,
    alternates: { canonical },
    keywords: post.secondaryKeywords?.length
      ? [post.primaryKeyword, ...post.secondaryKeywords].filter(Boolean)
      : undefined,
    authors: post.authorName ? [{ name: post.authorName, url: post.authorUrl || undefined }] : undefined,
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.metaDescription,
      type: "article",
      url: canonical,
      siteName: siteConfig.brand,
      publishedTime: post.publishedAt,
      modifiedTime: post.modifiedAt,
      images: post.image
        ? [
            {
              url: post.image,
              alt: post.imageAlt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle || post.title,
      description: post.metaDescription,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: post.image,
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt,
    author: post.authorName
      ? {
          "@type": "Person",
          name: post.authorName,
          ...(post.authorUrl ? { url: post.authorUrl } : {}),
        }
      : {
          "@type": "Organization",
          name: siteConfig.brand,
        },
    publisher: {
      "@type": "LocalBusiness",
      name: siteConfig.brand,
      url: siteConfig.mainUrl,
      telephone: siteConfig.phone,
    },
    mainEntityOfPage: `${siteConfig.blogUrl}/blog/${post.slug}`,
    keywords: [post.primaryKeyword, ...(post.secondaryKeywords || [])].filter(Boolean).join(", "),
    about: post.category,
    areaServed: post.serviceArea,
  };

  const faqSchema =
    post.faq?.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  const showUpdated =
    post.updatedReadableDate && post.updatedReadableDate !== post.readableDate;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <a className="skip-link" href="#article-body">
        Skip to article
      </a>
      <Header solid />
      <main className="article-page">
        <article>
          <header className="article-hero">
            <div className="article-hero-copy">
              <Link className="breadcrumb" href="/#articles">
                <ArrowLeft />
                <span>Back to cleaning guides</span>
              </Link>
              {post.category ? <p className="eyebrow dark">{post.category}</p> : null}
              <h1>{post.title}</h1>
              {post.excerpt ? <p className="article-deck">{post.excerpt}</p> : null}
              <div className="article-byline">
                {post.authorName ? (
                  <span className="article-byline-item">
                    <User />
                    <span>{post.authorName}</span>
                  </span>
                ) : (
                  <span className="article-byline-item">
                    <User />
                    <span>By {siteConfig.brand}</span>
                  </span>
                )}
                {post.readableDate ? (
                  <span className="article-byline-item">
                    <CalendarDays />
                    <time dateTime={post.publishedAt}>{post.readableDate}</time>
                  </span>
                ) : null}
                {showUpdated ? (
                  <span className="article-byline-item">
                    <RefreshCcw />
                    <span>
                      Updated <time dateTime={post.modifiedAt}>{post.updatedReadableDate}</time>
                    </span>
                  </span>
                ) : null}
                {post.readingTime ? (
                  <span className="article-byline-item">
                    <Clock />
                    <span>{post.readingTime}</span>
                  </span>
                ) : null}
              </div>
            </div>
            {post.image ? (
              <figure className="article-hero-image">
                <img src={post.image} alt={post.imageAlt} />
              </figure>
            ) : null}
          </header>

          <div className="article-layout">
            <aside className="article-sidebar" aria-label="Article details">
              {post.primaryKeyword ? (
                <div className="sidebar-block">
                  <p className="mini-label dark">Focus Keyword</p>
                  <strong>{post.primaryKeyword}</strong>
                </div>
              ) : null}
              {post.serviceArea ? (
                <div className="sidebar-block">
                  <p className="mini-label dark">Service Area</p>
                  <strong>{post.serviceArea}</strong>
                </div>
              ) : null}
              {post.tags?.length ? (
                <div className="sidebar-block">
                  <p className="mini-label dark">Tags</p>
                  <div className="tag-cloud">
                    {post.tags.map((tag) => (
                      <span className="tag-chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
              <a className="sidebar-cta" href={`${siteConfig.mainUrl}#contact`}>
                <span>Request Cleaning Quote</span>
                <ArrowUpRight />
              </a>
            </aside>

            <div id="article-body" className="article-content">
              {post.articleHtml ? (
                <div
                  className="prose"
                  dangerouslySetInnerHTML={{ __html: post.articleHtml }}
                />
              ) : (
                <p>Article content is not available yet.</p>
              )}

              {post.faq?.length > 0 ? (
                <section className="article-faq">
                  <h2>Frequently Asked Questions</h2>
                  {post.faq.map((item) => (
                    <details key={item.question}>
                      <summary>{item.question}</summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </section>
              ) : null}

              <section className="article-conversion">
                <p className="eyebrow">HAARSH KLEAN</p>
                <h2>Need help keeping your home clean?</h2>
                <p>
                  Book professional residential cleaning in Saskatoon and surrounding areas.
                  Same cleaner, personal service, and a clean home you can actually enjoy.
                </p>
                <a className="btn btn-primary" href={`${siteConfig.mainUrl}#contact`}>
                  <span>Get Free Quote</span>
                  <ArrowUpRight />
                </a>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
