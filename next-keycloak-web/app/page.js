"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import { useAuth } from "./auth-context";

export default function Home() {
  const { initialized, authenticated, profile, token, login, logout, register } =
    useAuth();
  const [apiResult, setApiResult] = useState(null);
  const [apiError, setApiError] = useState(null);

  const profilePreview = useMemo(() => {
    if (!profile) {
      return null;
    }
    return {
      sub: profile.sub,
      preferred_username: profile.preferred_username,
      email: profile.email,
    };
  }, [profile]);

  const callSecureApi = async () => {
    setApiResult(null);
    setApiError(null);

    if (!token) {
      setApiError("토큰이 없습니다. 먼저 로그인하세요.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8081/api/secure", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const text = await response.text();
        setApiError(`API 오류: ${response.status} ${text}`);
        return;
      }

      const data = await response.json();
      setApiResult(data);
    } catch (error) {
      setApiError("API 호출 실패");
    }
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Keycloak 로그인 테스트</h1>
          <p>로그인/회원가입 후 메인과 보호 페이지 이동을 확인합니다.</p>
        </div>
        <div className={styles.ctas}>
          <button
            className={`${styles.button} ${styles.primary}`}
            onClick={login}
            disabled={!initialized}
          >
            로그인
          </button>
          <button
            className={`${styles.button} ${styles.secondary}`}
            onClick={register}
            disabled={!initialized}
          >
            회원가입
          </button>
          <button
            className={`${styles.button} ${styles.secondary}`}
            onClick={logout}
            disabled={!initialized || !authenticated}
          >
            로그아웃
          </button>
          <Link className={`${styles.button} ${styles.secondary}`} href="/protected">
            보호 페이지
          </Link>
        </div>
        <section className={styles.panel}>
          <h2>세션 상태</h2>
          <p>초기화: {initialized ? "완료" : "진행 중"}</p>
          <p>로그인: {authenticated ? "예" : "아니오"}</p>
          {profilePreview ? (
            <pre className={styles.code}>
              {JSON.stringify(profilePreview, null, 2)}
            </pre>
          ) : (
            <p>로그인 후 사용자 정보가 표시됩니다.</p>
          )}
        </section>
        <section className={styles.panel}>
          <h2>백엔드 보호 API 테스트</h2>
          <button
            className={`${styles.button} ${styles.primary}`}
            onClick={callSecureApi}
            disabled={!initialized || !authenticated}
          >
            /api/secure 호출
          </button>
          {apiResult && (
            <pre className={styles.code}>
              {JSON.stringify(apiResult, null, 2)}
            </pre>
          )}
          {apiError && <p className={styles.error}>{apiError}</p>}
        </section>
      </main>
    </div>
  );
}
