import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";

export default function BeforeIndex() {
  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>BEFORE</h1>
          <p className={styles.text}>
            Burada iyileştirme öncesi örnekleri göreceksin. Soldan demo seç.
          </p>
        </div>
      </div>
    </section>
  );
}
