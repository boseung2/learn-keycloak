# Learn Keycloak

Keycloak 인증 시스템을 학습하기 위한 전체 통합 프로젝트입니다.  
Docker Compose 기반의 Keycloak + Postgres와 함께 Spring Boot 백엔드, Next.js 프론트엔드, 커스텀 로그인 테마까지 포함되어 있습니다.

## 프로젝트 구조

```
learn-keycloak/
├── docker-compose.yml              # Keycloak + Postgres 컨테이너 구성
├── Dockerfile                      # (선택) Keycloak 커스텀 이미지
├── keycloak-theme/                 # Keycloak 커스텀 로그인 테마
│   └── custom-login/
│       └── login/
│           ├── login.ftl           # 로그인 페이지 템플릿
│           ├── register.ftl        # 회원가입 페이지 템플릿
│           ├── messages/           # 다국어 메시지 (한글)
│           └── resources/css/      # 커스텀 CSS (SaaS 스타일)
├── spring-keycloak-server/         # Spring Boot 백엔드 (OAuth2 Client + Resource Server)
│   ├── src/main/java/
│   │   └── com/example/keycloak/
│   │       ├── KeycloakDemoApplication.java
│   │       ├── config/SecurityConfig.java
│   │       └── web/ApiController.java
│   └── src/main/resources/
│       └── application.yml         # Keycloak 연동 설정
└── next-keycloak-web/              # Next.js 프론트엔드 (App Router)
    ├── app/
    │   ├── auth-context.jsx        # Keycloak 인증 컨텍스트
    │   ├── providers.jsx           # 전역 프로바이더
    │   ├── page.js                 # 메인 페이지
    │   └── protected/page.jsx      # 보호된 페이지
    └── lib/keycloak.js             # Keycloak 클라이언트 초기화
```

## 주요 구성 요소

### 1. Keycloak + Postgres (Docker Compose)
- **Keycloak**: 인증/인가 서버 (포트: 9001)
- **Postgres**: Keycloak 데이터 저장소
- **커스텀 테마**: SaaS 느낌의 현대적인 로그인/회원가입 UI
- **기본 언어**: 한글

### 2. Spring Boot 백엔드
- **포트**: 8081
- **역할**: OAuth2 Client + Resource Server
- **기능**:
  - Keycloak 로그인 리다이렉트
  - JWT 토큰 검증
  - 보호된 API 엔드포인트
  - 사용자 정보 조회

### 3. Next.js 프론트엔드
- **포트**: 3001
- **역할**: Keycloak JS 클라이언트
- **기능**:
  - 로그인/로그아웃 버튼
  - 회원가입 리다이렉트
  - 보호된 페이지 접근
  - 사용자 정보 표시
  - 백엔드 API 호출 (토큰 포함)

## 실행 방법

### 사전 준비
- Docker Desktop 설치 및 실행
- Java 17+ (Spring Boot용)
- Node.js 18+ (Next.js용)
- Gradle (또는 Gradle Wrapper 사용)

### 1단계: Keycloak 실행

```bash
# 프로젝트 루트에서
docker compose up -d

# 상태 확인
docker compose ps

# 로그 확인
docker compose logs keycloak
```

- Keycloak 접속: `http://localhost:9001`
- Admin Console: `admin / admin`으로 로그인
- Realm: `demo` (자동 생성됨)

### 2단계: Keycloak 초기 설정

#### 클라이언트 생성 (demo-client)
1. Admin Console → Realm `demo` → Clients → Create Client
2. 설정:
   - Client ID: `demo-client`
   - Client authentication: OFF (Public)
   - Standard Flow: Enabled
   - Valid Redirect URIs:
     - `http://localhost:3001/*`
     - `http://localhost:8081/login/oauth2/code/keycloak`
   - Web Origins: `http://localhost:3001`, `http://localhost:8081`

