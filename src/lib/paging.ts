import { POSTS_PER_PAGE } from '../site.config';

/** 第 1 頁沒有 page/1/，第 2 頁起是 page/2/ */
export const pagePaths = (count: number) =>
  Array.from({ length: Math.max(1, Math.ceil(count / POSTS_PER_PAGE)) }, (_, i) => ({
    page: i + 1,
    param: i === 0 ? undefined : `page/${i + 1}`,
  }));
