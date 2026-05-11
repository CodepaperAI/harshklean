const BASE_URL = process.env.UPLIFT_API_BASE_URL || "https://api.upliftai.co/api/public/v1";
const TOKEN = process.env.UPLIFT_API_TOKEN;

const REVALIDATE_SECONDS = 600;

function authHeaders() {
  if (!TOKEN) {
    throw new Error("UPLIFT_API_TOKEN is not set. Add it to .env.local.");
  }
  return {
    Authorization: `Bearer ${TOKEN}`,
    Accept: "application/json",
  };
}

async function safeJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function fetchBlogList({ page = 1, limit = 100, status = "PUBLISH" } = {}) {
  if (!TOKEN) {
    console.warn("[uplift] UPLIFT_API_TOKEN missing — returning empty blog list");
    return [];
  }

  const url = new URL(`${BASE_URL}/blogs`);
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("status", status);

  try {
    const response = await fetch(url, {
      headers: authHeaders(),
      next: { revalidate: REVALIDATE_SECONDS, tags: ["uplift-blogs"] },
    });

    if (!response.ok) {
      const body = await safeJson(response);
      console.error("[uplift] list failed", response.status, body?.error || response.statusText);
      return [];
    }

    const body = await response.json();
    return body?.data?.blogs ?? [];
  } catch (error) {
    console.error("[uplift] list error", error);
    return [];
  }
}

export async function fetchBlogBySlug(slug) {
  if (!slug) return null;
  if (!TOKEN) {
    console.warn("[uplift] UPLIFT_API_TOKEN missing — cannot fetch blog");
    return null;
  }

  try {
    const response = await fetch(`${BASE_URL}/blog/${encodeURIComponent(slug)}`, {
      headers: authHeaders(),
      next: { revalidate: REVALIDATE_SECONDS, tags: ["uplift-blogs", `uplift-blog-${slug}`] },
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      const body = await safeJson(response);
      console.error("[uplift] detail failed", response.status, body?.error || response.statusText);
      return null;
    }

    const body = await response.json();
    return body?.data?.blog ?? null;
  } catch (error) {
    console.error("[uplift] detail error", error);
    return null;
  }
}
