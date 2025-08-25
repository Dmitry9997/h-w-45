import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("Контектст не найден");
  return context;
};

export function AppProvider({ children }) {
  const [theme, setTheme] = useState("ligth");
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const toggleTheme = () =>
    setTheme((oldThema) => {
      const newThema = oldThema === "light" ? "dark" : "light";
      return newThema;
    });
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error(`Http ${res.status}`);
        const data = await res.json();
        setProduct(data);
        console.log(data);
      } catch (e) {
        setError(e.message || "Ошибка загрузки продукта ");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <AppContext.Provider
      value={{ theme, toggleTheme, product, loading, error }}
    >
      {children}
    </AppContext.Provider>
  );
}
