import { NavLink, Route, Routes } from "react-router-dom";
import { useApp } from "./context/AppContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import NotFound from "./pages/NotFound";
import ProductDetail from "./pages/ProductDetail";
import CounterPage from "./pages/Counter.redux";
import "../src/App.css";

export default function App() {
  const { toggleTheme, theme } = useApp();

  return (
    <div
      style={{
        background: theme === "light" ? "white" : "gray",
        color: theme === "light" ? "gray" : "white",
      }}
    >
      <header>
        <h1>Реакт контекст продукты</h1>
        <nav>
          <NavLink to="/" end>
            Главная
          </NavLink>
          <NavLink to="/about">Про Нас</NavLink>
          <NavLink to="/products">Продукты</NavLink>
          <NavLink to="/counter">Счётчик</NavLink>

          <button onClick={toggleTheme}>Поменять тему</button>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/products" element={<Products />}></Route>
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/counter" element={<CounterPage />}></Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
