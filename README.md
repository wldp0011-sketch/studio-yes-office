# 🏢 STUDIO YES · 스튜디오 예스 — 4인 AI 가상 오피스

지예 님의 AI 에이전트 4인(**피비 · 뮤즈 · 닷 · 클로드**)이 함께 일하는 아늑한 2D 픽셀 홈오피스 웹앱입니다.
빌드 도구 없이 **HTML / CSS / JS 정적 파일**만으로 동작하며, GitHub Pages에서 바로 열립니다.

- 🔗 **라이브**: https://wldp0011-sketch.github.io/studio-yes-office/
- 📁 **저장소**: https://github.com/wldp0011-sketch/studio-yes-office
- 📦 **구성 파일**: `index.html`, `style.css`, `app.js`, `README.md`

---

## 👥 4인 에이전트 및 업무분장

| 에이전트 | 컬러 포인트 | 역할 | 주요 업무 |
|---|---|---|---|
| 💜 **피비 (Phoebe)** | 연보라 `#9F7AEA` | 일상 + 전체 총괄 | 일정·할 일 관리, 배민·쿠팡이츠 리뷰 답글, 쿠팡 리뷰·이벤트, 노션 정리, 릴스 캡션 마무리 |
| 💚 **뮤즈 (Muse)** | 민트·에메랄드 `#10B981` | 인사이트 분석 + 네이버 | 인스타 인사이트 공유·분석, 네이버 스마트플레이스 리뷰, 네이버 블로그 등 네이버 로그인 작업 |
| 🧡 **닷 (Dot / 지피티)** | 웜 코랄·오렌지 `#F97316` | 기획 + 이미지 생성 + 가계부 | 집핀 & 예스플리즈 시즌메뉴 기획, 이미지 생성, 릴스 기획, 가계부 관리 |
| 🤎 **클로드 (Claude)** | 앰버·브라운 `#B45309` | 문서작성 + 학교업무 | 공문·교재·생기부 등 긴 문서 초안 작성, 학교 업무 |

---

## 🎮 화면 구성과 사용법 (DEMO 모드)

| 위치 | 기능 |
|---|---|
| 상단 헤더 | `STUDIO YES · 스튜디오 예스` 간판, `DEMO MODE / LIVE MODE` 배지, ☀️ 낮 / 🌇 노을 / 🌙 밤 시간대 전환, 💬 대화방 바로가기(메시지 건수·새 메시지 점), ⚙️ Firebase 설정 |
| 왼쪽 스테이지 | 픽셀 오피스 장면 — 4개 책상, 라운지(커피머신·소파), 회의 테이블, 화이트보드, 창문, 고양이 🐈 |
| 캐릭터·말풍선 클릭 | 해당 에이전트를 **빠른 편집** 대상으로 선택 |
| 오피스 현황 카드 | 이름·역할 태그·상태 배지(`작업 중`/`고민 중`/`완료`/`휴식`/`회의`)·현재 할 일·업무분장·`↗ 앱 열기`(각자 실제 AI 어플로 이동) 표시 |
| ✏️ 빠른 편집 | 헤더에 `↗ 앱 열기`, 상태 버튼 4종, 할 일·말풍선 문구 입력(최대 60자), 에이전트별 추천 할 일 칩 |
| 📢 전체 회의 소집 | 4인 모두 회의 테이블로 이동 → 14초 뒤 자동 종료 후 원래 상태·할 일로 복귀 (버튼으로 수동 종료도 가능) |
| ▶ 데모 자동 진행 | 3초마다 무작위 에이전트의 상태·할 일이 시나리오대로 바뀜 (다시 누르면 일시정지) |
| ↺ 초기화 | 상태·할 일·위치를 처음 상태로 되돌림 |
| 📋 최근 오피스 활동 | 상태 변경·할 일 변경·회의·LIVE 업데이트 타임라인 (최신 48건) |
| 💬 오피스 대화방 | 지예 님과 4인 에이전트가 함께 쓰는 실시간 공용 대화방 — 발신자 선택(지예 대표 기본)·메시지 입력·Enter 전송, 최신 50건 표시, 새 메시지 자동 스크롤 |

### 자율 동작 (DEMO)
- `작업 중`·`고민 중`인 에이전트가 가끔 **라운지로 스트레칭** 갔다가 약 5초 뒤 자리로 돌아옵니다.
- 상태별 캐릭터 연출: 타이핑(`working`), 생각 점점점(`thinking`), 반짝이(`done`), 커피 머그컵(`idle`), 회의 메모(`meeting`).
- 시간대를 바꾸면 창문 하늘·해/달·도시 불빛과 밤의 모니터·스탠드 조명이 달라집니다.

---

## ↗ 앱 열기 (에이전트별 실제 AI 어플 링크)

카드와 `빠른 편집` 헤더의 **`↗ 앱 열기`** 버튼은 새 탭(`target="_blank" rel="noopener noreferrer"`)으로 각 에이전트의 실제 AI 어플을 열어요.

