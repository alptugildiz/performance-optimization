// src/pages/info/usecallback.tsx
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";

export default function InfoUseCallbackPage() {
  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <article className={styles.infoCard}>
          <h1 className={styles.infoHeading}>useCallback — Detaylı Anlatım</h1>
          <p className={styles.infoSubtle}>
            <code>useCallback</code>, bir fonksiyon <em>referansını</em> cache’ler.
            Bağımlılıklar (deps) değişmediği sürece aynı fonksiyon kimliğini döndürür.
            Amaç: <b>referans değişimine</b> bağlı gereksiz <em>child render</em>larını azaltmak.
          </p>

          <div className={styles.infoDivider} />

          <h2 className={styles.heading} style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}>
            Nasıl Çalışır?
          </h2>
          <ul className={styles.infoList}>
            <li><code>useCallback(fn, deps)</code>: <code>deps</code> değişmezse <code>fn</code> için <b>aynı referans</b> döner.</li>
            <li>Fonksiyonun <em>mantığı</em> değil, <em>kimliği</em> sabit kalır; çağırdığında yine aynı iş yapılır.</li>
            <li>Asıl etkisi, <code>React.memo</code>’lu çocuklara handler geçerken görülür (shallow-compare referansa bakar).</li>
          </ul>

          <pre>
            <code>{`const onSelect = useCallback((id: number) => setSelected(id), []);
return <MemoChild onSelect={onSelect} />;`}</code>
          </pre>

          <h2 className={styles.heading} style={{ textAlign: "center", fontSize: 22, marginTop: 24 }}>
            Ne Zaman Kullanmalı?
          </h2>
          <ul className={styles.infoList}>
            <li><b>Memo’lu child</b> alıyorsa ve child props’ta <b>fonksiyon referansını</b> karşılaştırıyorsa.</li>
            <li>Handler referansının <b>effect</b>/aboneliklerde tetikleyici olarak kullanımı varsa (sık resubscribe’ı önlemek için).</li>
            <li>Pahalı child’larda sırf handler referansı değişti diye tekrar render istemiyorsan.</li>
          </ul>

          <pre>
            <code>{`// Tek stabil handler + id paterni
const onSelect = useCallback((id: number) => setSelected(id), []);
<MemoRow id={row.id} onSelect={onSelect} />  // child: onClick={() => onSelect(id)}`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2 className={styles.heading} style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}>
            Ne Zaman Fayda Sağlamaz / Zararlı Olabilir?
          </h2>
          <ul className={styles.infoList}>
            <li><b>Child memo’lu değilse</b>: Referans sabitlemek render sayısını azaltmaz; sadece hook yönetim maliyeti eklenir.</li>
            <li><b>Deps sık değişiyorsa</b>: Callback her seferinde yeniden oluşturulur → kazanç yok, bookkeeping var.</li>
            <li><b>Büyük listede item başına useCallback</b>: Her item için hook state + closure tahsisi → bellek/GC yükü.</li>
            <li><b>Yanlış deps</b> → <i>stale closure</i>: Güncel state/prop yerine eski değerle çalışır.</li>
          </ul>

          <pre>
            <code>{`// KÖTÜ: her tuşta değişen query → referans sabit kalmıyor, fayda yok
const onChange = useCallback(() => doSearch(query), [query]); // query sık değişir

// KÖTÜ: büyük liste, item başına useCallback
items.map(id => {
  const onPress = useCallback(() => onSelect(id), [id]); // gereksiz; tek handler yeter
  return <Row key={id} onPress={onPress} />;
});

// İYİ: tek handler + id
const onSelect = useCallback((id: number) => setSelected(id), []);
items.map(id => <Row key={id} onPress={() => onSelect(id)} />);`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2 className={styles.heading} style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}>
            Sık Yapılan Hatalar
          </h2>
          <ul className={styles.infoList}>
            <li><b>Eksik deps</b> → bayat state/prop kullanımı. (Doğru: deps’i eksiksiz yaz veya <i>functional update</i> kullan.)</li>
            <li>Child içinde (her item) <code>useCallback</code> çağırmak. (Doğru: parent’ta tek handler tut.)</li>
            <li><b>Erken optimizasyon</b>: Profiling olmadan her handler’ı useCallback’lemek.</li>
          </ul>

          <pre>
            <code>{`// Stale closure riski
const onSave = useCallback(() => api.save(form), []); // ❌ form değişse de eski kopya
// Çözümler:
const onSave = useCallback(() => setForm(f => { /* en güncel f */ return f; }), []);
// veya (React 19+): useEvent / useEffectEvent ile güncel değerleri okuma`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2 className={styles.heading} style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}>
            Ölçerek Karar Ver (Pratik Rehber)
          </h2>
          <ul className={styles.infoList}>
            <li><b>React Profiler</b>: Child render sayısı düşüyor mu? <em>Avg/Max ms per commit</em> iyileşiyor mu?</li>
            <li><b>Chrome Performance + Memory</b>: Function/closure allocation ve JS Heap dalgalanması azalıyor mu?</li>
            <li><b>Kullanıcı hissi</b>: Rerender butonuna hızlı basarken akıcılık artıyor mu?</li>
          </ul>

          <pre>
            <code>{`// Test akışı (prod build önerilir):
// 1) Before/usecallback: Rerender'a 20-30 kez bas → Profiler kaydı
// 2) After/usecallback: Aynısını yap → Child render sayısı ~0 olmalı
// 3) Memory kutucuğu açıkken Allocation farklarını karşılaştır`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2 className={styles.heading} style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}>
            Doğru / Yanlış Paternler (Özet)
          </h2>
          <pre>
            <code>{`// ✅ DOĞRU: Tek stabil handler + id (parent)
const onSelect = useCallback((id: number) => setSelected(id), []);
<List>
  {items.map(id => <MemoRow key={id} id={id} onSelect={onSelect} />)}
</List>
// child: onClick={() => onSelect(id)}

// ✅ DOĞRU: Memo'lu child + stabil handler
const MemoRow = React.memo(function Row({ id, onSelect }: { id: number; onSelect: (id:number) => void }) {
  return <button onClick={() => onSelect(id)}>Select</button>;
});

// ⚠️ ORTA (Mid): Child içinde useCallback(..., []) — render azaltmaz, mount'ta küçük maliyet
const MidChild = React.memo(function Mid({ id, onSelect }) {
  const onPress = useCallback(() => onSelect(id), []); // gereksiz ama zararsız (küçük allocation)
  return <button onClick={onPress}>MID {id}</button>;
});

// ❌ KÖTÜ: Child içinde her item useCallback ve deps'e sık değişen değer
const BadChild = function Bad({ id, tick, onSelect }) {
  const onPress = useCallback(() => onSelect(id), [id, tick, onSelect]); // tick her değiştiğinde recompute
  return <button onClick={onPress}>BAD {id}</button>;
};`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2 className={styles.heading} style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}>
            useCallback vs React.memo vs useMemo
          </h2>
          <ul className={styles.infoList}>
            <li><b>useCallback</b>: Fonksiyon <em>referansını</em> cache’ler → handler değişmediğinde <b>child render’ı tetiklemez</b>.</li>
            <li><b>React.memo</b>: Bileşen seviyesinde <em>shallow compare</em>. Prop referansları aynıysa render’ı atlar.</li>
            <li><b>useMemo</b>: <em>Değer</em> üretimini cache’ler. Pahalı hesaplar için; render’ı tek başına azaltmaz.</li>
            <li><b>Birlikte kullanım</b>: <code>useMemo</code> ile veri referansını sabitle, <code>useCallback</code> ile handler’ı sabitle, <code>React.memo</code> ile child render’ını atla.</li>
          </ul>

          <pre>
            <code>{`const rows = useMemo(() => heavyNormalize(raw), [raw]);
const onSelect = useCallback((id: number) => setSelected(id), []);
const Grid = React.memo(({ rows, onSelect }: { rows: Row[]; onSelect: (id:number)=>void }) => /* ... */ );
return <Grid rows={rows} onSelect={onSelect} />;`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2 className={styles.heading} style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}>
            Hızlı Checklist
          </h2>
          <ul className={styles.infoList}>
            <li>Child <b>React.memo</b> mu? Handler referansı değişince gerçekten render oluyor mu?</li>
            <li>Handler’ı <b>tek yerde</b> tutabilir misin? (Tek handler + id paterni)</li>
            <li>Deps <b>nadir</b> mi değişiyor? Sık değişiyorsa <code>useCallback</code>’i bırak.</li>
            <li>Profiling yaptın mı? <b>Somut kazanç</b> yoksa kaldır.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
