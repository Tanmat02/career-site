# 한정민 커리어 홈페이지

Next.js(App Router) + Tailwind CSS + Markdown 블로그. 멘토 키트의 `career-homepage` 스킬로 만들었다.

## 실행

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 배포 전 확인 (초안은 제외되고 빌드됨)
```

로컬에서 초안 글까지 보려면 `.env.development.local`에 `SHOW_DRAFTS=1`을 둔다(이 파일은 Git에 올라가지 않는다). 배포 빌드에서는 초안이 항상 숨겨진다.

## 글 추가

1. `content/blog/새-주소.md`를 만든다. 파일 이름이 주소가 된다(영문 소문자·숫자·하이픈).
2. 맨 위에 제목·날짜·요약을 적는다.

   ```yaml
   ---
   title: "글 제목"
   date: "2026-11-27"
   description: "목록에 보일 한두 줄 요약"
   author: "한정민"
   category: "프로젝트 회고"
   tags: ["태그"]
   draft: true
   ---
   ```

3. 그림은 `public/images/blog/새-주소/그림.jpg`에 넣고 본문에서 `![설명](/images/blog/새-주소/그림.jpg)`로 쓴다. 그 아래 줄에 `*그림 1. 설명*`을 쓰면 캡션이 된다.
4. 미리보기로 확인한 뒤 공개할 때 `draft: false`로 바꾸고 다시 배포한다.

## 검색과 링크 공유

- 글의 검색·공유 제목을 따로 정할 때는 frontmatter에 `ogTitle`을 추가한다. 생략하면 글 제목을 사용한다.
- 글 전용 카드는 1200×630 JPEG로 만들어 `public/images/og/`에 두고, frontmatter에 `ogImage: "/images/og/글-주소.jpg"`를 지정한다. 생략하면 블로그 공통 카드가 표시된다.
- 홈·목록·글의 대표 주소는 실제 운영 주소를 기준으로 한다. 글의 검색용 구조화 데이터에는 본문 대표 이미지를 사용한다.

## 내용 수정

- 소개·프로젝트·학력: `content/profile/profile.json`
- 프로젝트 그림: `public/images/projects/`
- 색과 글꼴: `src/app/globals.css` (강조색 `--accent`)

## 페이지 검증 (임시 글)

글이 한 페이지(9개)보다 많을 때를 확인하려면, 저장소 밖 임시 폴더에 가짜 글을 만들고 그 폴더를 지정해 실행한다. 가짜 글은 커밋하지 않는다.

```bash
BLOG_CONTENT_DIR=/임시/폴더 npm run dev
```

2026-11-27 가짜 글 23개로 확인한 것: 첫 화면 9개 → 자동으로 2·3페이지(총 23개, 중복 없음), 실패 시 "다시 시도", `/blog/page/1` → `/blog` 이동, 없는 페이지 404, 글을 읽고 뒤로가기 하면 불러온 글과 스크롤 위치 유지.

## 배포 (Vercel)

1. 이 폴더를 GitHub 저장소로 올린다.
2. vercel.com에서 로그인 후 저장소를 가져온다(Framework: Next.js 자동 인식).
3. 주소는 Vercel 운영 주소(`VERCEL_PROJECT_PRODUCTION_URL`)를 자동으로 쓴다. 따로 도메인을 붙이면 `NEXT_PUBLIC_SITE_URL`에 그 주소를 넣는다. sitemap·canonical이 이 주소를 쓴다.

## 글꼴

Pretendard Variable (`src/fonts/`, SIL Open Font License, `LICENSE.txt` 동봉).
