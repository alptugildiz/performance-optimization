import { memo } from "react";
import styles from "@/styles/Showcase.module.css";
import RenderCounter from "@/components/RenderCounter";

type Props = {
  id: number;
  label: string;
  onSelect: (id: number) => void; // tek, dışarıdan verilen handler
};

const CallbackChild = memo(function CallbackChild({
  id,
  label,
  onSelect,
}: Props) {
  // Her render'da görsel geri bildirim için pastel zemin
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
      <button className={styles.button} onClick={() => onSelect(id)}>
        {label}
      </button>
      <RenderCounter label="Child" />
    </div>
  );
});

export default CallbackChild;
