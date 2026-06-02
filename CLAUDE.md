# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

쏭킴(SongKim) 백엔드 개발자의 개인 프로필 정적 사이트. 빌드 도구 없이 브라우저에서 직접 열거나 정적 파일 서버로 서빙한다.

## 개발 환경

```bash
# 로컬 서버 실행 (Python)
python3 -m http.server 8080

# 또는 Node.js live-server
npx live-server
```

빌드·트랜스파일·번들 과정 없음. `index.html`을 브라우저에서 열면 바로 동작한다.

## 파일 구조 및 역할

| 파일 | 역할 |
|------|------|
| `index.html` | 전체 페이지 마크업. Hero → About → Skills → Projects → Contact → Footer 순서의 단일 페이지 |
| `style.css` | Tailwind CDN을 보완하는 커스텀 스타일 (애니메이션, 카드 컴포넌트, 네비게이션 스크롤 효과) |
| `script.js` | 바닐라 JS: 네비 스크롤 배경, 모바일 햄버거 메뉴, 타이핑 애니메이션, Intersection Observer 페이드인 |

## 아키텍처 핵심

- **Tailwind CSS**: `https://cdn.tailwindcss.com` CDN으로 로드. `tailwind.config.js` 없음. 커스텀 클래스는 `style.css`에 추가한다.
- **컴포넌트 패턴**: `.card`, `.skill-card`, `.project-card`, `.reveal`, `.fade-in` 등 CSS 클래스로 재사용 단위를 정의. JS 컴포넌트 프레임워크 없음.
- **스크롤 애니메이션**: `.reveal` 클래스를 요소에 붙이면 `script.js`의 IntersectionObserver가 자동으로 `.visible`을 추가해 페이드인시킨다. `transition-delay` 인라인 스타일로 순서를 조정한다.
- **타이핑 애니메이션**: `script.js`의 `tick()` 함수가 `words` 배열을 순환. 언어 목록 변경 시 `words` 배열만 수정하면 된다.

## 색상 팔레트 (Tailwind 클래스 기준)

| 용도 | 색상 |
|------|------|
| 주요 강조 | `violet-400 / violet-600` |
| 결제 계열 | `blue-400 / blue-600` |
| 회원 계열 | `violet-400 / violet-600` |
| 콘텐츠 계열 | `emerald-400 / emerald-600` |
| 섹션 제목 밑줄 | `from-indigo-500 via-blue-500 to-emerald-500` 그라디언트 |
