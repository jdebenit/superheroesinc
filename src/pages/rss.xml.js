import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import MarkdownIt from 'markdown-it';
import { normalizeInternalUrl } from '../utils/url.mjs';
import { maxDate, resolveContentFileDates } from '../utils/editorialDates.mjs';

const parser = new MarkdownIt();
const defaultLinkOpen =
  parser.renderer.rules.link_open ||
  ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
parser.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const href = tokens[idx].attrGet('href');
  if (href) tokens[idx].attrSet('href', normalizeInternalUrl(href));
  return defaultLinkOpen(tokens, idx, options, env, self);
};

function getImageMimeType(imagePath = '') {
  const lower = imagePath.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.avif')) return 'image/avif';
  if (lower.endsWith('.gif')) return 'image/gif';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  return 'image/jpeg';
}

export async function GET(context) {
  const blog = await getCollection('blog');
  const lastBuildDate = maxDate(
    ...blog.map((post) => {
      const { modifiedDate, publishedDate } = resolveContentFileDates(
        `src/content/blog/${post.id}.md`,
        {
          pubDate: post.data.pubDate,
          updatedDate: post.data.updatedDate,
        },
      );
      return modifiedDate ?? publishedDate;
    }),
  );
  const lastBuildDateTag = lastBuildDate
    ? `\n<lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate>`
    : '';

  return rss({
    title: 'Superhéroes INC. Blog',
    description: 'Noticias, artículos y novedades sobre juegos de rol de superhéroes.',
    site: context.site,
    xmlns: {
      media: 'http://search.yahoo.com/mrss/',
      atom: 'http://www.w3.org/2005/Atom',
      dc: 'http://purl.org/dc/elements/1.1/',
    },
    customData: `<language>es-es</language>${lastBuildDateTag}
<atom:link href="${context.site}rss.xml" rel="self" type="application/rss+xml" />
<copyright>Copyright ${new Date().getFullYear()}, Superhéroes INC.</copyright>`,
    stylesheet: '/rss/styles.xsl',
    items: blog
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => {
        const rawBody = post.body || '';
        const imageTag = post.data.image
          ? `<media:content url="${new URL(post.data.image, context.site).toString()}" medium="image" type="${getImageMimeType(post.data.image)}" />`
          : '';

        return {
          title: post.data.title,
          pubDate: post.data.pubDate,
          description: post.data.description,
          link: `/blog/${post.id}/`,
          categories: post.data.tags,
          content: parser.render(rawBody),
          customData: imageTag + `<dc:creator>${post.data.author}</dc:creator>`,
        };
      }),
  });
}
