import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div>
      <h3>{product.title}</h3>
      <p></p>
      <Link to={`/products/${product.id}`}>Детально</Link>
    </div>
  );
}
