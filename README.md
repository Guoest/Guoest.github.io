# Yicheng Guo's Blog

A personal bilingual blog built with Jekyll, with one reverse-chronological article list per language.

## Site Structure

- **Blog:** / and /zh/ show the respective language’s complete article list, newest first.
- **Legacy routes:** /categories/tech/, /categories/life/ and /archives/ redirect to the main list; Chinese category pages redirect to /zh/.
- **Post categories:** Retained in front matter to preserve existing article permalinks. They are not shown as separate navigation sections.

## Run locally

```bash
bundle install
bundle exec jekyll serve
```

Then go to

```
localhost:4000
```

## Creating New Posts

### Tech Posts

Create a new markdown file in the `_posts` directory with the following format:

```markdown
---
layout: post
title: "Your Tech Post Title"
categories: [tech]
date: YYYY-MM-DD
---

Content goes here...
```

### Life Posts

Create a new markdown file in the `_posts` directory with the following format:

```markdown
---
layout: post
title: "Your Life Post Title"
categories: [life]
date: YYYY-MM-DD
---

Content goes here...
```

You can also use both categories if the content is relevant to both:

```markdown
---
layout: post
title: "Your Mixed Post Title"
categories: [tech, life]
date: YYYY-MM-DD
---

Content goes here...
```