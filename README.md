# Damian · Knowledge, Research & Projects

시스템 보안 개념을 연결하는 개인 지식베이스와 연구 아카이브. 영문 탐색과 한국어 본문, 다크 테마가 기본이다. [Knowledge](https://damian100.github.io/Blog/knowledge/) · [Research](https://damian100.github.io/Blog/research/)

## 로컬 실행

Node.js 24와 npm을 사용한다. 저장소 루트에서 다음 명령을 실행한다.

```sh
npm ci
npm run build
npm run dev
```

기본 경로는 `/Blog/`다. 개발 서버 주소는 터미널에 표시된다. Pagefind는 빌드된 HTML에서 검색 색인을 만든다. 글을 변경한 뒤 검색까지 검토하려면 `npm run build` 후 `npm run preview`로 빌드 결과를 연다. `npm run check`는 Astro의 타입과 콘텐츠 스키마를 검사한다.

## 글과 프로젝트

| 자료 | 원본 위치 | 발행 위치 |
| --- | --- | --- |
| 기술 문서 | `src/content/knowledge/<category>/<topic>/<document>.md` 또는 `.mdx` | `/knowledge/<category>/<topic>/<document>/` |
| 연구 노트·보고서 | `src/content/blog/<slug>/index.md` 또는 `index.mdx` | `/research/<slug>/` |
| 프로젝트 소개 | `src/content/projects/<slug>/index.md` 또는 `index.mdx` | `/projects/<slug>/` |

[연구 보고서 템플릿](templates/research-report.md)과 [프로젝트 소개 템플릿](templates/project-brief.mdx)을 해당 디렉터리에 복사한다. 게시일과 내용을 채우고 `draft`를 `false`로 바꾸면 목록·상세 페이지에 반영된다. 카테고리, 근거 확인, 대표 프로젝트 선정 기준은 [AGENTS.md](AGENTS.md)에 있다.

`c`, `cpp`, `asm`, `windbg` 코드 펜스에는 밝은 테마와 어두운 테마에 맞춘 문법 강조 및 복사 버튼이 붙는다. `mermaid` 펜스는 해당 글을 열 때 도식으로 렌더링된다. 본문과 같은 폴더의 이미지를 `![설명](./image.png)`로 넣으면 확대할 수 있다. `##` 이하의 제목은 목차로 연결된다.

## Knowledge 문서와 링크

[기술 문서 템플릿](templates/knowledge-document.md)을 카테고리와 주제 폴더에 복사한다. `topic`은 표시명, `order`는 주제 안에서의 순서다. 새로 게시할 때 `date`를 정하고, 이미 게시한 문서를 개정할 때는 `updated`를 갱신한다.

일반 Markdown 링크로 문서를 인용한다. 예를 들어 `[VA & RVA](/knowledge/binary-analysis/pe-format/va-and-rva/)`는 사이트가 배포된 경로에 맞춰 연결된다. `prerequisites`와 `related`에는 `binary-analysis/pe-format/va-and-rva`처럼 파일 확장자를 뺀 문서 ID를 사용한다. MDX에서는 Astro 컴포넌트를 가져와 주소 계산기 같은 시각화를 본문 안에 넣을 수 있다.

Astro 빌드에서 `collect-links.mjs`가 Markdown과 MDX의 정적 링크를 수집한다. `src/lib/knowledge.ts`는 공개 문서로 주제 트리와 방향이 있는 연결 목록을 만들며, 잘못된 문서 참조와 선수 지식의 순환을 검사한다. 백링크는 들어오는 연결에서, 관련 지식은 나가는 Knowledge 연결에서 생성한다. 그래프의 전체 보기와 문서별 보기도 같은 데이터를 사용한다. [ImageBase & ASLR 예시](https://damian100.github.io/Blog/knowledge/binary-analysis/pe-format/imagebase-and-aslr/) · [Knowledge Graph](https://damian100.github.io/Blog/knowledge/graph/)

주제별 색인, 들어오는 링크, 문서별 그래프에는 다음 도구의 탐색 방식을 참고했다. [OSDev Wiki의 주제 색인](https://wiki.osdev.org/Expanded_Main_Page) · [Obsidian Backlinks](https://obsidian.md/help/plugins/backlinks) · [Quartz Graph View](https://quartz.jzhao.xyz/features/graph-view)

## GitHub Pages

`main`에 푸시하거나 Actions에서 **Deploy blog to GitHub Pages**를 직접 실행하면 Node.js 24에서 의존성을 설치하고 타입 검사, 빌드, Pagefind 색인 생성을 거쳐 `dist/`를 게시한다. 저장소의 **Settings → Pages → Build and deployment → Source**는 **GitHub Actions**를 사용한다. [배포 워크플로](.github/workflows/pages.yml)

배포 시 `actions/configure-pages`가 제공한 origin과 base path를 Astro에 전달한다. 다른 위치에서 미리 확인할 때는 `SITE_URL`에 origin을, `SITE_BASE`에 저장소 경로나 `/`를 지정한다. RSS, 사이트맵, canonical, 본문 링크, 검색은 이 경로를 사용한다.

## 기반 템플릿

[Astro Micro 원본 커밋](https://github.com/trevortylerlee/astro-micro/tree/af69926c87341719846fe0e7a415483deb4e05ee)의 정적 Astro·MDX 컬렉션, Pagefind 통합, Shiki, 재귀 목차, RSS·사이트맵, Geist 서체 및 레이아웃 구조를 사용한다. 템플릿의 데모 게시물과 검색 색인은 Damian의 콘텐츠로 교체했다. 원본 MIT 고지는 [LICENSE](LICENSE)에 보존한다.
