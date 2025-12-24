import Head from "next/head";
import Link from "next/link";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Performance Optimization</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className={styles.wrap}>
        <h1 className={styles.title}>Performance Optimization</h1>
        <p className={styles.subtitle}>Demo landing</p>

        <div className={styles.actions}>
          <Link href="/before" className={`${styles.btn} ${styles.primary}`}>
            Lets Go!
          </Link>
        </div>
      </main>
    </>
  );
}
