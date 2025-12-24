import Link from "next/link";
import { useRouter } from "next/router";
import { memo, useMemo } from "react";
import styles from "@/styles/Showcase.module.css";

const BEFORE = [
  { href: "/before/memo", label: "React.memo" },
  { href: "/before/usememo", label: "useMemo" },
  { href: "/before/usememo-bad", label: "useMemo (bad)" },
  { href: "/before/usecallback", label: "useCallback" },
  { href: "/before/usecallback-bad", label: "useCallback (bad)" },
] as const;

const AFTER = [
  { href: "/after/memo", label: "React.memo" },
  { href: "/after/usememo", label: "useMemo" },
  { href: "/after/usememo-bad", label: "useMemo (bad)" },
  { href: "/after/usecallback", label: "useCallback" },
  { href: "/after/usecallback-bad", label: "useCallback (bad)" },
  { href: "/after/usecallback-mid", label: "useCallback (mid memoized child)" },
] as const;

const INFO = [
  { href: "/info/reactmemo", label: "React.memo" },
  { href: "/info/usememo", label: "useMemo" },
  { href: "/info/usecallback", label: "useCallback" },
] as const;

/** Tek tek link item'ı: sadece href/label/active değiştiğinde render olur */
type ItemProps = { href: string; label: string; active: boolean };
const PureItem = memo(
  function PureItem({ href, label, active }: ItemProps) {
    return (
      <Link
        href={href}
        className={`${styles.navLink} ${active ? styles.active : ""}`}
      >
        {label}
      </Link>
    );
  },
  (prev, next) =>
    prev.href === next.href &&
    prev.label === next.label &&
    prev.active === next.active
);

function SidebarInner() {
  const { asPath } = useRouter();

  // Aktif kontrolü alt kırılım yoksa strict eşitlik ile yeterli
  const beforeList = useMemo(
    () =>
      BEFORE.map((i) => (
        <PureItem
          key={i.href}
          href={i.href}
          label={i.label}
          active={asPath === i.href}
        />
      )),
    [asPath]
  );

  const afterList = useMemo(
    () =>
      AFTER.map((i) => (
        <PureItem
          key={i.href}
          href={i.href}
          label={i.label}
          active={asPath === i.href}
        />
      )),
    [asPath]
  );

  const infoList = useMemo(
    () =>
      INFO.map((i) => (
        <PureItem
          key={i.href}
          href={i.href}
          label={i.label}
          active={asPath === i.href}
        />
      )),
    [asPath]
  );

  return (
    <aside className={styles.sidebar}>
      <div className={styles.navGroup}>
        <div className={styles.navTitle}>Before</div>
        <div className={styles.nav}>{beforeList}</div>
      </div>

      <div className={styles.navGroup}>
        <div className={styles.navTitle}>After</div>
        <div className={styles.nav}>{afterList}</div>
      </div>

      <div className={styles.navGroup}>
        <div className={styles.navTitle}>Info</div>
        <div className={styles.nav}>{infoList}</div>
      </div>
    </aside>
  );
}

/** Dış sarmalayıcıyı da memo’lamak, props sabitken tekrarları önler */
export default memo(SidebarInner);
