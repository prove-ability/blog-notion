import blog from "vinext/server/fetch-handler";

type Env = { NOTION_API_KEY?: string; NOTION_DATABASE_ID?: string };

export default {
  async fetch(request: Request, env: Env, ctx: Parameters<typeof blog.fetch>[2]) {
    // The old fallback proxies unmatched public URLs to Notion. Never
    // forward credentials from a request to that public content service.
    const headers = new Headers(request.headers);
    for (const header of ["cookie", "authorization", "proxy-authorization", "x-api-key"]) {
      headers.delete(header);
    }
    const path = new URL(request.url).pathname;
    const isList = ["/", "/contents", "/contents/"].includes(path);
    if (isList &&
        !(env.NOTION_API_KEY && env.NOTION_DATABASE_ID)) {
      return new Response("Blog content is not configured.", {
        status: 503,
        headers: { "cache-control": "no-store", "x-robots-tag": "noindex" },
      });
    }
    const clean = new Request(request, { headers });
    // Only cache public HTML listing requests. Never cache errors or API responses.
    const cacheable = isList && request.method === "GET" && !new URL(request.url).search;
    if (!cacheable) return blog.fetch(clean, env, ctx);
    const cache = (caches as CacheStorage & { default?: Cache }).default;
    const key = new Request(request.url);
    const hit = await cache?.match(key);
    if (hit) return hit;
    const response = await blog.fetch(clean, env, ctx);
    if (response.status !== 200 || !response.headers.get("content-type")?.includes("text/html") ||
        response.headers.has("set-cookie")) return response;
    const cached = new Response(response.body, response);
    cached.headers.set("cache-control", "public, max-age=0, s-maxage=600");
    if (cache) ctx.waitUntil(cache.put(key, cached.clone()));
    return cached;
  },
};
