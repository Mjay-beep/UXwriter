# 🎨 CX팀 UX Writer

> AI 기반 UX Writing 자동 검수 플러그인

Figma에서 선택한 텍스트를 Google Apps Script 기반 AI 에이전트로 검수하고, UX Writing 가이드라인에 맞게 자동으로 개선 제안을 받는 전문 플러그인입니다.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3.2-blue.svg)](https://www.typescriptlang.org/)
[![Figma Plugin API](https://img.shields.io/badge/Figma-Plugin%20API%201.0-green.svg)](https://www.figma.com/plugin-docs/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## ✨ 주요 기능

- 🤖 **AI 기반 검수**: Google Apps Script API와 실시간 연동
- 🎨 **Shadcn UI 스타일**: 전문적이고 깔끔한 인터페이스  
- ⚡ **실시간 피드백**: 선택한 텍스트 즉시 미리보기
- 🔄 **원클릭 적용**: 검수 결과를 Figma에 바로 반영
- 📝 **상세한 설명**: 수정 이유를 명확하게 제공
- 🛡️ **TypeScript 기반**: 타입 안전성과 유지보수성

---

## 🚀 빠른 시작

### 필수 요구사항
- Figma Desktop 앱
- Node.js (v14 이상)
- npm

### 설치

```bash
# 1. 의존성 설치
npm install

# 2. TypeScript 빌드
npm run build

# 3. Figma에서 플러그인 등록
# Figma Desktop: Plugins → Development → Import plugin from manifest...
# manifest.json 파일 선택
```

### 사용 방법

1. **텍스트 선택**: Figma에서 검수할 텍스트 레이어 선택
2. **플러그인 실행**: `Plugins → Development → CX팀 UX Writer`
3. **검수 시작**: "UX 톤 검수하기" 버튼 클릭
4. **결과 확인**: AI가 제안한 수정안과 이유 확인
5. **적용**: "Figma에 적용하기" 버튼으로 원클릭 반영

---

## 📸 스크린샷

### 초기 화면
선택한 텍스트를 미리보기로 확인하고 검수를 시작합니다.

### 검수 결과
AI가 제안한 수정안과 그 이유를 명확하게 표시합니다.

---

## 🏗️ 프로젝트 구조

```
UX writer/
├── manifest.json              # Figma 플러그인 설정
├── package.json              # npm 패키지 설정
├── tsconfig.json             # TypeScript 설정
├── .eslintrc.json            # ESLint 설정
│
├── src/                      # 소스 코드
│   ├── code.ts              # 메인 플러그인 로직
│   ├── ui.html              # UI 및 API 통신
│   └── utils.ts             # 유틸리티 함수
│
├── code.js                   # 컴파일된 코드
├── utils.js                  # 컴파일된 유틸리티
└── ui.html                   # UI 파일
```

---

## 🔧 개발

### 개발 모드

```bash
# Watch 모드 (파일 변경 시 자동 빌드)
npm run watch

# 수동 빌드
npm run build

# Lint 검사
npm run lint

# Lint 자동 수정
npm run lint:fix
```

### 기술 스택

- **Language**: TypeScript 5.3.2
- **Platform**: Figma Plugin API 1.0
- **Build**: tsc (TypeScript Compiler)
- **Linting**: ESLint + @typescript-eslint
- **UI Framework**: Vanilla HTML/CSS (Shadcn UI 스타일)
- **API**: Google Apps Script

---

## 📡 API 연동

### Endpoint
```
https://script.google.com/macros/s/AKfycbxWyFiCUXQ_yk_5ZXq0sWHPRm-tJ9BQEEwH8LDgt6lkzu37Pbf2nKKN-0uNnkFyfofb3A/exec
```

### Request
```javascript
{
  text: "검수할 텍스트"
}
```

### Response
```javascript
{
  suggestion: "수정된 텍스트",
  reason: "수정 이유 설명"
}
```

---

## 🎨 디자인 시스템

Shadcn UI의 디자인 철학을 따릅니다:
- **Clean & Minimal**: 불필요한 요소 제거
- **Professional**: 전문적인 Typography
- **Accessible**: 명확한 색상 대비
- **Consistent**: 일관된 Spacing & Radius

---

## 🛠️ 커스터마이징

### API URL 변경
`src/ui.html`에서 `API_URL` 수정

### UI 스타일 변경
`src/ui.html`의 CSS Variables 수정

### 로컬 변환 규칙 추가
`src/utils.ts`의 `conversionRules` 배열 확장

---

## 🐛 문제 해결

### 플러그인이 보이지 않아요
- Figma Desktop 앱 사용 확인
- Development 메뉴 확인
- Figma 재시작

### API 호출이 실패해요
- 네트워크 연결 확인
- 콘솔에서 에러 메시지 확인
- API 엔드포인트 상태 확인

### 빌드 오류
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

자세한 내용은 [CX팀_UX_Writer_가이드.md](./CX팀_UX_Writer_가이드.md)를 참고하세요.

---

## 📚 문서

- [완전 가이드](./CX팀_UX_Writer_가이드.md) - 상세한 개발 및 사용 가이드
- [설치 가이드](./설치_가이드.md) - 한국어 설치 안내
- [Figma Plugin Docs](https://www.figma.com/plugin-docs/) - 공식 문서

---

## 🎯 로드맵

- [ ] 여러 텍스트 레이어 일괄 처리
- [ ] 검수 히스토리 저장
- [ ] 커스텀 규칙 설정 UI
- [ ] 톤 강도 조절
- [ ] 오프라인 모드

---

## 🤝 기여

기여는 언제나 환영합니다!

1. Fork the Project
2. Create your Feature Branch
3. Commit your Changes
4. Push to the Branch
5. Open a Pull Request

---

## 📄 라이선스

MIT License - 자유롭게 사용 및 수정 가능합니다.

---

## 📞 문의

- **Issues**: GitHub Issues
- **Email**: cx-team@company.com
- **Slack**: #cx-ux-writer

---

**Made with ❤️ by CX Team**

*UX Writing을 더 쉽고 정확하게*
