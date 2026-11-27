# KPopPulse 대시보드

`KPopPulse` (`@KPopPulse_Daily`) YouTube Shorts 채널의 28일 성과를 한 화면에 담은 분석 대시보드입니다.
실제 YouTube Studio 데이터(`2026-10-30 ~ 2026-11-26`)만 사용하며, 표시되는 모든 수치는 데이터 파일에서 계산됩니다.

- **스택**: Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · 외부 차트 라이브러리 없음(순수 SVG/CSS)
- **배포**: Vercel에 그대로 연결하면 별도 설정 없이 빌드·배포됩니다.

## 화면 구성

| # | 섹션 | 내용 |
|---|------|------|
| — | 헤더 · 목표 트래커 | 채널 정보, 데이터 기간, 3개월 목표(조회수 1,000만 / 구독자 500명) 진행률 |
| 01 | 핵심 지표 | 조회수 50,155 · 시청 시간 99.6h · 구독자 20 · 좋아요 917/댓글 12 · CTR 1.8% · 월간 시청자 1.5만 |
| 02 | 조회수 추이 | 28일 일별 조회수, 최고일·일평균·최근 7일 반등 |
| 03 | 참여 · 길이 · 트래픽 | 계속 시청 35% vs 이탈 65%, 22–26초 vs 40–49초 성과 비교, 유입 경로·소스별 CTR |
| 04 | 시청자층 | 국가 TOP5, 성별, 연령대, 기기, 신규/재방문, 자막 |
| 05 | 전체 Shorts 49편 | 제목·ID 검색, 컬럼 정렬, 상위 성과 / 조회 0 / CTR 저조 / 비공개 필터 |
| 06 | 개선 포인트 · 알림 | 데이터 기반 액션 5가지, 저작권 차단·비공개·조회 0건 안내, 데이터 한계 |

## 데이터 갱신

모든 지표는 단일 파일에서 옵니다.

```
src/data/analytics.json
```

1. 새 YouTube Studio 내보내기로 `analytics.json`을 갱신합니다. (스키마는 기존 파일과 동일)
2. 커밋 후 push하면 Vercel이 자동으로 재배포합니다.

```bash
cp new-export.json src/data/analytics.json
git commit -am "chore: update analytics 2026-12-05"
git push
```

## 로컬 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드 (+ 타입/ESLint 검사)
npm start        # 빌드 결과 실행
```

## Vercel 배포

1. [vercel.com/new](https://vercel.com/new) 에서 이 저장소(`channy-southkorea/kpoppulse-dashboard`)를 선택합니다.
2. Framework Preset은 **Next.js**로 자동 인식됩니다. 환경 변수는 필요 없습니다.
3. Deploy를 누르면 `https://kpoppulse-dashboard.vercel.app` 형태의 주소가 발급됩니다.

CLI로 배포하려면:

```bash
npx vercel --prod
```

## 데이터 출처

- 원본: `kpoppulse-analytics-2026-11-28.json` (YouTube Studio 채널 통계 · 콘텐츠 · 대시보드, 2026-11-28 01:45 KST 수집)
- 영상별 28일 조회수 합계 50,154 vs Studio 표시 50,155 (내보내기 반올림 차이 1)
- Studio 공지에 따라 조회수·시청 시간에 TV 공동 시청이 포함됩니다.
