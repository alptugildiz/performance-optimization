/* eslint-disable react/no-unescaped-entities */
import { useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import { ListBadUseMemo } from "@/components/UseMemoOverhead";
import RenderCounter from "@/components/RenderCounter";

export default function AfterUseMemoBadPage() {
  const [tick, setTick] = useState(0);
  const [n, setN] = useState(5);
  const [items, setItems] = useState(500);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>useMemo — AFTER (Bad useMemo)</h1>

          <div className={styles.row}>
            <button
              className={styles.button}
              onClick={() => setTick((t) => t + 1)}
            >
              rerender: {tick}
            </button>
            <RenderCounter label="Parent" />
            <span className={styles.metric}>
              cache: her render'da invalid (tick dependency)
            </span>
          </div>

          <div className={styles.row} style={{ marginTop: 12 }}>
            <label className={styles.metric}>n: {n}</label>
            <input
              type="range"
              min={1}
              max={100}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
            />
          </div>

          <div className={styles.row} style={{ marginTop: 12 }}>
            <label className={styles.metric}>items: {items}</label>
            <input
              type="range"
              min={50}
              max={800}
              step={50}
              value={items}
              onChange={(e) => setItems(Number(e.target.value))}
            />
          </div>

          <div style={{ marginTop: 36 }}>
            <ListBadUseMemo n={n} items={items} tick={tick} />
          </div>
        </div>
      </div>
    </section>
  );
}
