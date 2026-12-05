import { Link } from 'react-router-dom';

/**
 * Product card: square soft image well + name + model number.
 * @param {{ product: { s: string, n: string, m: string, img: string[] } }} props
 */
export default function ProductCard({ product }) {
  const src = (product.img && product.img[0]) || '/assets/images/placeholder.svg';
  return (
    <Link className="fr-pcard" to={'/products/' + product.s} data-component="product-card">
      <div className="fr-pcard-pic">
        <img src={src} alt={product.n + ' ' + product.m} loading="lazy" />
      </div>
      <div className="fr-pcard-t">
        <h3>{product.n}{product.isNew ? <span className="fr-new">NEW</span> : null}</h3>
        <small>{product.m}</small>
      </div>
    </Link>
  );
}
