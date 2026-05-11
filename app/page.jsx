import Footer from "../components/Footer";
import Header from "../components/Header";
import HomePage from "../components/HomePage";
import { getCategoryFilters, getFeaturedPostSummary, getPostSummaries } from "../lib/posts";
import { siteConfig } from "../lib/site";

export const revalidate = 600;

export default async function Page() {
  const [posts, featuredPost, filters] = await Promise.all([
    getPostSummaries(),
    getFeaturedPostSummary(),
    getCategoryFilters(),
  ]);

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "HAARSH KLEAN Cleaning Blog",
    url: siteConfig.blogUrl,
    description: "Residential cleaning tips and service guides for Saskatoon homes.",
    publisher: {
      "@type": "LocalBusiness",
      name: siteConfig.brand,
      url: siteConfig.mainUrl,
      telephone: siteConfig.phone,
      areaServed: siteConfig.serviceAreas,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <a className="skip-link" href="#articles">
        Skip to articles
      </a>
      <Header />
      <HomePage posts={posts} featuredPost={featuredPost} filters={filters} />
      <Footer />
    </>
  );
}
