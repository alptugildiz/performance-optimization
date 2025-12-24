/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/no-unescaped-entities */
import { useCallback, useMemo, useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import RenderCounter from "@/components/RenderCounter";

function UseCallbackChildBad({
  id,
  label,
  tick,
  onSelect,
}: {
  id: number;
  label: string;
  tick: number; // ❌ alakasız ama deps'e girecek
  onSelect: (id: number) => void;
}) {
  // ❌ KÖTÜ: useCallback kullanıp alakasız tick'i deps'e koyuyoruz
  // Child memo'lu DEĞİL → render azaltma faydası yok; ama hook bookkeeping + closure cache maliyeti var.
  const onPress = useCallback(() => onSelect(id), [id, tick, onSelect]);

  const bg = `hsl(${Math.floor(Math.random() * 360)}, 80%, 92%)`;
  return (
    <div
      style={{
        padding: 12,
        border: "1px solid #ececf3",
        borderRadius: 12,
        background: bg,
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <button className={styles.button} onClick={onPress}>
        {label}
      </button>
      <RenderCounter label={`Child#${id}`} />
      <span className={styles.metric}>tick: {tick}</span>
    </div>
  );
}

export default function AfterUseCallbackBad() {
  const [tick, setTick] = useState(0);
  const [count, setCount] = useState(800);
  const [selected, setSelected] = useState<number | null>(null);

  // Parent'ta tek ve stabil bir handler; child'daki kötü paternin etkisini izole etmek için
  const onSelect = useCallback((id: number) => setSelected(id), []);

  const items = useMemo(() => Array.from({ length: count }, (_, i) => i + 1), [count]);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>useCallback — BAD (After) — useCallback VAR</h1>

          <div className={styles.row}>
            <button className={styles.button} onClick={() => setTick((t) => t + 1)}>
              Rerender (alakasız): {tick}
            </button>
            <label className={styles.metric}>items: {count}</label>
            <input
              type="range"
              min={50}
              max={1500}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            />
            <RenderCounter label="Parent" />
            <span className={styles.metric}>selected: {selected ?? "—"}</span>
          </div>

          <p className={styles.text}>
            Her child içinde <code>useCallback(() =&gt; onSelect(id), [id, tick, onSelect])</code> kullanıyoruz.
            <b>tick</b> her arttığında <b>tüm child'larda hook yeniden hesaplanır</b>; child memo'lu olmadığı için
            render sayısı değişmez ama <b>hook bookkeeping</b> ve <b>closure cache</b> maliyeti eklenir.
            <br />
            <b>Ölçüm:</b> Performance panelinde <b>Memory</b> kutucuğunu açıp aynı senaryoyu çalıştır;
            After sürümünde <b>function/closure allocation</b>larının ve toplam heap'in daha yüksek olduğunu görmelisin.
          </p>

          <div className={styles.row} style={{ alignItems: "stretch" }}>
            {items.map((id) => (
              <UseCallbackChildBad
                key={id}
                id={id}
                label={`Select ${id}`}
                tick={tick}           // ❌ deps'i şişiren alakasız prop
                onSelect={onSelect}   // ✅ stabil parent handler (sorun child'da)
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
