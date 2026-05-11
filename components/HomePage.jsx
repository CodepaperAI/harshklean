"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, Phone, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { siteConfig } from "../lib/site";

const DEFAULT_FILTERS = [{ label: "All", value: "all" }];

const clusters = [
  ["Recurring Cleaning", "Weekly and daily home upkeep guides"],
  ["Deep Cleaning", "Top-to-bottom resets and detailed checklists"],
  ["Move In/Out", "Rental, sale, and transition cleaning advice"],
  ["Appliances", "Fridge, oven, microwave, and kitchen care"],
  ["Windows", "Streak-free glass and seasonal maintenance"],
  ["Local Areas", "Saskatoon, Warman, Martensville, and Osler pages"],
];

export default function HomePage({ posts = [], featuredPost, filters = DEFAULT_FILTERS }) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const visiblePosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesFilter = activeFilter === "all" || post.categorySlug === activeFilter;
      const matchesQuery =
        !normalizedQuery ||
        `${post.title} ${post.excerpt} ${post.category} ${post.primaryKeyword}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, posts, query]);

  return (
    <main>
      <section className="hero">
        <picture className="hero-media">
          <img
            src="https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Clean modern living room with bright natural light"
          />
        </picture>
        <div className="hero-shade" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">HAARSH KLEAN Resource Hub</p>
            <h1>Cleaning advice for Saskatoon homes, updated with purpose.</h1>
            <p>
              Helpful residential cleaning articles built around local search, seasonal
              needs, and the same personal care HAARSH KLEAN brings to every home.
            </p>
            <div className="hero-actions" aria-label="Primary calls to action">
              <a className="btn btn-primary" href="#articles">
                <span>Browse Guides</span>
                <ArrowDown />
              </a>
              <a className="btn btn-secondary" href={`${siteConfig.mainUrl}#contact`}>
                <span>Request Cleaning</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>

          {featuredPost ? (
            <aside className="hero-feature" aria-label="Featured article">
              <p className="mini-label">Featured Guide</p>
              <Link href={`/blog/${featuredPost.slug}`} className="feature-title">
                {featuredPost.title}
              </Link>
              <p>{featuredPost.excerpt}</p>
              <div className="feature-meta">
                {featuredPost.category ? <span>{featuredPost.category}</span> : null}
                {featuredPost.readableDate ? (
                  <span>
                    <time dateTime={featuredPost.publishedAt}>{featuredPost.readableDate}</time>
                  </span>
                ) : null}
                {featuredPost.readingTime ? <span>{featuredPost.readingTime}</span> : null}
              </div>
            </aside>
          ) : null}
        </div>
      </section>

      <section className="intro-strip" aria-label="Publishing strengths">
        <div className="strip-item">
          <span className="strip-number">01</span>
          <p>Local topics for Saskatoon, Warman, Martensville, and nearby homes.</p>
        </div>
        <div className="strip-item">
          <span className="strip-number">02</span>
          <p>Article structure prepared for schema, canonical URLs, and internal links.</p>
        </div>
        <div className="strip-item">
          <span className="strip-number">03</span>
          <p>Every post routes readers back to quotes, services, and phone contact.</p>
        </div>
      </section>

      <section id="articles" className="section section-light">
        <div className="section-heading">
          <p className="eyebrow dark">Latest Guides</p>
          <h2>Home cleaning answers that can turn into search traffic.</h2>
          <p>
            Uplift AI can publish fresh posts into the structured data feed. The Next.js
            pages keep HAARSH KLEAN&apos;s service voice and route readers toward useful
            next steps.
          </p>
        </div>

        <div className="article-controls" aria-label="Article filters">
          <label className="search-box">
            <span className="sr-only">Search articles</span>
            <Search />
            <input
              type="search"
              placeholder="Search cleaning guides"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <div className="filter-pills" role="list" aria-label="Filter by category">
            {filters.map((filter) => (
              <button
                className={`filter-pill${activeFilter === filter.value ? " active" : ""}`}
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="article-grid">
          {visiblePosts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>

        {visiblePosts.length === 0 ? (
          <p className="empty-state">
            {posts.length === 0
              ? "No articles published yet. Uplift AI posts will appear here as soon as they go live."
              : "No matching articles found."}
          </p>
        ) : null}
      </section>

      <section id="clusters" className="section section-dark">
        <div className="section-heading align-left">
          <p className="eyebrow">Topic Clusters</p>
          <h2>Built for organic SEO around real cleaning services.</h2>
        </div>
        <div className="cluster-grid">
          {clusters.map(([label, description]) => (
            <a className="cluster-tile" href="#articles" key={label}>
              <span>{label}</span>
              <strong>{description}</strong>
            </a>
          ))}
        </div>
      </section>

      <section id="service-area" className="section split-section">
        <div>
          <p className="eyebrow dark">Service Area</p>
          <h2>Local pages can support every nearby search.</h2>
        </div>
        <div className="area-panel">
          <p>
            HAARSH KLEAN proudly serves Saskatoon and surrounding areas. Blog posts
            should naturally mention the service area when it helps the reader, then
            link back to relevant service pages and quote actions.
          </p>
          <div className="area-list" aria-label="Target areas">
            {siteConfig.serviceAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="cta-band">
        <div>
          <p className="eyebrow">Ready for a cleaner home?</p>
          <h2>Turn helpful content into quote requests.</h2>
        </div>
        <div className="cta-actions">
          <a className="btn btn-primary inverse" href={`tel:${siteConfig.phone}`}>
            <span>Call HAARSH KLEAN</span>
            <Phone />
          </a>
          <a className="btn btn-secondary inverse" href={`${siteConfig.mainUrl}#contact`}>
            <span>Request a Quote</span>
            <ArrowUpRight />
          </a>
        </div>
      </section>
    </main>
  );
}

function ArticleCard({ post }) {
  return (
    <article className="article-card" data-category={post.categorySlug}>
      <Link className="article-image" href={`/blog/${post.slug}`} aria-label={post.title}>
        <img src={post.image} alt={post.imageAlt} />
      </Link>
      <div className="article-body">
        <div className="article-meta">
          <span>{post.category}</span>
          {post.readableDate ? (
            <span>
              <time dateTime={post.publishedAt}>{post.readableDate}</time>
            </span>
          ) : null}
          <span>{post.readingTime}</span>
        </div>
        <h3>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <Link className="read-more" href={`/blog/${post.slug}`}>
          <span>Read guide</span>
          <ArrowRight />
        </Link>
      </div>
    </article>
  );
}
