// 讓 Markdown 產生的段落、標題、清單，套用跟原本網站一樣的樣式。
const CLASSES = {
  p: 'wp-block-paragraph',
  h2: 'wp-block-heading',
  h3: 'wp-block-heading',
  h4: 'wp-block-heading',
  ul: 'wp-block-list',
  ol: 'wp-block-list',
  blockquote: 'wp-block-quote is-layout-flow wp-block-quote-is-layout-flow',
  hr: 'wp-block-separator has-alpha-channel-opacity',
};

export function rehypeWpClasses() {
  const visit = (node) => {
    if (node.type === 'element' && CLASSES[node.tagName]) {
      node.properties.className = CLASSES[node.tagName].split(' ');
    }
    node.children?.forEach(visit);
  };
  return visit;
}
