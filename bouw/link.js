export default function Link({ href, children, ref, prefetch, scroll, replace, ...rest }) {
  return <a href={href} ref={ref} {...rest}>{children}</a>;
}
