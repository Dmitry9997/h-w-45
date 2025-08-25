import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increment,
  decrement,
  reset,
  addBy,
  incrementAsync,
  selectCount,
  selectIsEven,
  selectCounterMeta,
} from "../counter/counterSlice";

export default function CounterPage() {
  const count = useSelector(selectCount);
  const dispatch = useDispatch();

  const isEven = useSelector(selectIsEven);
  const { loading, error } = useSelector(selectCounterMeta);

  const [step, setStep] = useState(2);

  return (
    <div style={{ padding: 20 }}>
      <h2>Счётчик</h2>
      <p style={{ fontSize: 24 }}>
        Значение: {count}{" "}
        <small style={{ opacity: 0.7 }}>
          ({isEven ? "чётное" : "нечётное"})
        </small>
      </p>

      <button onClick={() => dispatch(increment())} disabled={loading}>
        +1
      </button>
      <button onClick={() => dispatch(decrement())} disabled={loading}>
        -1
      </button>
      <button onClick={() => dispatch(reset())} disabled={loading}>
        Сбросить
      </button>

      <div style={{ marginTop: 12 }}>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          style={{ width: 80, marginRight: 8 }}
        />
        <button onClick={() => dispatch(addBy(step))} disabled={loading}>
          +{step} (sync)
        </button>

        <button
          onClick={() => dispatch(incrementAsync(step))}
          disabled={loading}
          style={{ marginLeft: 8 }}
        >
          +{step} (async)
        </button>
      </div>

      {loading && <p style={{ marginTop: 10 }}>Загрузка…</p>}
      {error && <p style={{ color: "crimson" }}>Ошибка: {error}</p>}
    </div>
  );
}
