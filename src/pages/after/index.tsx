import styles from "@/styles/Showcase.module.css";
import Sidebar from "@/components/Sidebar";

export default function AfterIndex() {
  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.card}>
          <h1 className={styles.heading}>AFTER</h1>
          <p className={styles.text}>
            Burada optimizasyon sonrası hâller var. Soldan demo seç.
          </p>
        </div>
      </div>
    </section>
  );
}
