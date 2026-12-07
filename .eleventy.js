const { DateTime } = require('luxon');
const readingTime = require('eleventy-plugin-reading-time');
const pluginRss = require('@11ty/eleventy-plugin-rss');
const syntaxHighlight = require('@11ty/eleventy-plugin-syntaxhighlight');
const fs = require('fs');
const path = require('path');

const webmentionCache = new Map();
const blueskyThreadCache = new Map();
const twitterReplyCache = new Map();

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatWebmentionDate(value) {
  if (!value) return '';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function decodeHtmlEntities(value) {
  return String(value || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;/gi, "'");
}

function renderWebmentionContent(content, limit = 280) {
  let html = content && content.html ? content.html : content && content.text;
  if (!html) return '';

  html = decodeHtmlEntities(String(html))
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<img\b[^>]*>/gi, ' ')
    .replace(/<\/?(p|div|br|blockquote|li|h[1-6])\b[^>]*>/gi, ' ');

  let remaining = limit;
  let rendered = '';
  const combinedPattern = /<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>|([^<]+)/gi;

  for (const match of String(html).matchAll(combinedPattern)) {
    if (!match[1]) {
      const text = match[3].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!text) continue;

      const truncated = text.slice(0, remaining);
      rendered += (rendered && !rendered.endsWith(' ') ? ' ' : '') + truncated;
      remaining -= truncated.length;
      if (remaining <= 0) {
        rendered = rendered.trimEnd() + '…';
        break;
      }
      continue;
    }

    const href = match[1];
    const label = match[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!label || !/^https?:\/\//i.test(href)) continue;

    const visibleLabel = label.slice(0, remaining);
    rendered += (rendered && !rendered.endsWith(' ') ? ' ' : '')
      + `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(visibleLabel)}</a>`;
    remaining -= visibleLabel.length;
    if (remaining <= 0) {
      rendered += '…';
      break;
    }
  }

  return rendered.trim();
}

async function getWebmentions(target) {
  if (webmentionCache.has(target)) {
    return webmentionCache.get(target);
  }

  try {
    const response = await fetch(
      `https://webmention.io/api/mentions.jf2?target=${encodeURIComponent(target)}&per-page=1000`,
      { signal: AbortSignal.timeout(10000) }
    );

    if (!response.ok) {
      throw new Error(`Webmention.io returned ${response.status}`);
    }

    const data = await response.json();
    const mentions = Array.isArray(data.children) ? data.children : [];
    webmentionCache.set(target, mentions);
    return mentions;
  } catch (error) {
    console.warn(`Unable to load webmentions for ${target}: ${error.message}`);
    webmentionCache.set(target, []);
    return [];
  }
}

function getBlueskyRootUri(source) {
  try {
    const segments = new URL(source).pathname.split('/').filter(Boolean);
    if (segments[0] !== 'comment' || segments[1] !== 'bluesky') return null;

    let uri = segments[3];
    for (let i = 0; i < 2 && uri && !uri.startsWith('at://'); i += 1) {
      uri = decodeURIComponent(uri);
    }

    return uri && uri.startsWith('at://') ? uri : null;
  } catch {
    return null;
  }
}

function getBlueskyPostKey(url) {
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.hostname !== 'bsky.app') return null;
    return parsedUrl.pathname.match(/\/post\/([^/]+)/)?.[1] || null;
  } catch {
    return null;
  }
}

function getTwitterPost(url) {
  try {
    const parsedUrl = new URL(url);
    if (!['twitter.com', 'www.twitter.com', 'x.com', 'www.x.com'].includes(parsedUrl.hostname)) {
      return null;
    }

    const match = parsedUrl.pathname.match(/^\/([^/]+)\/status\/(\d+)/);
    return match ? { author: match[1], id: match[2] } : null;
  } catch {
    return null;
  }
}

