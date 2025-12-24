import { useState } from "react";
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";
import RenderCounter from "@/components/RenderCounter";
import { HeavyList } from "@/components/HeavyList";

export default function BeforeMemoPage() {
  const [count, setCount] = useState(0);

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>React.memo — BEFORE</h1>

          <div className={styles.row}>
            <button
              className={styles.button}
              onClick={() => setCount((c) => c + 1)}
            >
              Parent +1: {count}
            </button>
           
            <RenderCounter label="Parent" />
          </div>

          {/* Child MEMO YOK → parent her render ettiğinde bu da render olur */}
          <div style={{ marginTop: 16 }}>
            <HeavyList count={5000} spins={1000} label="Yoğun Liste" />
          </div>
        </div>
      </div>
    </section>
  );
}
