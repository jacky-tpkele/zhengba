import Link from 'next/link';

function windowed(current, total) {
  const out = [];
  const push = (v) => out.push(v);
  if (total <= 7) {
    for (let i = 1; i <= total; i++) push(i);
    return out;
  }
  push(1);
  if (current > 4) push('…');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (current <= 4 && total > 7) {
    for (let i = 2; i <= 4; i++) push(i);
    push('…');
    push(total);
    return out;
  }
  for (let i = start; i <= end; i++) push(i);
  if (current < total - 3) push('…');
  push(total);
  return out;
}

/** Pagination: numbers, ellipsis, current page marker. */
export default function Pager({ page, total, base, query }) {
  if (total <= 1) return null;
  const qs = query || '';
  const url = (n) => (n === 1 ? base + qs : base + '/page/' + n + qs);
  return (
    <nav className="fr-pager" aria-label="pagination" data-component="pagination">
      {page > 1 && (
        <span>
          <Link href={url(page - 1)} aria-label="Previous page">
            ‹
          </Link>
        </span>
      )}
      {windowed(page, total).map((p, i) =>
        p === '…' ? (
          <span key={'e' + i}>
            <i>…</i>
          </span>
        ) : (
          <span key={p}>
            {p === page ? (
              <strong aria-current="page">{p}</strong>
            ) : (
              <Link href={url(p)}>{p}</Link>
            )}
          </span>
        )
      )}
      {page < total && (
        <span>
          <Link href={url(page + 1)} aria-label="Next page">
            ›
          </Link>
        </span>
      )}
    </nav>
  );
}