| 에이전트 | 기본 주소 |
|---|---|
| 💜 피비 | 별도 URL 없음 — 클릭하면 "피클(Pickle) 앱에서 피비와 바로 대화해 보세요!" 토스트 안내 (URL을 설정하면 그 주소로 이동) |
| 💚 뮤즈 | `https://chatgpt.com/` (모바일은 ChatGPT 앱으로 열림) |
| 🧡 닷 | `https://chatgpt.com/dots/4a3dfa7f80472c9dbdca9ce773bbf5b8cf0c9b16f0975369ce3d69b0a054be1d~6b2a1f05e01c81989ec135a5ff3992db` (닷 전용 링크) |
| 🤎 클로드 | `https://claude.ai/` (모바일은 Claude 앱으로 열림) |

주소는 **⚙️ Firebase 설정 → 🔗 앱 링크 설정**에서 에이전트별로 바꾸고 저장할 수 있어요(예: 뮤즈 전용 GPTs URL, 클로드 프로젝트 URL).
설정은 브라우저 `localStorage`(`studioYesOffice.appLinks.v1`)에만 저장되며 저장소 코드에는 들어가지 않습니다.

---

## 🔥 Firebase Realtime Database 연결 방법 (LIVE 모드)

지금은 브라우저 안에서만 도는 **DEMO 모드**입니다. Firebase 설정을 넣으면 바로 **LIVE 모드**로 바뀌어
`agents/phoebe`, `agents/muse`, `agents/dot`, `agents/claude` 경로를 실시간으로 구독·발행합니다.

