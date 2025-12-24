import { useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import RenderCounter from "@/components/RenderCounter";
import CallbackChild from "@/components/CallbackChild";

const ITEMS = Array.from({ length: 8 }, (_, i) => i + 1);

export default function BeforeUseCallback() {
  const [tick, setTick] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>useCallback — BEFORE</h1>

          <div className={styles.row}>
            <button
              className={styles.button}
              onClick={() => setTick((t) => t + 1)}
            >
              Rerender (alakasız): {tick}
            </button>
            <RenderCounter label="Parent" />
            <span className={styles.metric}>selected: {selected ?? "—"}</span>
          </div>

          <p className={styles.text}>
            Parent her render’da <code>onSelect</code> için{" "}
            <b>yeni bir inline</b> fonksiyon oluşturur. Bu yüzden{" "}
            <code>React.memo</code>’lu child’ların props’ları (fonksiyon
            referansı) değişir ve <b>hepsi yeniden render olur</b>.
          </p>

          <div className={styles.row} style={{ alignItems: "stretch" }}>
            {ITEMS.map((id) => (
              <CallbackChild
                key={id}
                id={id}
                label={`Select ${id}`}
                onSelect={(clickedId) => setSelected(clickedId)} // ❌ her render yeni ref
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
