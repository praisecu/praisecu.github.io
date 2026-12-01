import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";

import markdownIt from "markdown-it";

import researchProjectPages from "./eleventy.research.js";

export default function (eleventyConfig) {
  /*
   * Links written in Markdown that point off the site (lecture slides,
   * recordings, papers, Colab notebooks) open in a new tab, so readers
   * do not lose their place on the course or lab page. Links within
   * praisecu.com keep opening in the same tab.
   */
  eleventyConfig.amendLibrary("md", function externalLinksInNewTab(md) {
    const fallback = (tokens, idx, options, env, self) =>
      self.renderToken(tokens, idx, options);
    const previous = md.renderer.rules.link_open || fallback;

    md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
      const token = tokens[idx];
      const href = token.attrGet("href") || "";
      const external =
        /^https?:\/\//i.test(href) &&
        !/^https?:\/\/(www\.)?praisecu\.com(\/|$)/i.test(href);

      if (external && !token.attrGet("target")) {
        token.attrSet("target", "_blank");
        token.attrSet("rel", "noopener noreferrer");
      }

      return previous(tokens, idx, options, env, self);
    };
  });

  /*
   * Research project pages under src/research/: shortcodes, media
   * copying and equation handling. See eleventy.research.js.
   */
  eleventyConfig.addPlugin(researchProjectPages);

  // Preserve the existing website assets unchanged.
  const assetDirectories = [
    "css",
    "extras",
    "fonts",
    "img",
    "js",
    "owl.carousel",
    "teaching/css",
    "teaching/img",
    "teaching/js"
  ];

  for (const directory of assetDirectories) {
    eleventyConfig.addPassthroughCopy(directory);
  }

  /*
   * Preserve root-level pages that have not yet been
   * migrated to Eleventy.
   */
  const existingPages = [
    "chahat.html",
    "page-template.html",
    "zoom.html",
    "CNAME"
  ];

  for (const page of existingPages) {
    eleventyConfig.addPassthroughCopy(page);
  }

  /*
   * Preserve teaching pages that have not yet been migrated.
   *
   * advancedcv-fall2026.html is intentionally excluded because
   * src/teaching/advancedcv-fall2026.md generates that URL.
   */
  const legacyTeachingPages = [
    "teaching/mcen5228.html",
    "teaching/sfm.html"
  ];

  for (const page of legacyTeachingPages) {
    eleventyConfig.addPassthroughCopy(page);
  }

  /*
   * Append a content hash to local CSS and JS URLs.
   *
   * GitHub Pages serves assets with a ten minute cache
   * lifetime, so without this a visitor can load freshly
   * deployed HTML alongside a stylesheet still held in their
   * browser cache, which renders new markup unstyled. The hash
   * changes only when a file's contents change, so unmodified
   * assets stay cached across deploys.
   */
  const assetHashes = new Map();

  eleventyConfig.on("eleventy.before", () => {
    assetHashes.clear();
  });

  const assetHash = (urlPath) => {
    if (assetHashes.has(urlPath)) {
      return assetHashes.get(urlPath);
    }

    let hash = "";

    try {
      hash = createHash("sha1")
        .update(readFileSync("." + urlPath))
        .digest("hex")
        .slice(0, 8);
    } catch {
      /*
       * A missing file is left untouched so the URL keeps
       * whatever behaviour it had before.
       */
      hash = "";
    }

    assetHashes.set(urlPath, hash);

    return hash;
  };

  eleventyConfig.addTransform(
    "cacheBustLocalAssets",
    function (content) {
      const outputPath = this.page?.outputPath || "";

      if (!String(outputPath).endsWith(".html")) {
        return content;
      }

      return content.replace(
        /(href|src)="(\/(?:css|js)\/[^"?#]+\.(?:css|js))"/g,
        (match, attribute, urlPath) => {
          const hash = assetHash(urlPath);

          return hash
            ? attribute + '="' + urlPath + "?v=" + hash + '"'
            : match;
        }
      );
    }
  );

  /*
   * Sort news entries newest first using date_iso.
   */
  /*
   * Public address of a page. Pages are linked without their .html
   * suffix (GitHub Pages serves /name for /name.html), so the canonical
   * URL and the sitemap use that form too.
   */
  eleventyConfig.addFilter("publicUrl", (url = "/") => {
    if (url === "/index.html") return "/";
    if (/^\/(404|offline)\.html$/.test(url)) return url;
    return url.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  });

  /*
   * Teaching page: group the term-by-term offerings into one entry per
   * course (matched on title), newest offering first. Terms are listed
   * newest first in src/teaching.md, so the first match is the latest.
   */
  eleventyConfig.addFilter("courseGroups", (terms = []) => {
    const groups = [];
    const byTitle = new Map();
    for (const term of terms) {
      for (const course of term.courses || []) {
        let group = byTitle.get(course.title);
        if (!group) {
          group = {
            ...course,
            code: String(course.code || "").replace(/-\d+$/, ""),
            offerings: []
          };
          byTitle.set(course.title, group);
          groups.push(group);
        }
        group.offerings.push({ name: term.name, url: course.url });
      }
    }
    for (const group of groups) {
      const years = group.offerings
        .map((o) => parseInt(String(o.name).replace(/\D+/g, ""), 10))
        .filter(Boolean);
      group.since = years.length ? Math.min(...years) : null;
    }
    return groups;
  });

  /* The course group a course page belongs to, or null. */
  eleventyConfig.addFilter("courseGroupFor", (groups = [], url = "") => {
    const clean = String(url).replace(/\.html$/, "");
    return groups.find((g) => g.offerings.some((o) => o.url === clean)) || null;
  });

  /*
   * Small outlet logo for a media link: img/media/logos/<host>.png, trying
   * the full host first and then its parent domains (today.umd.edu falls
   * back to umd.edu). Returns "" when there is no logo.
   */
  eleventyConfig.addFilter("mediaLogo", (url = "") => {
    const match = /^https?:\/\/([^/]+)/i.exec(String(url));
    if (!match) return "";
    const parts = match[1].toLowerCase().replace(/^www\./, "").split(".");
    for (let i = 0; i < parts.length - 1; i++) {
      const host = parts.slice(i).join(".");
      if (existsSync(`img/media/logos/${host}.png`)) {
        return "/img/media/logos/" + host + ".png";
      }
    }
    return "";
  });

  /* Where a publication card points: its project page, else its main link. */
  eleventyConfig.addFilter("cardUrl", (publication = {}) => {
    const project = (publication.links || []).find((l) => l.type === "project");
    return (project && project.url) || publication.primary_url || "";
  });

  eleventyConfig.addFilter("sortNewsNewest", (items = []) => {
    return [...items].sort((first, second) => {
      const firstDate =
        Date.parse(first?.date_iso ?? "") || 0;

      const secondDate =
        Date.parse(second?.date_iso ?? "") || 0;

      return secondDate - firstDate;
    });
  });

  /*
   * Build a BibTeX entry for a publication from the fields the page
   * already carries. Only real data is emitted: there is no invented
   * volume, page range or DOI. An entry may override the guessed type
   * with bibtex_type, or supply a finished entry as bibtex.
   */
  eleventyConfig.addFilter("bibtex", (publication = {}) => {
    if (publication.bibtex) {
      return String(publication.bibtex).trim();
    }

    const tidy = (value) =>
      String(value ?? "").replace(/\s+/g, " ").trim();

    /*
     * Symbols marking equal contribution or a corresponding author are
     * display notation and do not belong in a citation. Some author
     * lists also use an Oxford comma, which leaves a stray "and" on the
     * final name once the list is split.
     */
    const authorList = tidy(publication.authors)
      .replace(/[*†‡§]/g, "")
      .split(/\s*,\s*/)
      .map((name) => name.replace(/^and\s+/i, "").trim())
      .filter(Boolean);

    const authors = authorList.join(" and ");
    const title = tidy(publication.title);
    const year = tidy(publication.year);
    const url = tidy(publication.primary_url);

    /*
     * Venues carry a trailing descriptor after a pipe on some entries,
     * which is useful on the page but noise in a citation.
     */
    const venue = tidy(publication.venue)
      .split("|")[0]
      .replace(/[,;]\s*$/, "")
      .trim();

    const surname = (authorList[0] || "anon")
      .split(/\s+/)
      .pop()
      .toLowerCase()
      .replace(/[^a-z]/g, "");

    const skip = new Set([
      "a", "an", "the", "on", "in", "of", "for",
      "with", "and", "to", "via", "by"
    ]);

    /*
     * A purely numeric leading token, as in "0-MMS", would produce a
     * key that runs into the year, so the first word-like token wins.
     */
    const word =
      title
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, " ")
        .split(/\s+/)
        .find(
          (candidate) =>
            candidate && !skip.has(candidate) && !/^\d+$/.test(candidate)
        ) || "untitled";

    const key = surname + year + word;

    const haystack = (
      venue + " " + tidy(publication.date)
    ).toLowerCase();

    let type = publication.bibtex_type;

    if (!type) {
      if (/thesis|dissertation/.test(haystack)) {
        type = "phdthesis";
      } else if (
        /conference|proceedings|symposium|workshop|icra|iros|cvpr|iccv|eccv|wacv|science and systems/.test(
          haystack
        )
      ) {
        type = "inproceedings";
      } else {
        type = "article";
      }
    }

    const container =
      type === "inproceedings"
        ? "booktitle"
        : type === "phdthesis"
          ? "school"
          : "journal";

    const fields = [
      ["author", authors],
      ["title", title],
      [container, venue],
      ["year", year],
      ["url", url]
    ];

    const body = fields
      .filter(([, value]) => value)
      .map(([name, value]) => "  " + name + " = {" + value + "}")
      .join(",\n");

    return "@" + type + "{" + key + ",\n" + body + "\n}";
  });

  /*
   * Front matter of another page, found by its URL. The spatial view
   * uses this to show the same content as the regular pages.
   */
  eleventyConfig.addFilter("pageData", (items = [], url = "") => {
    const match = items.find((item) => item.url === url);
    return match ? match.data : {};
  });

  /*
   * Markdown body of another page, found by its URL, without its
   * front matter.
   */
  eleventyConfig.addFilter("pageBody", (items = [], url = "") => {
    const match = items.find((item) => item.url === url);
    const raw = match?.rawInput || "";
    return raw.replace(/^---[\s\S]*?\n---\s*/, "");
  });

  eleventyConfig.addFilter("markdown", (text = "") =>
    markdownIt({ html: true }).render(String(text))
  );

  /*
   * Return only the requested number of items.
   */
  eleventyConfig.addFilter("take", (items = [], count = 8) => {
    return Array.isArray(items)
      ? items.slice(0, count)
      : [];
  });

  /*
   * Generate the GitHub editing URL for an Eleventy
   * Markdown source file.
   */
  eleventyConfig.addFilter(
    "githubEditUrl",
    (inputPath = "", overridePath = "") => {
      const sourcePath = String(
        overridePath || inputPath
      )
        .replace(/\\/g, "/")
        .replace(/^\.\//, "")
        .replace(/^\/+/, "");

      /*
       * Show the control only for Markdown files under src.
       * Legacy HTML files therefore do not get an incorrect
       * edit link.
       */
      if (
        !sourcePath.startsWith("src/") ||
        !sourcePath.toLowerCase().endsWith(".md")
      ) {
        return "";
      }

      const encodedPath = sourcePath
        .split("/")
        .map(encodeURIComponent)
        .join("/");

      return (
        "https://github.com/" +
        "praisecu/praisecu.github.io/" +
        "edit/main/" +
        encodedPath
      );
    }
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
}