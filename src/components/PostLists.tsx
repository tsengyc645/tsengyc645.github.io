import { Fragment } from 'react';
import type { Card } from '../lib/posts';

/** 分類、標籤、作者、所有文章共用的列表 */
export function ArchiveList({ posts }: { posts: Card[] }) {
  return (
    <>
      {posts.map((p) => (
        <article className="list-article clearfix post type-post hentry" key={p.url}>
          {p.thumb && (
            <div className="list-article-thumb">
              <a href={p.url} aria-label={p.title}>
                <img width="300" height="150" src={p.thumb} alt={p.thumbAlt} loading="lazy" decoding="async" className="size-onepress-blog-small wp-post-image" style={{ aspectRatio: '2 / 1', objectFit: 'cover' }} />
              </a>
            </div>
          )}
          <div className="list-article-content">
            <div className="list-article-meta">
              {p.categories.map((c, i) => (
                <Fragment key={c.url}>{i > 0 && ' / '}<a href={c.url} rel="category tag">{c.name}</a></Fragment>
              ))}
            </div>
            <header className="entry-header">
              <h2 className="entry-title"><a href={p.url} rel="bookmark">{p.title}</a></h2>
            </header>
            <div className="entry-excerpt"><p>{p.excerpt.split('\n').map((line, i) => <Fragment key={i}>{i > 0 && <br />}{line}</Fragment>)}</p></div>
          </div>
        </article>
      ))}
    </>
  );
}

const COLUMNS = 'wp-block-columns are-vertically-aligned-center is-layout-flex wp-container-core-columns-is-layout-8f761849 wp-block-columns-is-layout-flex';
const COLUMN = 'wp-block-column is-vertically-aligned-center is-layout-flow wp-block-column-is-layout-flow';

const Cover = ({ post, wide }: { post: Card; wide?: boolean }) => (
  <figure className="wp-block-post-featured-image">
    <a href={post.url}>
      <img
        decoding="async"
        loading={wide ? 'eager' : 'lazy'}
        width={post.coverWidth}
        height={post.coverHeight}
        src={post.cover}
        {...post.coverSet}
        alt={post.title}
        className="wp-post-image"
        style={wide ? { aspectRatio: '16/9', width: '100%', objectFit: 'cover' } : { objectFit: 'cover' }}
      />
    </a>
  </figure>
);

/** 衛教文章頁最上方的精選文章 */
export function FeaturedPost({ post }: { post: Card }) {
  return (
    <div className="wp-block-query alignwide is-layout-flow wp-block-query-is-layout-flow">
      <ul className="alignfull wp-block-post-template is-layout-flow wp-block-post-template-is-layout-flow">
        <li className="wp-block-post hentry">
          <div className={COLUMNS.replace('wp-block-columns', 'wp-block-columns alignwide')}>
            <div className={COLUMN} style={{ flexBasis: '50%' }}>
              <h2 className="wp-block-post-title"><a href={post.url}>{post.title}</a></h2>
              <div className="wp-block-post-excerpt">
                <p className="wp-block-post-excerpt__excerpt">{post.excerpt}</p>
                <p className="wp-block-post-excerpt__more-text"><a className="wp-block-post-excerpt__more-link" href={post.url}>閱讀完整文章</a></p>
              </div>
            </div>
            <div className={COLUMN} style={{ flexBasis: '50%' }}><Cover post={post} wide /></div>
          </div>
        </li>
      </ul>
    </div>
  );
}

const shorten = (s: string) => ([...s].length > 45 ? `${[...s].slice(0, 45).join('')}…` : s);

/** 衛教文章、治療師職涯頁的文章列表 */
export function CoverList({ posts, withExcerpt }: { posts: Card[]; withExcerpt?: boolean }) {
  return (
    <div className="wp-block-query is-layout-flow wp-block-query-is-layout-flow">
      <ul className="columns-1 wp-block-post-template is-layout-grid wp-container-core-post-template-is-layout-1e2e5166 wp-block-post-template-is-layout-grid">
        {posts.map((p) => (
          <li className="wp-block-post hentry" key={p.url}>
            <div className="wp-block-group">
              <div className="wp-block-group__inner-container is-layout-constrained wp-block-group-is-layout-constrained">
                <div className={COLUMNS}>
                  <div className={COLUMN} style={{ flexBasis: '25%' }}>{p.cover && <Cover post={p} />}</div>
                  <div className={COLUMN} style={{ flexBasis: '75%' }}>
                    <h2 className="wp-block-post-title"><a href={p.url}>{p.title}</a></h2>
                    {withExcerpt && (
                      <div className="wp-block-post-excerpt"><p className="wp-block-post-excerpt__excerpt">{shorten(p.excerpt)}</p></div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 衛教文章頁下方的頁碼 */
export function PageNumbers({ page, total, baseUrl }: { page: number; total: number; baseUrl: string }) {
  if (total < 2) return null;
  const urlOf = (n: number) => (n === 1 ? baseUrl : `${baseUrl}page/${n}/`);
  return (
    <nav className="wp-block-query-pagination is-content-justification-center is-layout-flex wp-container-core-query-pagination-is-layout-fe48e5de wp-block-query-pagination-is-layout-flex" aria-label="分頁">
      {page > 1 && <a href={urlOf(page - 1)} className="wp-block-query-pagination-previous">上一頁</a>}
      <div className="wp-block-query-pagination-numbers">
        {Array.from({ length: total }, (_, i) => i + 1).map((n) =>
          n === page ? <span key={n} aria-current="page" className="page-numbers current">{n}</span> : <a key={n} className="page-numbers" href={urlOf(n)}>{n}</a>,
        )}
      </div>
      {page < total && <a href={urlOf(page + 1)} className="wp-block-query-pagination-next">下一頁</a>}
    </nav>
  );
}
