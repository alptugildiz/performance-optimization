import { useCallback, useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import RenderCounter from "@/components/RenderCounter";
import CallbackChild from "@/components/CallbackChild";

const ITEMS = Array.from({ length: 8 }, (_, i) => i + 1);

export default function AfterUseCallback() {
  const [tick, setTick] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  // Tek, stabil handler — deps boş (setSelected React'ta stabil)
  const onSelect = useCallback((id: number) => {
    setSelected(id);
  }, []);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>useCallback — AFTER</h1>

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
            Aynı <code>onSelect</code> referansı child’lara geçirildiğinden,
            alakasız parent render’larında <b>child’lar render olmaz</b>. Sadece
            seçilen id değiştiğinde parent güncellenir.
          </p>

          <div className={styles.row} style={{ alignItems: "stretch" }}>
            {ITEMS.map((id) => (
              <CallbackChild
                key={id}
                id={id}
                label={`Select ${id}`}
                onSelect={onSelect} // ✅ stabil referans
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
