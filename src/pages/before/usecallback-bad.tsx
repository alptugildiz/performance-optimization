import { useMemo, useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import RenderCounter from "@/components/RenderCounter";

function PlainChild({
  id,
  label,
  tick,
  onSelect,
}: {
  id: number;
  label: string;
  tick: number; // alakasız, sadece re-render tetiklemek için gösteriyoruz
  onSelect: (id: number) => void;
}) {
  // basit, düz fonksiyon — useCallback yok
  const onPress = () => onSelect(id);

  // görsel re-render kanıtı (Pastel zemin her render değişsin)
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

export default function BeforeUseCallbackBad() {
  const [tick, setTick] = useState(0);
  const [count, setCount] = useState(800);
  const [selected, setSelected] = useState<number | null>(null);

  const items = useMemo(() => Array.from({ length: count }, (_, i) => i + 1), [count]);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>useCallback — BAD (Before) — useCallback YOK</h1>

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
            Child içinde <code>useCallback</code> yok. Her render’da basit bir fonksiyon oluşturuluyor.
            Bu referans child memo’lanmadığı için ekstra bir “fayda/zarar” üretmiyor; sadece düz akış.
          </p>

          <div className={styles.row} style={{ alignItems: "stretch" }}>
            {items.map((id) => (
              <PlainChild
                key={id}
                id={id}
                label={`Select ${id}`}
                tick={tick}
                onSelect={(x) => setSelected(x)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
