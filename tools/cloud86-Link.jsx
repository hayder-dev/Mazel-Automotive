import { forwardRef } from 'react';
export default forwardRef(function Link({ href, children, prefetch, replace, scroll, ...props }, ref) {
  const url = typeof href === 'string' ? href : `${href.pathname || ''}${href.query ? `?${new URLSearchParams(href.query)}` : ''}`;
  return <a ref={ref} href={url} {...props}>{children}</a>;
});
