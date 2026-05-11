import { fetchBlogBySlug, fetchBlogList } from "./uplift";

const FALLBACK_IMAGE =
  "https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=900";

const WORDS_PER_MINUTE = 220;

function slugify(value) {
  if (!value) return "";
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripHtml(html) {
  if (!html) return "";
  return String(html)
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function computeReadingTime(html) {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  if (!words) return "3 min read";
  const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}

function formatReadableDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function toIsoDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toISOString().slice(0, 10);
}

function pickExcerpt(blog) {
  if (blog.excerpt && blog.excerpt.trim()) return blog.excerpt.trim();
  const plain = stripHtml(blog.content);
  if (!plain) return "";
  return plain.length > 220 ? `${plain.slice(0, 217).trimEnd()}…` : plain;
}

function pickMetaDescription(blog, excerpt) {
  const seo = blog.meta?.seoDescription?.trim();
  if (seo) return seo;
  if (excerpt) return excerpt.length > 160 ? `${excerpt.slice(0, 157)}…` : excerpt;
  return "";
}

function pickFaq(blog) {
  const raw = blog.customFields?.faq;
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => ({
      question: item?.question || item?.q || "",
      answer: item?.answer || item?.a || "",
    }))
    .filter((item) => item.question && item.answer);
}

function adaptBlog(blog) {
  if (!blog) return null;

  const excerpt = pickExcerpt(blog);
  const category = blog.categories?.[0] || blog.meta?.articleSection || "Cleaning Guides";
  const categorySlug = slugify(category) || "guides";
  const tags = Array.isArray(blog.tags) ? blog.tags : [];
  const articleTags = blog.meta?.articleTags || [];
  const secondaryKeywords = [...new Set([...tags, ...articleTags])].filter(Boolean);
  const publishedAt = toIsoDate(blog.publishDate || blog.createdAt);
  const modifiedAt = toIsoDate(blog.updatedAt || blog.freshness?.lastUpdatedAt || publishedAt);
  const readingTime = blog.customFields?.readingTime || computeReadingTime(blog.content);

  return {
    id: blog.id,
    title: blog.title,
    slug: blog.slug,
    excerpt,
    metaDescription: pickMetaDescription(blog, excerpt),
    category,
    categorySlug,
    primaryKeyword: blog.meta?.focusKeyword || blog.title,
    secondaryKeywords,
    serviceArea: blog.customFields?.serviceArea || "Saskatoon",
    image: blog.featuredImage || FALLBACK_IMAGE,
    imageAlt: blog.customFields?.imageAlt || blog.meta?.ogTitle || blog.title,
    publishedAt,
    modifiedAt,
    readableDate: formatReadableDate(blog.publishDate || blog.createdAt),
    updatedReadableDate: formatReadableDate(blog.updatedAt || blog.freshness?.lastUpdatedAt),
    readingTime,
    featured: Boolean(blog.customFields?.featured),
    articleHtml: blog.content || "",
    faq: pickFaq(blog),
    tags,
    authorName: blog.authorName || "",
    authorUrl: blog.authorUrl || "",
    seoTitle: blog.meta?.seoTitle || blog.title,
    ogImage: blog.featuredImage || FALLBACK_IMAGE,
  };
}

function sortByPublished(posts) {
  return [...posts].sort((a, b) => {
    const aTime = new Date(a.publishedAt || 0).getTime();
    const bTime = new Date(b.publishedAt || 0).getTime();
    return bTime - aTime;
  });
}

export async function getPosts() {
  const blogs = await fetchBlogList({ status: "PUBLISH", limit: 100 });
  const adapted = blogs.map(adaptBlog).filter(Boolean);
  return sortByPublished(adapted);
}

export async function getFeaturedPost() {
  const posts = await getPosts();
  return posts.find((post) => post.featured) ?? posts[0] ?? null;
}

export async function getPostBySlug(slug) {
  const blog = await fetchBlogBySlug(slug);
  if (!blog) return null;
  return adaptBlog(blog);
}

export async function getPostSummaries() {
  const posts = await getPosts();
  return posts.map(toPostSummary);
}

export async function getFeaturedPostSummary() {
  const post = await getFeaturedPost();
  return post ? toPostSummary(post) : null;
}

export async function getCategoryFilters() {
  const posts = await getPosts();
  const seen = new Map();
  for (const post of posts) {
    if (!post.categorySlug || seen.has(post.categorySlug)) continue;
    seen.set(post.categorySlug, post.category);
  }
  return [
    { label: "All", value: "all" },
    ...Array.from(seen, ([value, label]) => ({ label, value })),
  ];
}

function toPostSummary(post) {
  const { articleHtml, faq, ...summary } = post;
  return summary;
}
