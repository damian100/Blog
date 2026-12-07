# Damian 블로그 편집 지침

## 근거와 문체

- 상단 메뉴는 Home, Knowledge, Research, Projects 순서로 둔다. 홈과 연구 아카이브는 단일 열을, Knowledge 문서는 탐색 트리·본문·목차의 반응형 레이아웃을 사용한다. 제목은 영어, 요약과 설명은 한국어로 쓴다.
- 연구 보고서에는 관찰한 환경, 원본 자료, 결과, 해석을 구분해 적는다. 공식 문서를 읽고 정리한 글은 `kind: Reading note`로 분류한다. 명령이나 출력 표기 예시는 예시라고 밝힌다.
- 역할과 결과는 작성자가 제공한 기록이나 공개 자료를 대조한다. 개인 기여, 팀 기여, 설계안, 실제 구현과 시험 환경을 구분한다. 숫자와 완료 여부에는 근거가 있어야 한다. 불명확하면 해당 주장을 빼거나 초안으로 둔다.
- 공개할 수 있는 자료만 인용한다. 개인 원본 이력서, 비공개 저장소 파일, 로컬 경로, 덤프 원본을 옮기기 전에 공개 가능 범위를 확인한다. 공개 근거 링크는 해당 문단 끝에 둔다.
- `date`는 이 사이트에서의 최초 발행일이다. 내용이나 근거를 보완한 날을 `updated`에 적는다. `updated`가 생략된 문서의 최종 수정일은 발행일로 표시한다. 프로젝트 착수일과 실험일은 본문에 적는다.

## 컬렉션과 노출

1. `templates/research-report.md` 또는 `templates/project-brief.mdx`를 복사한다. `src/content/blog/<slug>/index.md[x]`와 `src/content/projects/<slug>/index.md[x]`를 사용한다. 슬러그는 안정적인 영문 소문자와 하이픈으로 정한다.
2. `title`, `description`, `date`를 입력하고 검토 중에는 `draft: true`로 둔다. 초안은 홈, 아카이브, 상세 경로, 검색, RSS, 사이트맵에서 제외한다.
3. 연구 글은 `src/consts.ts`의 카테고리 하나를 선택한다. 기본값은 Reverse Engineering, Malware Analysis, Windows Internals, Virtualization, Binary Analysis다. `kind`에는 `Reading note` 또는 `Research report`를 사용한다. 새 카테고리를 추가하면 아카이브 경로가 생성된다.
4. 프로젝트 `tags`에는 검증된 기술, 주제 또는 기획 단계를 쓴다. `repoURL`은 공개 저장소가 있을 때 넣는다. 홈에 선정한 프로젝트에만 서로 다른 양의 정수 `featuredOrder`를 설정한다. 낮은 숫자가 먼저 표시된다.
5. 홈은 최신 연구 네 건과 대표 프로젝트 세 건을 표시한다. 같은 발행일에는 슬러그 순서로 정렬한다. RSS는 발행된 연구 글을 제공한다.
6. 컴포넌트에서 URL은 `withBase`, `entryPath`, `knowledgePath`로 만든다. Markdown·MDX에서는 일반 링크의 상대 URL 또는 사이트 루트 기준 경로(예: `/knowledge/binary-analysis/pe-format/va-and-rva/`)를 사용한다. 빌드가 배포 경로를 붙인다. 이미지는 글 옆에 두고 상대 경로로 참조한다.

## Knowledge 문서 추가와 개정

- [기술 문서 템플릿](templates/knowledge-document.md)을 `src/content/knowledge/<category>/<topic>/<document>.md`로 복사한다. 컴포넌트를 가져오는 문서는 `.mdx`를 쓴다. 세 경로 조각에는 영문 소문자·숫자·하이픈을 사용한다.
- `category`는 `src/consts.ts`에 등록한 카테고리 이름이다. 카테고리 폴더명은 이름을 소문자로 바꾸고 공백을 하이픈으로 바꾼 값이다. `topic`은 같은 주제 폴더에서 일관된 표시명을 쓴다. `order`가 작을수록 트리에서 먼저 보인다. 새 주제는 첫 문서를 발행할 때 목록과 경로가 생성된다.
- 본문에서 실제로 읽을 문서를 Markdown 링크로 연결한다. 선수 문서는 `prerequisites`, 본문에 나오지 않는 연관 개념은 `related`에 Knowledge 문서 ID(`category/topic/document`)로 적는다. 선수 지식은 지정한 순서로 표시된다. 같은 내용을 본문에 연결했어도 그래프에는 한 번만 나타난다.
- 백링크는 공개된 Knowledge·Research·Projects의 본문 링크와 명시한 문서 관계에서 자동으로 생성된다. 링크 목적지는 일반 Markdown 링크, 참조형 링크 또는 MDX의 정적 `<a href="…">`로 작성하면 빌드가 수집한다. 초안 문서를 발행할 때 참조 대상도 함께 확인한다.
- 같은 개념을 보완할 때는 기존 URL과 최초 발행일을 유지한다. 근거, 예시, `updated`를 함께 갱신한다. 연구에서 관찰한 결과는 Research에 기록하고 관련 Knowledge 문서와 연결한다.

## 기술 자료

- 코드 펜스의 언어는 `c`, `cpp`, `asm`, `windbg`를 사용한다. 식별 가능한 실제 주소나 경로를 가렸으면 그 사실을 밝힌다.
- 구조도는 `mermaid` 펜스를 사용한다. `accTitle`과 `accDescr`로 핵심 관계를 설명하고 본문에도 그 관계를 적는다. 로컬 번들을 사용한다.
- 모든 본문 이미지에 대체 텍스트와 필요한 출처를 제공한다. 본문에 추가한 이미지는 클릭하거나 키보드로 열어 확대할 수 있다.
- 본문 첫 제목은 `##`로 시작한다. 목차와 앵커는 Astro가 만든 제목 정보를 따른다.

## 검증과 배포

Node.js 24에서 `npm ci` 후 `npm run build`를 실행한다. `npm run preview`에서 새 글, 카테고리, 검색 결과 링크를 확인한다. 글에 도식이나 이미지가 있으면 렌더링·확대를 확인하고 모바일과 두 테마에서 가독성을 살펴본다. 빌드 산출물과 로컬 검색 색인은 커밋하지 않는다. `main` 푸시는 공개 배포로 이어진다.
