import { Link } from 'react-router-dom';

/**
 * items: [{ to, label }] — last item renders as current page.
 */
export default function Breadcrumb({ items, dark }) {
  return (
    <nav className={'fr-crumb' + (dark ? ' dark' : '')} aria-label="breadcrumb" data-component="breadcrumb">
      <Link to="/">Home</Link>
      {items.map((it, i) => (
        <span key={i}>
          <i>/</i>
          {it.to && i < items.length - 1 ? <Link to={it.to}>{it.label}</Link> : <span aria-current={i === items.length - 1 ? 'page' : undefined}>{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}
