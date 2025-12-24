/* eslint-disable react-hooks/exhaustive-deps */
import { useMemo } from "react";
import RenderCounter from "@/components/RenderCounter";

function ItemNoMemo({ n }: { n: number }) {
  // ucuz iş: n + 1
  const x = n + 1;
  return <span style={{ padding: "0 6px" }}>{x}</span>;
}

function ItemBadUseMemo({ n, tick }: { n: number; tick: number }) {
  // GEREKSİZ useMemo + her render'da invalid (tick)
  const x = useMemo(() => n + 1, [n, tick]);
  return <span style={{ padding: "0 6px" }}>{x}</span>;
}

export function ListNoMemo({ n, items }: { n: number; items: number }) {
  return (
    <div>
      <RenderCounter label={`List (NoMemo)`} />
      <div
        style={{
          maxHeight: 220,
          overflow: "auto",
          color: "#888",
          border: "1px solid #eee",
          padding: 8,
          borderRadius: 8,
          marginTop: 16,
          maxWidth: 700,
        }}
      >
        {Array.from({ length: items }, (_, i) => (
          <ItemNoMemo key={i} n={n} />
        ))}
      </div>
    </div>
  );
}

export function ListBadUseMemo({
  n,
  items,
  tick,
}: {
  n: number;
  items: number;
  tick: number;
}) {
  return (
    <div>
      <RenderCounter label={`List (Bad useMemo)`} />
      <div
        style={{
          maxHeight: 220,
          overflow: "auto",
          color: "#888",
          border: "1px solid #eee",
          padding: 8,
          borderRadius: 8,
          marginTop: 16,
          maxWidth: 700,
        }}
      >
        {Array.from({ length: items }, (_, i) => (
          <ItemBadUseMemo key={i} n={n} tick={tick} />
        ))}
      </div>
    </div>
  );
}
