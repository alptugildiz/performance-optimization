// src/pages/info/usememo.tsx
import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";

export default function InfoUseMemoPage() {
  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <article className={styles.infoCard}>
          <h1 className={styles.infoHeading}>useMemo — Detaylı Anlatım</h1>
          <p className={styles.infoSubtle}>
            <code>useMemo</code>, pahalı bir hesaplamanın <em>sonucunu</em>{" "}
            cache’ler. Bağımlılıklar (deps) değişmediği sürece aynı değeri
            döndürür. Amaç, <b>gereksiz hesap</b> ve
            <b> referans değişimine bağlı gereksiz render</b>ları azaltmaktır.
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
              <code>useMemo(factory, deps)</code>: <code>deps</code> değişmezse{" "}
              <code>factory</code> yeniden çalışmaz.
            </li>
            <li>
              Döndürülen değer memoize edilir; sonraki render’larda{" "}
              <b>aynı referans</b> korunur.
            </li>
            <li>
              Sadece <b>saf</b> hesaplar için kullanın (yan etki yok).
              Fetch/abonelik gibi işler <code>useEffect</code>’te olmalı.
            </li>
          </ul>

          <pre>
            <code>{`const result = useMemo(() => heavyCompute(data, filter), [data, filter]);`}</code>
          </pre>

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 24 }}
          >
            Ne Zaman Kullanmalı?
          </h2>
          <ul className={styles.infoList}>
            <li>
              <b>Pahalı hesap</b> yapıyorsanız ve deps <b>nadiren</b>{" "}
              değişiyorsa.
            </li>
            <li>
              Memo’lu child’a <b>büyük veri</b> veya <b>türemiş sonuç</b>{" "}
              iletiyorsanız (referans sabitliği önemliyse).
            </li>
            <li>
              Selector/filtreleme/sıralama gibi hesapları tekrar tekrar yapmamak
              istiyorsanız.
            </li>
          </ul>

          <pre>
            <code>{`// Büyük listeyi filtreleme (pahalı) — data ya da filter değişmedikçe tekrar etme
const filtered = useMemo(() => heavyFilter(list, filter), [list, filter]);
return <MemoChild data={filtered} />; // referans sabit → gereksiz render azalır`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            Ne Zaman Fayda Sağlamaz / Zararlı Olabilir?
          </h2>
          <ul className={styles.infoList}>
            <li>
              Hesap <b>zaten ucuzsa</b> (küçük toplama, basit map). useMemo’nun
              kendi overhead’i gereksiz olur.
            </li>
            <li>
              <b>Deps sık değişiyorsa</b> cache sürekli invalid olur → kazanım
              yok, maliyet var.
            </li>
            <li>
              Sadece “referansı sabitlemek” için ama sabitlik{" "}
              <b>kritik değilse</b>.
            </li>
            <li>
              Yan etki/async işleri <code>useMemo</code> içine koymak
              (anti-pattern).
            </li>
            <li>
              JSX’i alışkanlıkla memoize etmek; çoğu durumda gereksiz karmaşa.
            </li>
          </ul>

          <pre>
            <code>{`// KÖTÜ: Ucuz iş + her render değişen dependency (tick) → cache sürekli bozulur
const x = useMemo(() => n + 1, [n, tick]); // gereksiz ve daha yavaş olabilir

// İYİ: Pahalı iş + nadir değişen deps
const table = useMemo(() => computePivot(rows, columns), [rows, columns]);`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            Sık Yapılan Hatalar
          </h2>
          <ul className={styles.infoList}>
            <li>
              <b>Yan etkiler</b> (setState, fetch, log) useMemo içinde — doğru
              yer <code>useEffect</code>.
            </li>
            <li>
              Deps dizisini yanlış kurmak → beklenmeyen yeniden hesaplamalar
              veya bayat değer.
            </li>
            <li>Okunabilirliği düşüren gereksiz useMemo katmanları.</li>
          </ul>

          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            Ölçerek Karar Ver (Pratik Rehber)
          </h2>
          <ul className={styles.infoList}>
            <li>
              <b>Profiler</b> ile: <em>avg / p95 ms per commit</em> düşüyor mu?
            </li>
            <li>
              <b>Compute sayacı</b> ile: pahalı hesap gerçekten daha az
              çalışıyor mu?
            </li>
            <li>
              <b>Click → paint</b> gecikmesi kısalıyor mu? (UX hissi)
            </li>
            <li>
              <b>Heap</b> dalgalanması sapıtıyor mu? (gereksiz büyük cache’ler?)
            </li>
          </ul>

          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            Mini Örnekler
          </h2>
          <pre>
            <code>{`// Doğru: pahalı filtreleme ve referans sabitleme
const filtered = useMemo(() => heavyFilter(list, q), [list, q]);
return <MemoGrid rows={filtered} />;

// Gereksiz: ucuz hesap
const plus = useMemo(() => n + 1, [n]); // direkt n + 1 yazmak daha sade

// Yanlış: yan etki
const value = useMemo(() => {
  fetch('/api') // ❌ yan etki
  return compute();
}, [deps]);`}</code>
          </pre>

          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            Hızlı Checklist
          </h2>
          <ul className={styles.infoList}>
            <li>
              Hesap <b>pahalı</b> mı?
            </li>
            <li>
              Deps <b>çoğu zaman aynı</b> mı?
            </li>
            <li>
              Değeri prop/dep olarak verirken <b>referans sabitliği</b> kritik
              mi?
            </li>
            <li>
              Profiling yaptın mı? Fayda net mi? Değilse <b>kaldır</b>.
            </li>
          </ul>
          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            useMemo vs React.memo — Farklar
          </h2>

          <ul className={styles.infoList}>
            <li>
              <b>Kapsam:</b> <code>useMemo</code> <em>değer</em> üretimini
              (hesap sonucunu) cache’ler;
              <code>React.memo</code> ise <em>bileşen</em> seviyesinde, props
              aynıysa render’ı atlar.
            </li>
            <li>
              <b>Tetikleyici:</b> <code>useMemo</code> yalnızca{" "}
              <code>deps</code> değiştiğinde yeniden hesaplar;
              <code>React.memo</code> props’ları <em>shallow compare</em> ile
              kıyaslar (referans eşitliği önemli).
            </li>
            <li>
              <b>Amaç:</b> <code>useMemo</code> pahalı hesaplamayı azaltır ve
              aynı referansı korur;
              <code>React.memo</code> gereksiz <em>child render</em>larını
              azaltır.
            </li>
            <li>
              <b>Tipik kullanım:</b> <code>useMemo</code> → filtre/sıralama/agg.
              gibi türemiş veri;
              <code>React.memo</code> → büyük/karmaşık child bileşenler.
            </li>
            <li>
              <b>Birlikte kullanım:</b> Türemiş veriyi <code>useMemo</code> ile
              sabitle, onu <code>React.memo</code>’lu child’a prop olarak ver →
              hem hesap hem render kazanımı.
            </li>
          </ul>

          <pre>
            <code>{`// useMemo: pahalı hesap sonucunu cache'ler
const filtered = useMemo(() => heavyFilter(list, q), [list, q]);

// React.memo: props aynıysa child render'ını atlar
const Grid = React.memo(function Grid({ rows }: { rows: Row[] }) {
  return <table>{/* ... */}</table>;
});

// Birlikte:
<Grid rows={filtered} /> // filtered referansı sabit → Grid gereksiz render etmez`}</code>
          </pre>

          <ul className={styles.infoList}>
            <li>
              <b>Yanlış beklenti:</b> <code>useMemo</code> component render’ını
              otomatik azaltmaz; sadece değeri cache’ler.
            </li>
            <li>
              <b>Yanlış beklenti:</b> <code>React.memo</code> pahalı hesapları
              tek başına azaltmaz; child içinde yine hesap varsa çalışır.
            </li>
          </ul>
          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            useEffect vs useMemo — Doğru Araç / Doğru İş
          </h2>

          <ul className={styles.infoList}>
            <li>
              <b>Ne yapar?</b>
              <ul>
                <li>
                  <code>useMemo</code>: <i>Saf</i> bir <b>hesabın sonucunu</b>{" "}
                  cache’ler (deps değişmezse yeniden hesaplamaz).
                </li>
                <li>
                  <code>useEffect</code>: <b>yan etkileri</b> (fetch, abonelik,
                  timer, DOM/SDK erişimi) <i>commit’ten sonra</i> çalıştırır.
                </li>
              </ul>
            </li>
            <li>
              <b>Ne zaman çalışır?</b>
              <ul>
                <li>
                  <code>useMemo</code> <i>render sırasında</i> çalışır (pure
                  olmalı, yan etki yok).
                </li>
                <li>
                  <code>useEffect</code> DOM güncellendikten <i>sonra</i>{" "}
                  çalışır (cleanup destekler).
                </li>
              </ul>
            </li>
            <li>
              <b>Neden ayrım önemli?</b>
              <ul>
                <li>
                  Concurrent/StrictMode’da render iptal edilebilir; yan etkiler
                  render’da tetiklenirse <b>çift istek</b>, <b>sızıntı</b>{" "}
                  olabilir.
                </li>
                <li>
                  <code>useEffect</code> cleanup ile abonelik/timer gibi
                  kaynakları güvenle kapatır.
                </li>
              </ul>
            </li>
          </ul>

          <pre>
            <code>{`// ✅ useMemo: sadece saf hesap (yan etki yok)
const filtered = useMemo(() => heavyFilter(items, q), [items, q]);

// ✅ useEffect: yan etki + cleanup
useEffect(() => {
  let alive = true;
  const sub = socket.subscribe("news", onMsg);
  fetch("/api/data").then(r => r.json()).then(d => { if (alive) setData(d); });
  return () => { alive = false; sub.unsubscribe(); };
}, [socket, q]);

// ❌ Yanlış: useMemo içinde yan etki
const value = useMemo(() => {
  fetch("/api")         // yan etki
  setState(123)         // yan etki
  return compute();
}, [deps]);`}</code>
          </pre>

          <ul className={styles.infoList}>
            <li>
              <b>Hızlı kural:</b> Hesap safsa <code>useMemo</code>; dış dünyaya
              dokunuyorsa <code>useEffect</code>.
            </li>
            <li>
              <b>Performans:</b> useMemo’yı yalnız pahalı ve nadir değişen
              hesaplarda kullan; ucuz işlerde maliyeti gereksizdir.
            </li>
          </ul>
          <div className={styles.infoDivider} />

          <h2
            className={styles.heading}
            style={{ textAlign: "center", fontSize: 22, marginTop: 8 }}
          >
            Uygulamalı Örnek:{" "}
            <span style={{ whiteSpace: "nowrap" }}>
              fetch → useMemo(transform)
            </span>
          </h2>

          <p className={styles.infoSubtle}>
            1000+ satırlık bir liste <b>fetch</b> edilir (ham veri), pahalı
            dönüşüm/normalize işlemi ise
            <b> useMemo</b> ile <i>yalnızca bağımlılıklar değiştiğinde</i>{" "}
            çalıştırılır. Sık değişen filtre/sort gibi işlemler bir üstteki
            memoize sonuç üzerinde yapılır.
          </p>

          <ul className={styles.infoList}>
            <li>
              <b>Ham veri</b> state’te tutulur (<code>raw</code>), yan etki{" "}
              <code>useEffect</code>’tedir.
            </li>
            <li>
              <b>Normalize</b> (pahalı kısım) yalnızca <code>raw</code>{" "}
              değiştiğinde <code>useMemo</code> ile yeniden hesaplanır.
            </li>
            <li>
              <b>Filtre/Sıralama</b> gibi sık değişen işlemler, normalize
              edilmiş çıktı üzerinde ayrı bir <code>useMemo</code> katmanıyla
              yapılır.
            </li>
            <li>
              Türemiş değer (<code>view</code>) <b>React.memo</b>’lu çocuklara
              prop olarak verildiğinde <b>gereksiz render</b> azalır.
            </li>
          </ul>

          <pre>
            <code>{`// useEffect (fetch) + useMemo (transform) örneği
import { useEffect, useMemo, useState } from "react";

type Row = { id: string; name: string; date: string; value: number };

// 1) Ham veriyi getir: yan etki -> useEffect
function Example() {
  const [raw, setRaw] = useState<Row[]>([]);
  const [filter, setFilter] = useState("");
  const [sortKey, setSortKey] = useState<"name" | "date" | "value">("name");

  useEffect(() => {
    let alive = true;
    (async () => {
      const res = await fetch("/api/rows");
      const data: Row[] = await res.json();
      if (alive) setRaw(data); // sadece ham veri
    })();
    return () => { alive = false; };
  }, []);

  // 2) Nadir değişen pahalı iş: normalize (yalnızca raw değişince)
  function normalize(rows: Row[]) {
    return rows.map(r => ({ ...r, _date: new Date(r.date) as Date }));
  }
  const normalized = useMemo(() => normalize(raw), [raw]);
`}</code>
          </pre>

          <ul className={styles.infoList}>
            <li>
              <b>Ne zaman kullanma?</b> Hesap ucuzsa veya bağımlılıklar sürekli
              değişiyorsa, <code>useMemo</code> overhead’i faydayı gölgeler.
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