async function getBlueskyReplyParents(mentions) {
  const rootUris = new Set(
    mentions
      .map((mention) => getBlueskyRootUri(mention['wm-source']))
      .filter(Boolean)
  );
  const parents = new Map();

  for (const rootUri of rootUris) {
    let threadPromise = blueskyThreadCache.get(rootUri);
    if (!threadPromise) {
      threadPromise = (async () => {
        const response = await fetch(
          `https://public.api.bsky.app/xrpc/app.bsky.feed.getPostThread?uri=${encodeURIComponent(rootUri)}&depth=100&parentHeight=0`,
          { signal: AbortSignal.timeout(10000) }
        );
        if (!response.ok) {
          throw new Error(`Bluesky returned ${response.status}`);
        }
        return response.json();
      })();
      blueskyThreadCache.set(rootUri, threadPromise);
    }

    try {
      const data = await threadPromise;
      const collectParents = (node) => {
        if (!node || !node.post) return;

        const postUri = node.post.uri;
        const parentUri = node.post.record?.reply?.parent?.uri;
        const postKey = postUri && postUri.split('/').pop();
        const parentKey = parentUri && parentUri.split('/').pop();
        if (postKey && parentKey) parents.set(postKey, parentKey);

        for (const child of node.replies || []) {
          collectParents(child);
        }
      };

      collectParents(data.thread);
    } catch (error) {
      blueskyThreadCache.delete(rootUri);
      console.warn(`Unable to load Bluesky reply thread ${rootUri}: ${error.message}`);
    }
  }

  return parents;
}

async function getTwitterReplyParents(mentions) {
  const twitterMentions = mentions
    .filter((mention) => mention['wm-property'] === 'in-reply-to')
    .map((mention) => ({ mention, post: getTwitterPost(mention.url) }))
    .filter(({ post }) => post);
  const parents = new Map();
  let nextIndex = 0;

  const fetchParent = async ({ author, id }) => {
    if (!twitterReplyCache.has(id)) {
      const request = (async () => {
        const response = await fetch(
          `https://api.fxtwitter.com/${encodeURIComponent(author)}/status/${id}`,
          { signal: AbortSignal.timeout(10000) }
        );
        if (!response.ok) {
          throw new Error(`FixTweet returned ${response.status}`);
        }

        const data = await response.json();
        return data.tweet && data.tweet.replying_to_status
          ? String(data.tweet.replying_to_status)
          : null;
      })();
      twitterReplyCache.set(id, request);
    }

    try {
      return await twitterReplyCache.get(id);
    } catch (error) {
      twitterReplyCache.delete(id);
      console.warn(`Unable to load Twitter reply parent ${id}: ${error.message}`);
      return null;
    }
  };

  const worker = async () => {
    while (nextIndex < twitterMentions.length) {
      const { mention, post } = twitterMentions[nextIndex];
      nextIndex += 1;
      const parentId = await fetchParent(post);
      if (parentId) {
        const key = getTwitterPost(mention.url).id;
        parents.set(key, parentId);
      }
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(5, twitterMentions.length) }, () => worker())
  );
  return parents;
}

