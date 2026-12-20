import path from "node:path";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import site from "./src/_data/site.js";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

  // Posts: newest first, drafts hidden from the live build
  const isLive = (p) => !p.data.draft || process.env.ELEVENTY_RUN_MODE !== "build" || process.env.SHOW_DRAFTS;
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md").filter(isLive).sort((a, b) => b.date - a.date)
  );
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/projects/*.md").sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  // Relative links so the site works on a project page, a custom domain or straight from disk
  eleventyConfig.addFilter("rel", function (target) {
    const from = this.page?.url || "/";
    let to = target.endsWith("/") ? target + "index.html" : target;
    const fromDir = from.endsWith("/") ? from : path.posix.dirname(from) + "/";
    let r = path.posix.relative(fromDir, to);
    if (to.endsWith("/index.html") && !r.endsWith("index.html")) r = (r ? r + "/" : "") + "index.html";
    return r || "index.html";
  });

  eleventyConfig.addFilter("date", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("byCategory", (posts, slug) => posts.filter((p) => p.data.category === slug));
  eleventyConfig.addFilter("category", (slug) => site.categories.find((c) => c.slug === slug) || { name: slug, slug });
  eleventyConfig.addFilter("readingTime", (content) => {
    const words = String(content || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 230)) + " min read";
  });
  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));
  eleventyConfig.addFilter("limit", (arr, n) => arr.slice(0, n));

  // {% shot "Label", "4/3", "img/file.jpg" %} shows the image if it exists, otherwise a placeholder box
  eleventyConfig.addShortcode("shot", function (label, ratio = "4/3", file = "") {
    const exists = file && import.meta.dirname && require_exists(path.join(import.meta.dirname, "src", file));
    if (exists) {
      const src = eleventyConfig.getFilter("rel").call(this, "/" + file);
      return `<img class="shot" src="${src}" alt="${label}" style="aspect-ratio:${ratio}" loading="${label.includes("speaking") ? "eager" : "lazy"}" decoding="async">`;
    }
    return `<div class="ph" style="aspect-ratio:${ratio}" role="img" aria-label="Placeholder: ${label}"><span>${label}</span>${file ? `<small>Save as <code>src/${file}</code></small>` : ""}</div>`;
  });

  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: { language: "en", title: site.title, subtitle: site.tagline, base: site.url, author: { name: site.author } },
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}

import fs from "node:fs";
function require_exists(p) { try { return fs.statSync(p).isFile(); } catch { return false; } }
