# EJ English · 예비 중1 문법 진단 테스트 웹앱

학부모가 휴대폰으로 **코드 입력 → 학생 이름·학년 → OMR 답안 25문항 → 결과 리포트**를 보는 앱이에요.
Cloudflare Pages(화면) + Functions(채점 서버) + D1(데이터베이스)로 **무료**로 운영해요.

| 주소 | 누가 쓰나요 |
|---|---|
| `https://(내 주소).pages.dev/` | 학부모 (코드 입력·답안 제출·결과 보기) |
| `https://(내 주소).pages.dev/admin.html` | 원장님 (코드 만들기·제출 현황·리포트 다시 보기) |

## 폴더 구성

```
diagnostic/
├─ public/            ← 화면 (Cloudflare가 이 폴더만 인터넷에 공개해요)
│  ├─ index.html      학부모 화면
│  ├─ admin.html      관리자 화면
│  ├─ report.js/.css  결과 리포트 (report.html 디자인)
│  └─ config.js       ★ 카카오톡 채널 주소를 여기에 넣어요
├─ functions/api/     채점·코드 관리 서버
├─ lib/test.js        정답·영역·해설·레벨 기준 (공개되지 않아요)
└─ schema.sql         데이터베이스 표 만들기
```

---

## 처음 배포하기 (약 20분)

### 1단계. Cloudflare 가입
1. https://dash.cloudflare.com/sign-up 에서 이메일로 가입해요. (무료 요금제, 카드 등록 필요 없어요)

### 2단계. 코드를 main 브랜치에 넣기
이 앱은 GitHub 저장소 `26.11.14speaking-app`의 `claude/exciting-euler-wqvgso` 브랜치에 있어요.
- GitHub에서 이 브랜치를 **main에 합치거나(Pull Request → Merge)**,
- 합치기 어렵다면 4단계에서 **배포할 브랜치로 `claude/exciting-euler-wqvgso`를 고르면** 돼요.

> 기존 Netlify 스피킹 사이트에는 영향이 없어요. `diagnostic/` 폴더는 Netlify에서 보이지 않게 막아 두었어요.

### 3단계. 데이터베이스(D1) 만들기
1. Cloudflare 대시보드 왼쪽 메뉴 **Storage & Databases → D1 SQL Database** → **Create Database**.
2. 이름: `ej-diagnostic` → **Create**.
3. 만들어진 데이터베이스를 눌러 **Console** 탭으로 가요.
4. 이 저장소의 `diagnostic/schema.sql` 내용을 **전부 복사해서 붙여 넣고 Execute**를 눌러요.
5. **Tables**에 `codes`, `attempts`가 보이면 성공이에요.

### 4단계. Pages 프로젝트 만들기 (GitHub 연결)
1. 왼쪽 메뉴 **Workers & Pages → Create** → **Pages** 탭 → **Connect to Git**(Import an existing Git repository).
2. GitHub 계정을 연결하고 저장소 `26.11.14speaking-app`을 골라요.
3. 설정 화면에서 이렇게 입력해요.

   | 항목 | 값 |
   |---|---|
   | Project name | `ej-diagnostic` (주소가 `ej-diagnostic.pages.dev`가 돼요) |
   | Production branch | `main` (2단계에서 합치지 않았다면 `claude/exciting-euler-wqvgso`) |
   | Framework preset | `None` |
   | Build command | (비워 두기) |
   | Build output directory | `public` |
   | **Root directory (advanced)** | **`diagnostic`** ← 꼭 입력! |

4. **Save and Deploy**. 1~2분 뒤 배포가 끝나요. (아직 DB 연결 전이라 화면만 나오고 코드 확인은 안 돼요.)

### 5단계. 데이터베이스 연결하기
1. 방금 만든 Pages 프로젝트 → **Settings → Bindings → Add → D1 database**.
2. **Variable name: `DB`** (대문자 그대로), **D1 database: `ej-diagnostic`** → Save.

### 6단계. 관리자 비밀번호 정하기
1. 같은 **Settings → Variables and Secrets → Add**.
2. Type: **Secret**, Variable name: **`ADMIN_PASSWORD`**, Value: 원장님만 아는 비밀번호(10자 이상 추천) → Save.

