import { useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import RenderCounter from "@/components/RenderCounter";
import { HeavyListMemo } from "@/components/HeavyList";

export default function AfterMemoPage() {
  const [count, setCount] = useState(0);

  // ÖNEMLİ: HeavyListMemo'ya verdiğin props SABİT olmalı
  // (burada literal değerlerle sabit, parent state'inden türemiyor)

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>React.memo — AFTER</h1>

          <div className={styles.row}>
            <button
              className={styles.button}
              onClick={() => setCount((c) => c + 1)}
            >
              Parent +1: {count}
            </button>
           
            <RenderCounter label="Parent" />
          </div>

          {/* Child MEMO'LU → props değişmiyor → render olmaz */}
          <div style={{ marginTop: 16 }}>
            <HeavyListMemo
              count={5000}
              spins={1000}
              label="Yoğun Liste"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
