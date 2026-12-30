# Shell — Sora Kim

김소라(Shell)의 개인 홈페이지이자 포트폴리오. HTML, CSS, JavaScript로 구성되어 별도의 빌드 없이 GitHub Pages에서 운영합니다.

공개 주소: https://shellkim.github.io/

GitHub Pages는 `main` 브랜치의 루트 폴더를 배포합니다. push하면 1분 안팎으로 공개 사이트에 반영됩니다.

## 미리보기

이 폴더에서 `python -m http.server 4173 --bind 127.0.0.1`을 실행하고 http://127.0.0.1:4173 에 접속합니다. 프로젝트 카드는 스크립트로 그려지므로 로컬 서버로 확인합니다.

## 구성

- `index.html`: 메인 페이지 (소개, 프로젝트, 일 밖의 이야기, 연락)
- `styles.css`: 색상, 타이포그래피, 반응형 배치, 프로젝트 카드 액자
- `script.js`: 연도, 프로젝트 카드 가로 공간, 스크롤 등장 효과
- `ribbon-glow.js`: 첫 화면의 리본 빛(Ribbon Glow) 효과
- `shells.js`: '일을 벗어나' 모래 위에 숨은 조개 하나. 누르면 '조개 발견, 오늘 운이 좋은 날'이 떠오름
- `projects.js`: 메인 페이지 프로젝트 카드 목록
- `projects/<이름>/index.html`: 프로젝트 상세 페이지 (현재 `ssulta`)
- `projects/project.css`: 상세 페이지 공용 스타일
- `projects/GUIDE.md`: 카드와 상세 페이지 작성 규칙
- `assets/`: 상단 로고(`logo.webp`), 공유 미리보기(`og.jpg`), 조개(`shell.webp`), 소속 로고, 프로젝트 이미지(`assets/projects/<이름>/`)

상단 메뉴는 `소개 · 프로젝트 · 연락`이며, `연락`은 '일을 벗어나'(`#beyond`)부터 보이도록 이동합니다.

CSS·JS를 바꾸면 HTML에서 불러오는 주소의 `?v=` 값을 바꿔 방문자 브라우저의 캐시를 갱신합니다.

외부 Google Fonts가 차단되면 시스템 글꼴로 표시됩니다. 서버 저장, 방문 추적, 쿠키는 사용하지 않습니다.

## 프로젝트

공개하기로 정한 실제 작업만 싣습니다. 비공개 고객 프로젝트와 공개를 정하지 않은 작업은 포함하지 않으며, 검토 중인 후보도 이 저장소(공개)에 적지 않습니다.

- 카드: `projects.js`에 title, description, href(상세 페이지), image, imageAlt로 추가합니다. 목록이 비어 있거나 `#projects`의 data-enabled가 "true"가 아니면 섹션이 숨겨집니다.
- 가로 공간: 카드가 화면을 넘칠 때만 가로로 흐르고 화살표가 나타납니다. 자동 이동은 화면 안에서만 작동하고, hover 시 감속, 직접 조작 후 정지합니다. 일반 세로 휠은 페이지 이동으로 유지합니다.
- 상세 페이지: 카드를 누르면 `projects/<이름>/`으로 이동하고, 상단 바의 '프로젝트 목록'으로 돌아옵니다.

카드와 상세 페이지의 내용, 문체, 구성, 확인 절차는 [projects/GUIDE.md](projects/GUIDE.md)를 따릅니다.
