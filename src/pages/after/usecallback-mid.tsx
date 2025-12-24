/* eslint-disable react/no-unescaped-entities */
import { useCallback, useMemo, useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import RenderCounter from "@/components/RenderCounter";
import CallbackChild from "@/components/CallbackChild"; // iyi patern
import PlainChildMid from "@/components/PlainChildMid"; // MID patern (useCallback(..., []) içerir)

const ITEMS = Array.from({ length: 8 }, (_, i) => i + 1);

export default function AfterUseCallback() {
  const [tick, setTick] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [midCount, setMidCount] = useState(40);

  const longItems = useMemo(
    () => Array.from({ length: 400 }, (_, i) => i + 1),
    []
  );
  const onSelect = useCallback((id: number) => setSelected(id), []);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>useCallback — AFTER (+ MID)</h1>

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
            <b>MID</b>: Child içinde <code>useCallback(..., [])</code> çağrısı
            var (mount'ta küçük maliyet), fakat props'ları değişmediği için
            alakasız parent render'larında re-render olmaz.
          </p>

          <div className={styles.row} style={{ marginTop: 8 }}>
            <label className={styles.metric}>MID item count: {midCount}</label>
            <input
              type="range"
              min={0}
              max={200}
              value={midCount}
              onChange={(e) => setMidCount(Number(e.target.value))}
            />
          </div>

          
          {/* MID: useCallback maliyeti var, re-render yok */}
          <div
            className={styles.row}
            style={{ alignItems: "stretch", marginTop: 8 }}
          >
            {longItems.slice(0, midCount).map((id) => (
              <PlainChildMid
                key={`mid-${id}`}
                id={id}
                label={`MID ${id}`}
                onSelect={onSelect} // stabil referans
              />
            ))}
          </div>

          <div className={styles.infoDivider} />

          {/* GOOD: child içinde useCallback yok */}
          <p className={styles.text}>
            Aşağıdaki bölüm iyi patern: child içinde useCallback yok; alakasız
            render'larda sabit kalır.
          </p>

          <div className={styles.row} style={{ alignItems: "stretch" }}>
            {ITEMS.map((id) => (
              <CallbackChild
                key={`good-${id}`}
                id={id}
                label={`Select ${id}`}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
