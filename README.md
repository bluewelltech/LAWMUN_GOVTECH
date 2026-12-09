# LAWMUN GOVTECH

로문 특허법률사무소의 사업 활용형 특허 서비스를 소개하는 반응형 단일 페이지입니다.

2026년 12월 9일 기준 최신 디자인과 말풍선 스크롤 모션을 포함합니다.

## 실행

Node.js 22.12 이상을 권장합니다.

```bash
npm ci
npm run dev
```

개발 서버가 출력하는 로컬 주소에서 확인할 수 있습니다.

## 빌드와 배포

```bash
npm run build
npm run preview
```

배포할 때는 `npm run build`로 생성되는 `dist/` 디렉터리를 사용합니다. 정적 호스팅 설정에서 빌드 명령은 `npm run build`, 출력 디렉터리는 `dist`로 지정합니다. 현재 에셋 경로는 도메인 루트(`/`) 배포를 기준으로 작성되어 있습니다.

`main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 의존성 설치, Vite 빌드, GitHub Pages 배포를 자동으로 진행합니다. Actions 탭에서 수동 실행도 가능합니다.

배포 주소: **https://lawmunip.com/**

저장소의 Settings → Pages에서 Source는 **GitHub Actions**, Custom domain은 **lawmunip.com**, Enforce HTTPS는 활성화 상태를 유지합니다. 도메인은 Pages 설정에서 관리하며, Actions 배포에는 별도 `CNAME` 파일이 필요하지 않습니다.

## 주요 구성

- 산업 이미지와 로문 로고를 사용한 메인 배너
- 스크롤에 따라 하나씩 나타나는 사업 고민 말풍선 4개
- 자동 재생·일시정지·드래그·키보드 이동을 지원하는 고객 후기 10개
- 우선출원형·등록진행형·신속등록형 서비스 및 요금 탭
- 정부지원사업·투자유치·제품 출시·기술 보호 목적별 안내
- 진행 과정, FAQ, Tally 상담 신청 창
- 모바일 메뉴와 고정 상담 버튼
- 모션 줄이기 설정(`prefers-reduced-motion`) 대응

## 파일

| 경로 | 내용 |
| --- | --- |
| `src/main.js` | 페이지 구성, 탭, 후기, 상담창, 스크롤 모션 |
| `src/style.css` | 기본 디자인과 반응형 스타일 |
| `src/concerns.css` | 사업 고민 말풍선 스타일 |
| `src/content/` | 서비스, 후기, FAQ 등 콘텐츠 |
| `src/config.js` | 상담 신청 주소 |
| `public/assets/logo/` | 로문 로고 |
| `public/assets/generated/` | 메인 배너 이미지 |
| `public/assets/fonts/` | Pretendard Variable 폰트와 라이선스 |
| `ASSET-PROMPT.md` | 배너 이미지 생성 프롬프트 |

폰트는 Pretendard Variable이며 SIL Open Font License 1.1을 따릅니다. 상담 폼은 기존 Tally 주소를 사용하고, 상담창을 처음 열 때 로드합니다.

`node_modules`, 빌드 결과, 환경변수 파일, 별도 호스팅 서비스의 프로젝트 설정은 Git에 포함하지 않습니다.
