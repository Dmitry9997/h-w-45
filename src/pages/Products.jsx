import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const { product, loading, error } = useApp();

  if (loading) return <p>загрузка продуктов</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div>
      <h2> Продукты </h2>
      {product.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