function renderWebmentions(mentions, replyParents = new Map()) {
  if (!mentions.length) return '';

  const likes = mentions.filter((mention) => mention['wm-property'] === 'like-of');
  const reposts = mentions.filter((mention) => mention['wm-property'] === 'repost-of');
  const replies = mentions.filter((mention) => {
    if (!['in-reply-to', 'mention-of'].includes(mention['wm-property'])) {
      return false;
    }

    const authorName = mention.author && mention.author.name;
    const isAnonymous =
      typeof authorName !== 'string' ||
      !authorName.trim() ||
      authorName.trim().toLowerCase() === 'anonymous';
    return !isAnonymous || renderWebmentionContent(mention.content).length > 0;
  });

  if (!likes.length && !reposts.length && !replies.length) return '';

  let html = '<section class="webmentions" id="webmentions">';
  html += '<h2>Webmentions</h2>';
  html += '<p>These are <a href="https://indieweb.org/Webmention">webmentions</a> via the <a href="https://indieweb.org/">IndieWeb</a> and <a href="https://webmention.io/">webmention.io</a>.</p>';

  const facepile = (items) => {
    if (!items.length) return '';

    return items
      .map((mention) => {
        const author = mention.author || {};
        const name = escapeHtml(author.name || 'Anonymous');
        const url = escapeHtml(author.url || mention.url || '#');
        const photo = escapeHtml(author.photo || '');

        return `<a class="webmention__author p-author" href="${url}" target="_blank" rel="noopener noreferrer" title="${name}">
          ${photo ? `<img src="${photo}" alt="" class="webmentions__face" loading="lazy">` : escapeHtml(name)}
        </a>`;
      })
      .join('');
  };

  if (likes.length) {
    html += `<h3>Likes</h3><div class="webmentions__facepile">${facepile(likes)}</div>`;
  }

  if (reposts.length) {
    html += `<h3>Reposts</h3><div class="webmentions__facepile">${facepile(reposts)}</div>`;
  }

  if (replies.length) {
    html += `<div class="webmention-replies"><h3>${replies.length} ${replies.length === 1 ? 'Reply' : 'Replies'}</h3>`;

    const mentionKeys = new Map(
      replies
        .map((mention) => [
          getBlueskyPostKey(mention.url) || getTwitterPost(mention.url)?.id,
          mention,
        ])
        .filter(([key]) => key)
    );
    const childrenByParent = new Map();
    const topLevelReplies = [];

    for (const mention of replies) {
      const key = getBlueskyPostKey(mention.url) || getTwitterPost(mention.url)?.id;
      const parentKey = key && replyParents.get(key);
      const parent = parentKey && mentionKeys.get(parentKey);

      if (parent && parent !== mention) {
        if (!childrenByParent.has(parent)) childrenByParent.set(parent, []);
        childrenByParent.get(parent).push(mention);
      } else {
        topLevelReplies.push(mention);
      }
    }

    const renderedReplies = new Set();
    const renderReply = (mention) => {
      if (renderedReplies.has(mention)) return '';
      renderedReplies.add(mention);

      const author = mention.author || {};
      const name = escapeHtml(author.name || 'Anonymous');
      const authorUrl = escapeHtml(author.url || mention.url || '#');
      const photo = escapeHtml(author.photo || '');
      const sourceUrl = escapeHtml(mention.url || authorUrl);
      const renderedContent = renderWebmentionContent(mention.content);
      const date = formatWebmentionDate(mention.published || mention['wm-received']);

      let replyHtml = `<article class="webmention h-cite" id="webmention-${escapeHtml(mention['wm-id'] || '')}">
        <div class="webmention__meta">
          <a class="webmention__author p-author h-card u-url" href="${sourceUrl}" target="_blank" rel="noopener noreferrer">
            ${photo ? `<img class="webmention__author__photo u-photo" src="${photo}" alt="" loading="lazy">` : ''}
            <strong class="p-name">${name}</strong>
          </a>
          ${date ? `<time class="webmention__pubdate dt-published" datetime="${escapeHtml(mention.published || mention['wm-received'])}">${escapeHtml(date)}</time>` : ''}
        </div>
        ${renderedContent ? `<div class="webmention__content p-content">${renderedContent}</div>` : ''}`;

      const children = childrenByParent.get(mention) || [];
      if (children.length) {
        replyHtml += `<div class="webmention__replies" aria-label="Replies to ${name}">`;
        replyHtml += children.map(renderReply).join('');
        replyHtml += '</div>';
      }

      return `${replyHtml}</article>`;
    };

    html += topLevelReplies.map(renderReply).join('');
    for (const mention of replies) {
      if (!renderedReplies.has(mention)) html += renderReply(mention);
    }

    html += '</div>';
  }

  html += '</section>';
  return html;
}

const isDev = process.env.ELEVENTY_ENV === 'development';
const isProd = process.env.ELEVENTY_ENV === 'production'

const manifestPath = path.resolve(
  __dirname,
  'public',
  'assets',
  'manifest.json'
);

const manifest = isDev
  ? {
      'main.js': '/assets/main.js',
      'main.css': '/assets/main.css',
    }
  : JSON.parse(fs.readFileSync(manifestPath, { encoding: 'utf8' }));