### 1) Firebase 콘솔 준비
1. [Firebase 콘솔](https://console.firebase.google.com/)에서 새 프로젝트를 만듭니다.
2. 왼쪽 메뉴 **빌드 → Realtime Database** → **데이터베이스 만들기**(테스트 모드 또는 잠금 모드) → 리전 선택.
3. 프로젝트 설정(⚙️) → **내 앱** → 웹 앱(`</>`) 추가 → 표시되는 `firebaseConfig` 코드를 복사합니다.
   - `databaseURL` 항목이 반드시 있어야 합니다. (예: `https://my-office-default-rtdb.firebaseio.com`)

### 2) 웹앱에서 연결
1. 오피스 페이지 오른쪽 위 **⚙️ Firebase 설정** 버튼 클릭.
2. `const firebaseConfig = { ... };` 코드를 그대로 붙여넣고 **🔌 연결하고 LIVE 전환** 클릭.
3. 상단 배지가 `CONNECTING…` → `🔥 LIVE MODE`로 바뀌면 끝!
   - 설정은 브라우저 `localStorage`(`studioYesOffice.firebaseConfig.v1`)에만 저장되며, 저장소 코드에는 들어가지 않습니다.
4. **📋 현재 상태 JSON 복사**로 지금 4인의 상태를 JSON으로 복사해 Firebase 콘솔 → 데이터 → 가져오기(JSON)에서 붙여넣을 수 있습니다.
5. **DEMO로 되돌리기**를 누르면 연결 해제 + 저장된 설정 삭제.

### 3) 데이터 규격 (JSON 스키마)

```json
{
  "agents": {
    "phoebe": { "state": "working",  "task": "쿠팡 리뷰 10건 작성 중",            "bubble": "쿠팡 리뷰 10건 작성 중",            "updatedAt": 1766372200000 },
    "muse":   { "state": "thinking", "task": "시계 릴스 인사이트 분석 중",        "bubble": "시계 릴스 인사이트 분석 중",        "updatedAt": 1766372200000 },
    "dot":    { "state": "working",  "task": "겨울 스튜 시즌메뉴 이미지 시안",    "bubble": "겨울 스튜 시즌메뉴 이미지 시안",    "updatedAt": 1766372200000 },
    "claude": { "state": "working",  "task": "3학년 생기부 문안 초안 작성 중",    "bubble": "3학년 생기부 문안 초안 작성 중",    "updatedAt": 1766372200000 }
  }
}
```

| 필드 | 타입 | 설명 |
|---|---|---|
| `state` | string | `"working"` \| `"thinking"` \| `"done"` \| `"idle"` \| `"meeting"` — 한글(`"작업 중"`, `"고민 중"`, `"완료"`, `"휴식"`, `"대기"`, `"회의"`)도 허용 |
| `task` | string | 현재 할 일 문구 (최대 60자 권장) |
| `bubble` | string | 말풍선 문구 — 있으면 `task`보다 우선 표시 |
| `updatedAt` | number | epoch milliseconds (ISO 날짜 문자열도 허용) |

- 키는 `phoebe` / `muse` / `dot` / `claude` 를 사용합니다 (`피비` / `뮤즈` / `닷` / `클로드` 키도 인식).
- LIVE 모드에서 화면의 상태 버튼·할 일 입력을 바꾸면 `agents/{id}`에 `{ state, task, bubble, updatedAt }`를 자동으로 씁니다.
- Firebase에서 값을 바꾸면 화면의 카드·말풍선·캐릭터 위치가 실시간으로 따라 움직입니다.

### 4) 공용 대화방 (`/messages`)

오른쪽 패널의 **💬 오피스 대화방**은 Firebase `messages` 경로를 `limitToLast(50)`으로 구독합니다.

- **LIVE 모드**: 메시지를 보내면 `fb.db.ref('messages').push({ sender, text, createdAt })`로 저장되고, 다른 기기·외부 에이전트가 보낸 메시지도 실시간으로 나타납니다.
- **DEMO 모드**: 보낸 메시지는 이 브라우저 메모리에만 남고, 입력창 아래에 안내 문구가 표시됩니다.
- 새 에이전트 메시지가 도착하면 해당 캐릭터 말풍선이 약 5초간 그 내용을 보여주고 `📋 최근 오피스 활동`에도 남습니다.
- 발신자 뱃지: 지예 = 골드 `👑 지예 대표님`, 피비 = 보라, 뮤즈 = 민트, 닷 = 오렌지, 클로드 = 브라운.

외부 에이전트에서 REST API로 보내기:

```bash
curl -s -X POST -H "Content-Type: application/json" \
  -d '{"sender":"muse","text":"인사이트 정리 끝났어요!","createdAt":'$(date +%s000)'}' \
  https://studio-yes-office-default-rtdb.firebaseio.com/messages.json
```

| 필드 | 타입 | 설명 |
|---|---|---|
| `sender` | string | `"jiye"` \| `"phoebe"` \| `"muse"` \| `"dot"` \| `"claude"` (한글 이름도 인식) |
| `text` | string | 메시지 내용 (최대 300자 권장) |
| `createdAt` | number | epoch milliseconds (ISO 날짜 문자열도 허용) |

### 5) Realtime Database 규칙 예시

테스트용(개인용, 비공개 URL 공유 전용):

```json
{
  "rules": {
    "agents": {
      ".read": true,
      ".write": true
    },
    "messages": {
      ".read": true,
      ".write": true
    }
  }
}
```

> ⚠️ 위 규칙은 누구나 읽고 쓸 수 있습니다. 주소를 아는 사람에게만 공유하고, 필요하면 Firebase Authentication으로 규칙을 좁혀 주세요.
> 저장소는 **공개(public)** 이므로 `firebaseConfig` 자체는 비밀이 아니지만, 규칙 설정과 사용량(무료 할당량)은 꼭 확인하세요.

---

## 💻 로컬에서 실행하기

빌드 과정이 없습니다. `index.html`을 브라우저로 열거나, 간단한 정적 서버로 띄우면 됩니다.

```bash
# 저장소 클론 후
python3 -m http.server 8000
# → http://localhost:8000/
```

- 말풍선·아바타 폰트는 `cdn.jsdelivr.net`의 **Galmuri** 웹폰트를 사용합니다(오프라인이면 시스템 폰트로 대체).
- Firebase SDK는 LIVE 연결 시에만 `www.gstatic.com/firebasejs/10.12.2/`(compat)에서 동적으로 불러옵니다.

---

## 🗂 코드 구조 (`app.js`)

| 구역 | 내용 |
|---|---|
| `AGENTS` | 4인 에이전트 정의(이름·역할·컬러·책상/라운지/회의 좌표·초기 상태·추천 할 일·데모 시나리오) |
| `buildBackground(tod)` | 벽·창문·`STUDIO YES` 간판·시계·화이트보드·바닥·러그·라운지·회의 테이블·책상·고양이 침대 정적 장면(시간대별 캐시) |
| `drawCharAt()` | 픽셀 캐릭터(피비 보라 보브 · 뮤즈 민트 포니테일 · 닷 오렌지 번 · 클로드 갈색 안경) 및 상태 애니메이션 |
| `update()` / `draw()` | 이동·스트레칭·데모 진행·말풍선/이름표 오버레이 위치·매 프레임 렌더 |
| `applyState()` / `setTask()` | 상태·할 일 변경 → 카드·말풍선·편집 패널·Firebase 동기화 |
| `startMeeting()` / `endMeeting()` | 전체 회의 소집·자동/수동 종료 |
| `connectFirebase()` / `applyRemote()` / `pushAgent()` | Realtime Database 구독·발행, `DEMO`/`CONNECTING`/`LIVE` 전환 |
| `parseChat()` / `renderChat()` / `sendChat()` | 💬 공용 대화방 — `messages` 최신 50건 구독·렌더링·전송, 새 에이전트 메시지 말풍선 반응 |
| `window.__officeErrors` | 런타임 오류 모아 두는 디버그 배열(브라우저 콘솔 확인용) |

---

만든 곳: **STUDIO YES · 스튜디오 예스** — made for 지예 님 🪵🐈