### 7단계. 다시 배포하기 (설정 반영)
1. **Deployments** 탭 → 맨 위 배포의 **⋯ → Retry deployment**.
   (5·6단계 설정은 새로 배포해야 적용돼요.)

### 8단계. 확인하기
1. `https://ej-diagnostic.pages.dev/admin.html` 접속 → 비밀번호 입력.
2. 개수 `1`, 메모 `테스트` → **만들기**.
3. 휴대폰으로 `https://ej-diagnostic.pages.dev/` 접속 → 코드 입력 → 답안 제출 → 리포트 확인.
4. 같은 코드를 다시 넣으면 **새 제출 없이 결과만** 나오는지 확인.
5. 관리자 화면에서 **새로고침** → 학생 이름·점수가 보이면 끝! 테스트 코드는 **삭제**해요.

---

## 운영하기

**DM 보내기**
1. 관리자 화면에서 코드를 필요한 만큼 만들어요. (메모에 `12월 인스타` 처럼 써 두면 나중에 찾기 쉬워요.)
2. 목록에서 **DM 문구 복사** → 인스타그램 DM에 붙여 넣기. 문구는 **DM 문구 바꾸기**에서 고칠 수 있어요.
3. 시험지(워드 파일 PDF)는 따로 보내 주세요. 40분 동안 종이로 풀고 답만 입력하는 방식이에요.

**카카오톡 채널 버튼 넣기**
`public/config.js`의 `kakaoUrl`에 채널 주소를 넣고 GitHub에 저장하면 자동으로 다시 배포돼요.
```js
kakaoUrl: "https://pf.kakao.com/_xxxxxx/chat",
```
(카카오톡 채널 관리자센터 → 채널 홈 주소. 비워 두면 "EJ English 채널을 검색해 주세요" 안내가 나와요.)

**엑셀로 받기**: 코드 목록의 **엑셀(CSV) 받기** 버튼.

**리포트 PDF**: 리포트 화면 위쪽 **인쇄 · PDF 저장** 버튼.

## 이렇게 동작해요
- 코드는 서버(D1)에 저장되고, 제출하는 순간 **사용됨**으로 바뀌어요. 두 사람이 동시에 눌러도 처음 한 명만 저장돼요.
- 사용된 코드로 다시 들어오면 **처음 제출한 결과만** 보여 줘요. (링크를 다른 사람에게 보내도 새로 제출할 수 없어요.)
- 정답표는 서버에만 있어서 학부모 휴대폰으로는 제출 전에 정답을 볼 수 없어요.
- 틀린 코드를 15분 안에 10번 넣으면 15분 동안 막아요. (코드 무작위 대입 방지)
- 코드는 `EJ-숫자 4자리`예요. 더 안전하게 하려면 `functions/api/[[route]].js`의 `CODE_DIGITS`를 5로 바꾸면 `EJ-48271`처럼 5자리가 돼요.
- 학부모가 입력하던 답은 휴대폰에 임시 저장돼서, 실수로 창을 닫아도 같은 코드로 들어오면 이어서 입력할 수 있어요.

## 무료 한도
Cloudflare 무료 요금제: Functions 하루 10만 번 요청, D1 5GB 저장. 학부모 수백 명이 써도 충분해요.

## 문제 해결
| 화면에 나온 말 | 할 일 |
|---|---|
| 데이터베이스(D1)가 연결되지 않았어요 | 5단계(변수 이름 `DB`) 확인 후 7단계 다시 배포 |
| 데이터베이스 표가 아직 없어요 | 3단계 4번(schema.sql 실행) |
| 관리자 비밀번호가 아직 설정되지 않았어요 | 6단계 후 7단계 다시 배포 |
| 페이지는 나오는데 /api 가 404 | 4단계 Root directory가 `diagnostic`인지 확인 |

## 문항·해설 고치기
정답, 영역, 문항별 해설(놓친 부분), 영역별 처방, 레벨 기준은 모두 `lib/test.js` 한 파일에 있어요.
