/* eslint-disable react-hooks/exhaustive-deps */
import { memo, useCallback } from "react";
import styles from "@/styles/Showcase.module.css";
import RenderCounter from "@/components/RenderCounter";

type Props = {
  id: number;
  label: string;
  onSelect: (id: number) => void; // parent'ta stabil
};

function PlainChildMidImpl({ id, label, onSelect }: Props) {
  // MID: useCallback boş deps ile — mount'ta hook/closure tahsisi, sonrasında recompute yok
  const onPress = useCallback(() => onSelect(id), []);

  const bg = `hsl(${Math.floor(Math.random() * 360)}, 80%, 92%)`;
  return (
    <div
      style={{
        padding: 12,
        border: "1px solid #ececf3",
        borderRadius: 12,
        background: bg,
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <button className={styles.button} onClick={onPress}>
        {label}
      </button>
      <RenderCounter label={`MidChild#${id}`} />
    </div>
  );
}

// Sadece id/label/onSelect değiştiğinde render et (tick vs. görmezden gelinir)
const PlainChildMid = memo(
  PlainChildMidImpl,
  (prev, next) =>
    prev.id === next.id &&
    prev.label === next.label &&
    prev.onSelect === next.onSelect
);

export default PlainChildMid;
