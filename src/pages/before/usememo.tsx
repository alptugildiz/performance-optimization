import { useRef, useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import RenderCounter from "@/components/RenderCounter";

// Yapay pahalı hesap (n ve sabit bir iş yüküne göre)
function expensive(n: number) {
  // İş yükünü istersen artır/azalt (3_000_000 iyi bir orta yol)
  let s = 0;
  for (let i = 0; i < 3_000_000; i++) s = (s + (n * i) % 97) | 0;
  return s;
}

export default function BeforeUseMemoPage() {
  const [n, setN] = useState(500);
  const [tick, setTick] = useState(0);

  // Kaç kez hesap yapıldı?
  const computeCount = useRef(0);

  // BEFORE: her render’da pahalı hesap tekrar çalışır (tick artınca da)
  const result = expensive(n);
  computeCount.current += 1;

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>useMemo — BEFORE</h1>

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

          <p className={styles.text}>Sonuç (pahalı hesap her render’da çalışır):</p>
          <div className={styles.metric}>{result}</div>
        </div>
      </div>
    </section>
  );
}
