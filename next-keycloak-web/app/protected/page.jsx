"use client";

import { useEffect } from "react";
import Link from "next/link";
import styles from "../page.module.css";
import { useAuth } from "../auth-context";

export default function ProtectedPage() {
  const { initialized, authenticated, profile, login, logout } = useAuth();

  useEffect(() => {
    if (initialized && !authenticated) {
      login();
    }
  }, [initialized, authenticated, login]);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>보호 페이지</h1>
          <p>로그인 상태에서만 접근할 수 있습니다.</p>
        </div>
        <div className={styles.ctas}>
          <button
            className={`${styles.button} ${styles.secondary}`}
            onClick={logout}
            disabled={!authenticated}
          >
            로그아웃
          </button>
          <Link className={`${styles.button} ${styles.secondary}`} href="/">
            메인으로
          </Link>
        </div>
        <section className={styles.panel}>
          <h2>사용자 정보</h2>
          {profile ? (
            <pre className={styles.code}>{JSON.stringify(profile, null, 2)}</pre>
          ) : (
            <p>로그인 후 정보가 표시됩니다.</p>
          )}
        </section>
      </main>
    </div>
  );
}
