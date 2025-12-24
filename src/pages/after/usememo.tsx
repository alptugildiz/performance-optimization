import { useMemo, useRef, useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import RenderCounter from "@/components/RenderCounter";

function expensive(n: number) {
  let s = 0;
  for (let i = 0; i < 3_000_000; i++) s = (s + (n * i) % 97) | 0;
  return s;
}

export default function AfterUseMemoPage() {
  const [n, setN] = useState(500);
  const [tick, setTick] = useState(0);

  // Gerçekte kaç kez hesaplandığını say
  const computeCount = useRef(0);

  // AFTER: yalnızca n değişince hesap yapılır; tick artınca hesaplanmaz
  const result = useMemo(() => {
    computeCount.current += 1;  // sadece n değişince artar
    return expensive(n);
  }, [n]);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>useMemo — AFTER</h1>

          <div className={styles.row}>
            <button className={styles.button} onClick={() => setTick(t => t + 1)}>
              Rerender (alakasiz): {tick}
            </button>
            <RenderCounter label="Parent" />
            <span className={styles.metric}>compute calls: {computeCount.current}</span>
          </div>

          <div className={styles.row} style={{ marginTop: 16 }}>
            <label className={styles.metric}>n: {n}</label>
            <input
              type="range"
              min={1}
              max={2000}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
            />
          </div>

          <p className={styles.text}>Sonuç (memoize edilmiş; yalnızca n değişince hesaplanır):</p>
          <div className={styles.metric}>{result}</div>
        </div>
      </div>
    </section>
  );
}
