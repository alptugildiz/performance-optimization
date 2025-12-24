import { useEffect, useRef } from "react";
import styles from "@/styles/Showcase.module.css";

export default function RenderCounter({ label }: { label: string }) {
  const renders = useRef(0);
  useEffect(() => {
    renders.current += 1;
  });
  return (
    <span className={styles.metric}>
      {label} renders: {renders.current}
    </span>
  );
}
