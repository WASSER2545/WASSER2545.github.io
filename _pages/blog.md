---
layout: page
permalink: /blog/
title: Blog
description: Notes on databases, AI, and the systems behind them.
---

{%- assign blog_categories = site.posts | map: 'categories' | join: ',' | split: ',' | uniq | sort -%}
<div class="blog-toolbar">
  {%- if blog_categories.size > 1 %}
  <div class="blog-filters" role="group" aria-label="Filter posts by category" hidden>
    <button type="button" data-filter="all" aria-pressed="true">All <span>{{ site.posts | size }}</span></button>
    {%- for category in blog_categories %}
    <button type="button" data-filter="{{ category | slugify }}" aria-pressed="false">{{ category | capitalize }} <span>{{ site.categories[category] | size }}</span></button>
    {%- endfor %}
  </div>
  {%- endif %}
  <a class="blog-rss" href="{{ '/feed.xml' | relative_url }}"><i class="fas fa-rss" aria-hidden="true"></i> RSS feed</a>
</div>

{% include post_list.html posts=site.posts %}

<script defer src="{{ '/assets/js/blog.js' | relative_url }}"></script>