module.exports = function (eleventyConfig) {
  eleventyConfig.addGlobalData('buildDate', new Date());
  eleventyConfig.addPlugin(readingTime);
  eleventyConfig.addPlugin(pluginRss);
  eleventyConfig.addPlugin(syntaxHighlight);

  eleventyConfig.addNunjucksAsyncShortcode('webmentions', async function (target) {
    const mentions = await getWebmentions(target);
    const [blueskyParents, twitterParents] = await Promise.all([
      getBlueskyReplyParents(mentions),
      getTwitterReplyParents(mentions),
    ]);
    const replyParents = new Map([...blueskyParents, ...twitterParents]);
    return renderWebmentions(mentions, replyParents);
  });

  // setup mermaid markdown highlighter
  const highlighter = eleventyConfig.markdownHighlighter;
  eleventyConfig.addMarkdownHighlighter((str, language) => {
    if (language === 'mermaid') {
      return `<pre class="mermaid">${str}</pre>`;
    }
    return highlighter(str, language);
  });

  eleventyConfig.setDataDeepMerge(true);
  eleventyConfig.addPassthroughCopy({ 'src/images': 'images' });
  eleventyConfig.addPassthroughCopy({
    'src/.well-known/atproto-did': '.well-known/atproto-did',
  });
  eleventyConfig.setBrowserSyncConfig({ files: [manifestPath] });

  eleventyConfig.addShortcode('bundledcss', function () {
    return manifest['main.css']
      ? `<link href="${manifest['main.css']}" rel="stylesheet" />`
      : '';
  });

  eleventyConfig.addShortcode('bundledjs', function () {
    return manifest['main.js']
      ? `<script src="${manifest['main.js']}"></script>`
      : '';
  });

  eleventyConfig.addFilter('excerpt', (post) => {
    const content = post.replace(/(<([^>]+)>)/gi, '');
    return content.substr(0, content.lastIndexOf(' ', 200)) + '...';
  });

  eleventyConfig.addFilter('splitAtMarker', (content, marker) => {
    const source = String(content || '');
    const markerIndex = source.indexOf(marker);
    if (markerIndex === -1 || source.indexOf(marker, markerIndex + marker.length) !== -1) {
      throw new Error(`Expected exactly one "${marker}" marker in homepage content`);
    }

    return [
      source.slice(0, markerIndex),
      source.slice(markerIndex + marker.length),
    ];
  });

  eleventyConfig.addFilter('splitAtMarkers', (content, marker) => {
    const source = String(content || '');
    if (!source.includes(marker)) {
      throw new Error(`Expected at least one "${marker}" marker in content`);
    }

    return source.split(marker);
  });

  eleventyConfig.addFilter('readableDate', (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: 'utc' }).toFormat(
      'dd LLL yyyy'
    );
  });

 
  eleventyConfig.addFilter('htmlDateString', (dateObj) => {
    return DateTime.fromJSDate(dateObj, { zone: 'utc' }).toFormat('yyyy-LL-dd');
  });

  eleventyConfig.addFilter('dateToIso', (dateString) => {
    return new Date(dateString).toISOString()
  });

  // eleventyConfig.addFilter('timestamp', (dateObj) => {
  // return Math.floor(new Date(dateObj).getTime() / 1000);
  // });

// eleventyConfig.addFilter('timestamp', (dateObj) => {
//   if (!dateObj) return '';

//   const timestamp = dateObj instanceof Date
//     ? dateObj.getTime()
//     : DateTime.fromISO(String(dateObj), { zone: 'utc' }).toMillis();

//   return Number.isFinite(timestamp)
//     ? Math.floor(timestamp / 1000)
//     : '';
// });

  eleventyConfig.addFilter('head', (array, n) => {
    if (n < 0) {
      return array.slice(n);
    }

    return array.slice(0, n);
  });

  eleventyConfig.addCollection('tagList', function (collection) {
    let tagSet = new Set();
    collection.getAll().forEach(function (item) {
      if ('tags' in item.data) {
        let tags = item.data.tags;

        tags = tags.filter(function (item) {
          switch (item) {
            case 'all':
            case 'nav':
            case 'post':
            case 'posts':
              return false;
          }

          return true;
        });

        for (const tag of tags) {
          tagSet.add(tag);
        }
      }
    });

    return [...tagSet];
  });

  eleventyConfig.addFilter('pageTags', (tags) => {
    const generalTags = ['all', 'nav', 'post', 'posts'];

    return tags
      .toString()
      .split(',')
      .filter((tag) => {
        return !generalTags.includes(tag);
      });
  });

  return {
    dir: {
      input: 'src',
      output: 'public',
      includes: 'includes',
      data: 'data',
      layouts: 'layouts'
    },
    passthroughFileCopy: true,
    templateFormats: ['html', 'njk', 'md'],
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  };
};
