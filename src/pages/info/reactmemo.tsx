// src/pages/info/reactmemo.tsx
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";

export default function InfoReactMemoPage() {
  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <article className={styles.infoCard}>
          <h1 className={styles.infoHeading}>React.memo — Detaylı Anlatım</h1>
          <p className={styles.infoSubtle}>
            <code>React.memo(Component)</code>, aynı props ile yeniden
            çağrıldığında bileşenin render’ını atlar. Kazanç,{" "}
            <b>gereksiz render sayısını azaltmak</b> üzerinden gelir.
          </p>

          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            Nasıl Çalışır?
          </h2>
          <ul className={styles.infoList}>
            <li>
              Shallow compare yapılır; ilkel tipler değer, referans tipler{" "}
              <code>===</code> ile kıyaslanır.
            </li>
            <li>
              Tüm props aynıysa render atlanır; değişmişse normal render olur.
            </li>
          </ul>

          <pre>
            <code>{`const List = React.memo(function List({ items }: { items: number[] }) {
  return <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>;
});`}</code>
          </pre>

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 24 }}
          >
            Ne Zaman Kullanmalı?
          </h2>
          <ul className={styles.infoList}>
            <li>Child pahalıysa (büyük liste, karmaşık JSX, hesaplama).</li>
            <li>
              Parent sık render olurken child’ın props’ları çoğunlukla aynı
              kalıyorsa.
            </li>
            <li>
              Prop referanslarını <code>useMemo</code>/<code>useCallback</code>{" "}
              veya modül sabitiyle stabil tutabiliyorsan.
            </li>
          </ul>

          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            Faydasız / Ters Tepebileceği Durumlar
          </h2>
          <ul className={styles.infoList}>
            <li>Child zaten çok ucuzsa: ek kıyas maliyeti kazancı götürür.</li>
            <li>
              Props sık değişiyorsa: her seferinde render edeceği için fayda
              yok.
            </li>
            <li>
              Her render’da yeni obje/array/fonksiyon prop veriliyorsa (referans
              değişir).
            </li>
          </ul>

          <pre>
            <code>{`// Kötü: her seferinde yeni referanslar
<List items={[1,2,3]} filters={{ q }} onSelect={(id) => doSomething(id)} />

// İyi: referanslar stabil
const items = useMemo(() => [1,2,3], []);
const filters = useMemo(() => ({ q }), [q]);
const onSelect = useCallback((id: number) => doSomething(id), []);
<List items={items} filters={filters} onSelect={onSelect} />`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            Hızlı Checklist
          </h2>
          <ul className={styles.infoList}>
            <li>Child pahalı mı?</li>
            <li>Props’lar çoğunlukla aynı mı?</li>
            <li>Objeler/array/fonksiyonlar stabil mi?</li>
            <li>Context/children değişimi gereksiz render tetikliyor mu?</li>
            <li>Ölçtün mü? (RenderCounter / Profiler)</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
