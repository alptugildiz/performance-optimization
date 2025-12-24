import { memo } from "react";
import styles from "@/styles/Showcase.module.css";
import RenderCounter from "@/components/RenderCounter";

// Küçük bir CPU işi
function tinyWork(x: number, spins: number) {
  let s = 0;
  for (let i = 0; i < spins; i++) s = (s + ((x * i) % 97)) | 0;
  return s;
}

// Her render'da rastgele pastel arka plan
function randomPastel() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue} 90% 90%)`; // yumuşak bir pastel ton
}

type Props = { count: number; spins?: number; label?: string };

/* =======================
   BEFORE: memo YOK
======================= */
export function HeavyList({ count, spins = 800, label = "List" }: Props) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const v = tinyWork(i, spins);
    nodes.push(
      <div key={i} style={{ display: "inline-block", padding: "2px 6px" }}>
        {v}
      </div>
    );
  }

  const bg = randomPastel(); // her render'da değişir

  return (
    <div
      className={styles.row}
      style={{
        alignItems: "flex-start",
        background: bg,
        border: "1px solid #eee",
        padding: 8,
        borderRadius: 10,
        transition: "background-color 200ms ease",
      }}
    >
      <RenderCounter label={`${label} (before)`} />
      <div
        style={{
          maxHeight: 220,
          overflow: "auto",
          color: "#333",
          background: "rgba(255,255,255,0.6)",
          border: "1px solid #e6e6e6",
          padding: 6,
          borderRadius: 8,
        }}
      >
        {nodes}
      </div>
    </div>
  );
}

/* =======================
   AFTER: memo VAR
======================= */
export const HeavyListMemo = memo(function HeavyListMemo({
  count,
  spins = 800,
  label = "List",
}: Props) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const v = tinyWork(i, spins);
    nodes.push(
      <div key={i} style={{ display: "inline-block", padding: "2px 6px" }}>
        {v}
      </div>
    );
  }

  const bg = randomPastel(); // yalnız re-render olursa değişir (memo sayesinde çoğu zaman sabit kalır)

  return (
    <div
      className={styles.row}
      style={{
        alignItems: "flex-start",
        background: bg,
        border: "1px solid #eee",
        padding: 8,
        borderRadius: 10,
        transition: "background-color 200ms ease",
      }}
    >
      <RenderCounter label={`${label} (after)`} />
      <div
        style={{
          maxHeight: 220,
          overflow: "auto",
          color: "#333",
          background: "rgba(255,255,255,0.6)",
          border: "1px solid #e6e6e6",
          padding: 6,
          borderRadius: 8,
        }}
      >
        {nodes}
      </div>
    </div>
  );
});
