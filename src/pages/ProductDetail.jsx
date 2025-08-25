import { useParams, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { product } = useApp();

  const idNum = Number(id);
  const selected = product.find((p) => p.id === idNum);

  if (!selected) {
    return (
      <div>
        <h2>Товар не найден</h2>
        <Link to="/products">К списку товара</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Заголовок: {selected.title}</h2>
      <p>Цена: {selected.price} $</p>
      <Link to="/products">← Назад к списку</Link>
    </div>
  );
}