#### 사용자 생성 (선택)
1. Admin Console → Realm `demo` → Users → Add user
2. Username 입력 → Save
3. Credentials 탭 → Set password (Temporary: OFF)

#### 회원가입 활성화 (선택)
1. Realm `demo` → Realm Settings → Login
2. User registration: ON

### 3단계: Spring Boot 백엔드 실행

```bash
cd spring-keycloak-server

# Gradle 실행 (Wrapper 사용)
./gradlew bootRun

# 또는 직접 실행
gradle bootRun
```

- 실행 포트: `http://localhost:8081`
- 테스트 엔드포인트:
  - `/api/secure`: 보호된 API
  - `/api/user`: 사용자 정보

### 4단계: Next.js 프론트엔드 실행

```bash
cd next-keycloak-web

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

- 실행 포트: `http://localhost:3001`
- 메인 페이지에서 로그인/회원가입 가능

## 테스트 흐름

1. **로그인 테스트**
   - `http://localhost:3001` 접속
   - "로그인" 버튼 클릭
   - Keycloak 로그인 화면에서 계정 입력
   - 메인 페이지로 리다이렉트 → 사용자 정보 표시

2. **회원가입 테스트**
   - "회원가입" 버튼 클릭
   - 정보 입력 후 가입
   - 로그인 → 메인 페이지

3. **보호된 페이지 테스트**
   - 로그인 후 "보호 페이지" 버튼 클릭
   - 사용자 정보와 토큰 클레임 확인

4. **백엔드 API 테스트**
   - "/api/secure 호출" 버튼 클릭
   - Spring Boot API 응답 확인

## 주요 설정 정보

### Keycloak
- URL: `http://localhost:9001`
- Realm: `demo`
- Admin: `admin / admin`
- Client ID: `demo-client`

### Spring Boot (application.yml)
```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          keycloak:
            client-id: demo-client
            client-secret: demo-secret
        provider:
          keycloak:
            issuer-uri: http://localhost:9001/realms/demo
```

### Next.js (환경 변수)
- `NEXT_PUBLIC_KEYCLOAK_URL`: `http://localhost:9001`
- `NEXT_PUBLIC_KEYCLOAK_REALM`: `demo`
- `NEXT_PUBLIC_KEYCLOAK_CLIENT_ID`: `demo-client`

## 커스텀 테마

로그인/회원가입 화면은 SaaS 스타일로 커스터마이징되어 있습니다:
- 좌우 분할 레이아웃
- 그라데이션 브랜딩 영역
- 깔끔한 폼 스타일
- 한글 메시지
- 반응형 디자인

테마 수정: `keycloak-theme/custom-login/login/`

## 문제 해결

### Keycloak 로그인 실패
- Redirect URI가 정확한지 확인
- Client 설정에서 Standard Flow Enabled 확인
- 브라우저 쿠키/세션 삭제 후 재시도

### CORS 오류
- Spring Boot SecurityConfig에 CORS 설정 추가
- Keycloak Client 설정에서 Web Origins 확인

### 테마 적용 안 됨
- Keycloak 재시작: `docker compose down && docker compose up -d`
- Realm Settings → Themes → Login Theme을 `custom-login`으로 선택
- 브라우저 강력 새로고침

### 세션 충돌
- Keycloak 로그아웃: `http://localhost:9001/realms/demo/protocol/openid-connect/logout`
- 브라우저 시크릿 모드 사용
- 쿠키/세션 삭제

## 다음 단계

- [ ] Google 소셜 로그인 추가
- [ ] Role 기반 접근 제어 (RBAC)
- [ ] 다중 Realm 구성
- [ ] Production 배포 설정
- [ ] API Gateway 통합

## 참고 자료

- [Keycloak 공식 문서](https://www.keycloak.org/documentation)
- [Spring Security OAuth2](https://spring.io/projects/spring-security-oauth)
- [Keycloak JS Adapter](https://www.keycloak.org/docs/latest/securing_apps/#_javascript_adapter)
