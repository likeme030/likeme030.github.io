# 🌱 내 TIL 사이트, 오늘부터 시작!

> **TIL = Today I Learned.** 오늘 배운 것을 차곡차곡 모아 두는 나만의 작은 개발 노트예요.

코드를 잘 몰라도 괜찮아요. 이 템플릿을 이용하면 GitHub Pages에 `내아이디.github.io` 주소의 TIL 사이트를 만들 수 있어요. 처음에는 아래 순서만 천천히 따라 해 보세요. 🐣

## ✨ 이 사이트로 할 수 있는 일

- Markdown으로 쓴 글을 예쁜 TIL 페이지로 보여 주기
- Notion에서 내보낸 글·이미지·PDF를 한 번에 가져오기
- 글을 GitHub에 올리면 사이트도 자동으로 업데이트하기
- 내가 쓴 내용을 날짜순으로 모아 보기

## 🧭 딱 4단계로 시작하기

처음이라면 이것만 해도 충분해요.

- [ ] 이 템플릿으로 **내 저장소** 만들기
- [ ] GitHub Pages 켜기
- [ ] 내 GitHub 아이디 한 줄 바꾸기
- [ ] 첫 글 하나 올리기

---

## 1. 내 저장소 만들기

이 페이지 위쪽의 초록색 **Use this template** 버튼을 눌러 주세요.

1. **Create a new repository**를 누릅니다.
2. `Owner`는 **내 GitHub 계정**으로 선택합니다.
3. `Repository name`에는 아래처럼 입력합니다.

```text
내GitHub아이디.github.io
```

예를 들어 GitHub 아이디가 `octocat`이라면 저장소 이름은 **반드시** 이렇게 써야 해요.

```text
octocat.github.io
```

4. `Public`을 선택합니다.
5. **Create repository from template** 버튼을 누릅니다.

> 왜 이름이 중요할까요? 이 이름이 내 사이트 주소가 됩니다. `my-til`처럼 다른 이름을 쓰면 주소와 메뉴 경로가 꼬일 수 있어요. 꼭 `아이디.github.io` 형식을 사용해 주세요!

이제부터 새로 만든 저장소는 **완전히 내 것**이에요. 여기에서 글을 쓰고 수정해도 원본 템플릿이나 다른 친구의 사이트에는 아무 영향이 없습니다.

---

## 2. 내 사이트 켜기

방금 만든 **내 저장소**에서 다음을 해 주세요.

1. 위 메뉴의 **Settings**를 누릅니다.
2. 왼쪽 메뉴에서 **Pages**를 누릅니다.
3. `Build and deployment` → `Source`를 **GitHub Actions**로 바꿉니다.

끝! 이 설정은 평생 한 번만 하면 됩니다. 앞으로 `main` 브랜치에 글을 올리면 사이트가 알아서 새로 배포돼요. 🎉

---

## 3. 내 이름표 달기

저장소에서 이 파일을 열어 주세요.

```text
src/config/site.ts
```

파일 오른쪽 위의 ✏️ 연필 아이콘을 누른 뒤, 이 한 줄을 찾습니다.

```ts
const githubId = "your-github-id";
```

`your-github-id`만 **내 GitHub 아이디**로 바꿔 주세요.

```ts
const githubId = "octocat";
```

아래쪽의 초록색 **Commit changes** 버튼을 누르면 끝이에요.

이 한 줄을 바꾸면 사이트 이름, GitHub 프로필 사진, GitHub 링크가 함께 내 것으로 바뀝니다. 소개 문구를 꾸미고 싶다면 같은 파일의 `bio`, `location`도 나중에 바꿔 보세요.

---

## 4. 사이트 구경하기

저장소 위 메뉴에서 **Actions**를 눌러 보세요.

`Deploy Astro site to GitHub Pages` 작업에 초록색 ✓가 뜨면 배포 성공입니다. 처음에는 1~몇 분 정도 걸릴 수 있어요.

브라우저에서 아래 주소를 열어 주세요.

```text
https://내GitHub아이디.github.io
```

예: `https://octocat.github.io`

아직 글이 없어서 조용한 빈 화면이 나와도 정상이에요. 이제 첫 글을 올려 볼 차례입니다. ✍️

---

# ✍️ 첫 글 쓰기 — 설치 없이 GitHub에서 바로!

개발 도구 설치는 나중에 해도 됩니다. 텍스트 위주의 첫 글은 GitHub 웹사이트에서 바로 쓸 수 있어요.

1. 내 저장소에서 `src` → `content` → `posts` 폴더를 차례로 엽니다.
2. **Add file** → **Create new file**을 누릅니다.
3. 파일 이름을 적습니다. 예: `hello-til.md`
4. 아래 내용을 그대로 붙여 넣고, 내 글로 바꿉니다.

````md
---
title: "첫 TIL 🎉"
publishedAt: 2026-08-13
---

## 오늘 배운 것

오늘은 나만의 TIL 사이트를 만들었다.

```js
console.log("Hello, TIL!");
```
````

5. 아래의 **Commit changes** 버튼을 누릅니다.
6. Actions의 초록색 ✓를 기다립니다.

완성된 글 주소는 이렇게 됩니다.

```text
https://내GitHub아이디.github.io/posts/hello-til/
```

### 글 파일 이름, 이렇게 지어 주세요

| 좋아요 👍 | 피하기 👀 |
| --- | --- |
| `git-branch.md` | `Git 브랜치 정리.md` |
| `java-class.md` | `최종본 진짜최종.md` |
| `week-1.md` | `새 문서.md` |

파일 이름은 글 주소가 되기 때문에 영문 소문자·숫자·하이픈(`-`) 조합을 추천해요.

---

# 📦 Notion에 쓴 글을 한 번에 가져오고 싶다면

