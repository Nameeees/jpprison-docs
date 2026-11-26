"""MkDocs hooks for the JPPrison documentation theme.

Responsibilities (small and explicit, no dependency on the theme):

* strip the page's first H1 from the rendered Markdown (the theme renders the
  page title itself, so the TOC and the article body do not duplicate it);
* compute a reading time for the page header;
* warn about a missing frontmatter 'description' (the page header + meta
  description depend on it);
* make external links open in a new tab;
* expose breadcrumbs / the section sidebar to the templates.
"""

from __future__ import annotations

import logging
import re

log = logging.getLogger("mkdocs.plugins.jpprison_hooks")

H1_RE = re.compile(r"^[ \t]*#\s+(.+?)\s*$", re.MULTILINE)
WORDS_RE = re.compile(r"[A-Za-z0-9_]+")
LINK_RE = re.compile(r'<a\s+([^>]*?)href="(https?://[^"]+)"([^>]*)>')


def on_page_markdown(markdown, *, page, config, files):
    if page.file.src_uri == "index.md":
        return markdown

    match = H1_RE.search(markdown)
    if match:
        title = re.sub(r"[*_\x60]", "", match.group(1)).strip()
        page.title = title
        markdown = markdown[: match.start()] + markdown[match.end():]
    else:
        log.warning(
            "Missing H1 title in %s (every page needs a single '# Title')",
            page.file.src_uri,
        )

    if not page.meta.get("description"):
        log.warning(
            "Missing frontmatter 'description' in %s",
            page.file.src_uri,
        )

    words = len(WORDS_RE.findall(markdown))
    page.meta["reading_time"] = max(1, round(words / 210))
    return markdown


def _external_links(html: str, config) -> str:
    site = (config.site_url or "").rstrip("/")
    if not site:
        return html

    def replace(match: re.Match) -> str:
        before, href, after = match.group(1), match.group(2), match.group(3)
        if href.startswith(site) or "target=" in before + after:
            return match.group(0)
        return '<a ' + before + 'href="' + href + '"' + after + ' target="_blank" rel="noopener">'

    return LINK_RE.sub(replace, html)


def on_page_content(html, *, page, config, files):
    return _external_links(html, config)


def _trail(items, url):
    for item in items:
        if getattr(item, "url", None) == url:
            return [item]
        children = list(getattr(item, "children", []) or [])
        found = _trail(children, url)
        if found:
            return [item] + found
    return []


def on_page_context(context, *, page, config, nav):
    trail = _trail(list(nav.items), page.url)
    page.meta["breadcrumbs"] = [
        {"title": item.title or "", "url": getattr(item, "url", None)} for item in trail
    ]
    if len(trail) > 1:
        top = trail[0]
        page.meta["sidebar_title"] = top.title or ""
        page.meta["sidebar_items"] = list(top.children) if top.is_section else [top]
        page.meta["section_label"] = trail[-2].title or ""
    else:
        page.meta["sidebar_title"] = ""
        page.meta["sidebar_items"] = []
        page.meta["section_label"] = ""
    return context
