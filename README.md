# Blog Notion (Next.js + Notion)

Next.js 13 + TypeScript 기반의 개인 블로그입니다. Notion Database를 콘텐츠 소스로 사용하며, 목록은 Notion 공식 API(@notionhq/client), 상세 페이지는 react-notion-x로 렌더링합니다.

## Tech Stack

- **Framework**: Next.js 13.1, React 18, TypeScript
- **Styling**: Tailwind CSS, next-themes(다크모드)
- **Content**: Notion Database(@notionhq/client), notion-client, react-notion-x
- **Package Manager**: pnpm

## Project Structure

- `pages/index.tsx`: 홈. 최근 게시글 3개 노출.
- `pages/contents/index.tsx`(있는 경우): 콘텐츠 전체 목록.
- `pages/contents/detail.tsx`: Notion 페이지 상세 렌더링.
- `pages/api/notion-page.ts`: Notion 페이지 블록 fetch API.
- `utils/notionClient.ts`: Notion SDK 클라이언트 및 쿼리 유틸.
- `components/home/*`: 홈 화면 UI 컴포넌트.
- `components/layout/*`: 레이아웃 및 헤더/푸터.
- `next.config.js`: 이미지 도메인 설정 및 rewrite 설정.

## Environment Variables

`/.env` 또는 환경에 다음 값을 설정하세요.

```
NOTION_API_KEY=secret_xxx                 # Notion Integration 토큰
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxx # 게시글 DB ID (하이픈 없이)
```

## Getting Started

```bash
pnpm i
pnpm dev
# http://localhost:3000
```

## Build & Run

```bash
pnpm build
pnpm start
```

## Scripts

- `pnpm dev`: 개발 서버 실행
- `pnpm build`: 프로덕션 빌드
- `pnpm start`: 프로덕션 서버 실행
- `pnpm lint`: ESLint 실행

## Content Model (Notion)

Notion Database에 다음 속성을 사용합니다.

- **s**: Title
- **description**: Rich text (요약)
- **날짜**: Date
- **tags**: Multi-select

홈의 최근 글은 `created_time` 기준 최신 3개를 노출합니다.

## Notes

- `react-notion-x` 모달은 내부적으로 `react-modal`을 사용합니다. 앱 요소로 `.notion-frame`을 찾으므로 상세 페이지 컨테이너에 해당 클래스를 포함합니다.
- `Modal` 컴포넌트는 SSR 시 초기화 이슈를 피하기 위해 `next/dynamic`으로 클라이언트에서만 로드합니다.

## Troubleshooting

- **모달 에러: No elements were found for selector .notion-frame**
  - 상세 페이지 컨테이너에 `.notion-frame` 클래스가 있어야 합니다. `pages/contents/detail.tsx` 참고.
- **타입 오류: Notion API 결과 타입 혼합**
  - `contents.results`에는 page 외 타입이 포함될 수 있습니다. `pages/index.tsx`에서 `content.object === "page"` 타입 가드로 필터링합니다.
- **데이터가 보이지 않음**
  - `.env`의 `NOTION_API_KEY`, `NOTION_DATABASE_ID`를 확인하고 Notion Integration 권한과 DB 공유가 올바른지 확인하세요.

## Deployment

일반적인 Vercel 배포 플로우를 따릅니다.

1. 프로젝트 설정에 환경변수(`NOTION_API_KEY`, `NOTION_DATABASE_ID`) 등록
2. `pnpm build` 통과 확인 후 배포

> 참고: `next.config.js`의 `images.domains`와 `rewrites` 설정을 환경에 맞게 조정하세요.

---

Made with Next.js & Notion ✨

## Cloudflare Workers deployment

Use Node.js 24 and pnpm 11.25. Build with `pnpm run build:vinext` and
check the resulting Worker locally with `pnpm run start:vinext`.
Use `pnpm run deploy:vinext` only after authorizing Cloudflare for the
destination account. The Worker is named `blog-notion`; use its
workers.dev URL independently of the `dev-blog` deployment.

Set `NOTION_API_KEY` and `NOTION_DATABASE_ID` as runtime secrets in
Workers & Pages → blog-notion → Settings → Variables and Secrets.
Do not commit values or set them as public Vite variables. A missing
binding returns HTTP 503 for the listing rather than caching an empty
page. Successful public list HTML is cached for 10 minutes at the edge
without requiring a paid service or a KV namespace.

Verify the home page, article list, at least one article detail and
its media, and the Notion fallback before retiring the Vercel deployment.