Notion 글이 여러 개라면 하나씩 복사하지 않아도 돼요. ZIP으로 내보내면 이 프로젝트가 글·이미지·PDF를 정리해 줍니다.

> 이 단계는 **GitHub Codespaces** 또는 VS Code + Docker가 필요해요. 처음에는 위의 “첫 글 쓰기” 방법부터 해도 괜찮습니다.

## A. Notion에서 ZIP 받기

Notion에서 글 페이지를 열고:

1. 오른쪽 위 `···` 버튼을 누릅니다.
2. **내보내기(Export)**를 누릅니다.
3. 형식은 꼭 **Markdown & CSV**를 선택합니다.
4. **내보내기**를 눌러 ZIP 파일을 다운로드합니다.

글 안에 날짜가 있으면 그 날짜를 그대로 사용해요.

```md
# Git 브랜치 정리

날짜: 2026년 8월 13일
```

날짜는 `날짜: 2026-08-13`처럼 써도 됩니다.

날짜가 없는 글도 import는 됩니다. 이때는 **ZIP 파일의 수정일**을 `publishedAt`으로 사용해요. 실제 작성일과 다를 수 있으니, import 뒤 생성된 Markdown 파일의 `publishedAt`을 원하는 날짜로 고쳐 주세요.

## B. 브라우저에서 작업 공간 열기

1. 내 저장소에서 초록색 **Code** 버튼을 누릅니다.
2. **Codespaces** 탭을 누릅니다.
3. **Create codespace on main**을 누릅니다.
4. 조금 기다리면 브라우저 안에서 VS Code 같은 화면이 열립니다.

> Codespaces 사용 가능 시간은 GitHub 계정마다 다를 수 있어요. 사용할 수 없다면 VS Code와 Docker가 설치된 PC에서 이 저장소를 연 뒤, `Dev Containers: Rebuild and Reopen in Container`를 선택해도 됩니다.

## C. ZIP 넣고 가져오기

1. 왼쪽 파일 탐색기에서 프로젝트의 맨 위 폴더를 봅니다.
2. `imports` 폴더가 없다면 새 폴더를 만들고 이름을 `imports`로 씁니다.
3. Notion에서 받은 ZIP 파일을 그 폴더에 드래그해서 넣습니다. 여러 개를 한꺼번에 넣어도 괜찮아요.
4. 위 메뉴 **Terminal** → **New Terminal**을 누릅니다.
5. 아래 명령을 한 줄씩 입력합니다.

```bash
npm ci
npm run build
```

그러면 프로젝트가 알아서:

1. `imports` 안의 새 ZIP을 찾고,
2. 글을 `src/content/posts`에 Markdown으로 만들고,
3. 이미지는 `public/images`로, PDF 등의 파일은 `public/files`로 옮기고,
4. 사이트를 다시 빌드합니다.

## D. 만든 글을 내 사이트에 올리기

중요해요! ZIP 원본은 올라가지 않지만, **가져온 글과 이미지**는 GitHub에 올려야 사이트에서도 보여요.

터미널에서 아래를 입력합니다.

```bash
git status
git add .
git commit -m "docs: import my Notion TIL"
git push
```

그 뒤 Actions에 초록색 ✓가 뜨면 끝입니다. 🌟

같은 ZIP을 다시 실행해도 이미 가져온 글은 건너뛰므로 중복 글이 생기지 않아요. 글 파일 이름을 나중에 예쁘게 바꿔도 괜찮습니다.

---

# 🧰 자주 쓰는 명령어

```bash
# 내 컴퓨터에서 사이트 미리 보기
npm run dev

# 코드와 글 형식 검사하기
npm run check

# Notion ZIP 가져오기 + 사이트 만들기
npm run build

# Notion ZIP만 가져오기
npm run import:notion
```

`npm run dev`를 했는데 `Another astro dev server is already running`이 보이면 아래 명령을 쓰면 됩니다.

```bash
npm run dev -- --force
```

---

# 🆘 막혔을 때 여기부터 확인해요

### 사이트가 안 열려요

1. 저장소 이름이 정확히 `내아이디.github.io`인가요?
2. **Settings** → **Pages** → Source가 **GitHub Actions**인가요?
3. **Actions** 탭의 가장 최근 작업이 초록색 ✓인가요?
4. 처음 배포라면 몇 분 기다린 뒤 새로고침해 봤나요?

### ZIP을 넣었는데 글이 안 보여요

1. ZIP이 프로젝트 최상단 `imports` 폴더 안에 있나요?
2. Notion 내보내기 형식이 **Markdown & CSV**였나요?
3. `npm run build`를 실행했나요?
4. 날짜가 없다면 생성된 Markdown 파일의 `publishedAt`이 ZIP 수정일로 들어갔는지 확인했나요?
5. import 뒤 `git add .` → `git commit` → `git push`까지 했나요?

### 내 글을 고쳤는데 import가 덮어쓰나요?

아니요. 자동 import는 이미 가져온 글을 건너뜁니다. 실수로 글을 지웠다면 같은 ZIP을 다시 넣고 `npm run build`를 실행해 복원할 수 있어요.

---

## 🔒 마지막으로, 꼭 기억하기

GitHub Pages와 Public 저장소는 누구나 볼 수 있어요. 비밀번호, API 키, 개인정보, 강의의 비공개 자료는 절대 올리지 마세요.

그럼 이제 첫 기록을 남겨 볼까요? 오늘 배운 한 줄도 충분히 멋진 TIL입니다. 🚀

---

## 템플릿을 관리하는 분께

이 저장소는 **공유용 뼈대**입니다. 실제 개인 글은 여기 쓰지 말고, 각자가 **Use this template**으로 만든 `아이디.github.io` 저장소에 작성해 주세요.
