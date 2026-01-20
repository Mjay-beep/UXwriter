# 🎨 CX팀 UX Writer - 완전 가이드

## 📌 플러그인 개요

**CX팀 UX Writer**는 Google Apps Script 기반 AI 에이전트와 연동하여 Figma의 텍스트를 UX Writing 관점에서 자동 검수하고 개선 제안을 제공하는 전문 플러그인입니다.

### 주요 특징
- ✅ **AI 기반 검수**: Google Apps Script API와 실시간 연동
- ✅ **Shadcn UI 스타일**: 전문적이고 깔끔한 인터페이스
- ✅ **TypeScript 기반**: 타입 안정성과 유지보수성
- ✅ **실시간 피드백**: 선택한 텍스트 즉시 미리보기
- ✅ **원클릭 적용**: 검수 결과를 Figma에 바로 반영

---

## 🚀 빠른 시작

### 1. 필수 요구사항
- **Figma Desktop 앱** (웹 버전 X)
- **Node.js** v14 이상
- **npm** 또는 **yarn**

### 2. 설치 과정

#### Step 1: 의존성 설치
```bash
cd "/Users/1113869/Minjae Park/73. AI Code/UX라이팅tools/UX writer"
npm install
```

#### Step 2: 빌드
```bash
npm run build
```

#### Step 3: Figma에 플러그인 등록
1. **Figma Desktop 앱** 실행
2. 메뉴에서 **Plugins** → **Development** → **Import plugin from manifest...**
3. 프로젝트 폴더의 `manifest.json` 선택
4. ✅ 완료!

---

## 💡 사용 방법

### 기본 워크플로우

#### 1단계: 텍스트 선택
- Figma에서 검수할 **텍스트 레이어 하나** 선택
- 플러그인이 자동으로 텍스트 내용을 감지합니다

#### 2단계: 플러그인 실행
- **Plugins** → **Development** → **CX팀 UX Writer** 클릭
- 선택한 텍스트가 미리보기 영역에 표시됩니다

#### 3단계: UX 톤 검수
- **"UX 톤 검수하기"** 버튼 클릭
- AI가 텍스트를 분석하고 개선 제안을 생성합니다
- 로딩 인디케이터가 표시됩니다

#### 4단계: 결과 확인 및 적용
- **수정 제안**: AI가 제안한 개선된 텍스트
- **수정 이유**: 왜 수정이 필요한지 설명
- **"Figma에 적용하기"** 버튼으로 원클릭 적용

---

## 🏗️ 프로젝트 구조

```
UX writer/
├── manifest.json              # Figma 플러그인 설정
├── package.json              # npm 패키지 설정
├── tsconfig.json             # TypeScript 컴파일러 설정
├── .eslintrc.json            # ESLint 설정
│
├── src/                      # 소스 코드 디렉토리
│   ├── code.ts              # 메인 플러그인 로직 (Figma API)
│   ├── ui.html              # UI 및 API 통신
│   └── utils.ts             # 로컬 변환 유틸리티 (Optional)
│
├── code.js                   # 컴파일된 메인 로직
├── utils.js                  # 컴파일된 유틸리티
├── ui.html                   # UI 파일 (루트에 복사)
│
└── node_modules/             # 의존성 패키지
```

---

## 🔧 기술 스택

### Core Technologies
| 기술 | 버전 | 용도 |
|-----|------|-----|
| TypeScript | 5.3.2 | 타입 안전한 개발 |
| Figma Plugin API | 1.0.0 | Figma 연동 |
| @figma/plugin-typings | 1.90.0 | 타입 정의 |
| ESLint | 8.54.0 | 코드 품질 |

### Design System
- **Shadcn UI 스타일**: CSS Variables 기반 디자인 시스템
- **반응형**: 다양한 화면 크기 지원
- **다크모드 준비**: `themeColors: true` 설정

---

## 📡 API 연동 상세

### API Endpoint
```
https://script.google.com/macros/s/AKfycbxWyFiCUXQ_yk_5ZXq0sWHPRm-tJ9BQEEwH8LDgt6lkzu37Pbf2nKKN-0uNnkFyfofb3A/exec
```

### Request Format
```javascript
{
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    text: "검수할 텍스트"
  })
}
```

### Expected Response Format
```javascript
{
  suggestion: "수정된 텍스트",
  reason: "수정 이유 설명",
  // 또는
  text: "수정된 텍스트",  // suggestion의 대체 필드
  error: "에러 메시지"     // 에러 발생 시
}
```

### Error Handling
플러그인은 다음 상황을 자동으로 처리합니다:
- ❌ 네트워크 연결 실패
- ❌ API 서버 오류
- ❌ 타임아웃
- ❌ 잘못된 응답 형식

---

## 🎨 UI/UX 상세

### Shadcn UI 디자인 시스템

#### Color Tokens
```css
--primary: 222.2 47.4% 11.2%        /* 메인 버튼, 강조 */
--secondary: 210 40% 96.1%          /* 보조 버튼 */
--muted: 210 40% 96.1%              /* 배경, 비활성 */
--destructive: 0 84.2% 60.2%        /* 에러, 경고 */
--border: 214.3 31.8% 91.4%         /* 테두리 */
```

#### Component Hierarchy
```
Container
  ├── Header (제목, 설명)
  ├── Selection Card
  │   ├── Card Header (노드 이름 배지)
  │   └── Preview Area (텍스트 미리보기)
  ├── Check Button (검수 버튼)
  ├── Alert Container (알림 메시지)
  └── Result Section (검수 결과)
      ├── Suggestion Box (수정 제안)
      ├── Reason Box (수정 이유)
      └── Apply Button (적용 버튼)
```

### 인터랙션 상태
1. **초기 상태**: 텍스트 선택 대기
2. **텍스트 선택**: 미리보기 활성화, 버튼 활성화
3. **검수 중**: 로딩 스피너, 버튼 비활성화
4. **결과 표시**: 애니메이션과 함께 결과 섹션 표시
5. **적용 완료**: 성공 메시지 표시

---

## 🔄 코드 흐름 설명

### 1. 선택 변경 감지 (`code.ts`)

```typescript
// Figma에서 선택이 변경될 때마다 호출
figma.on('selectionchange', () => {
  handleSelectionChange();
});

function handleSelectionChange() {
  // 1. 선택된 노드 확인
  // 2. 텍스트 노드인지 검증
  // 3. UI에 정보 전송
  figma.ui.postMessage({
    type: 'selection-changed',
    hasSelection: true,
    text: textNode.characters,
    nodeName: textNode.name
  });
}
```

### 2. API 요청 (`ui.html`)

```javascript
async function checkUXWriting() {
  // 1. 로딩 상태 설정
  setLoading(true);
  
  // 2. API 호출 (UI 스레드에서 실행)
  const response = await fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify({ text: currentText })
  });
  
  // 3. 응답 처리
  const data = await response.json();
  
  // 4. 결과 표시
  displayResults(data);
}
```

### 3. 텍스트 업데이트 (`code.ts`)

```typescript
async function updateTextNode(newText: string) {
  // 1. 폰트 로드
  await figma.loadFontAsync(textNode.fontName);
  
  // 2. 텍스트 변경
  textNode.characters = newText;
  
  // 3. 성공 메시지
  figma.ui.postMessage({
    type: 'update-success'
  });
}
```

---

## 🛠️ 개발 가이드

### 개발 모드 실행

#### Watch 모드 (권장)
```bash
npm run watch
```
- 파일 저장 시 자동 빌드
- 개발 중 실시간 반영

#### 수동 빌드
```bash
npm run build
```

### 코드 품질 검사

```bash
# Lint 검사
npm run lint

# 자동 수정
npm run lint:fix
```

### 디버깅

#### Figma Plugin Console
1. Figma Desktop 앱에서 플러그인 실행
2. **Plugins** → **Development** → **Open Console**
3. `console.log()` 출력 확인

#### UI Console
1. 플러그인 창에서 우클릭
2. **Inspect** 선택
3. Chrome DevTools 사용

---

## 🧩 확장 가능성

### 로컬 변환 로직 사용 (Optional)

`src/utils.ts`에 로컬 변환 함수가 준비되어 있습니다:

```typescript
import { convertToFriendlyTone } from './utils';

// API 실패 시 폴백
try {
  const apiResult = await checkWithAPI(text);
  return apiResult;
} catch (error) {
  // 로컬 변환으로 폴백
  return convertToFriendlyTone(text);
}
```

### 로컬 변환 규칙
- "확인해보세요" → "확인하기"
- "이용해보세요" → "이용하기"
- "됩니다" → "돼요"
- "입니다" → "이에요" (받침 자동 처리)

---

## 📝 커스터마이징

### API URL 변경

`src/ui.html`의 API_URL 수정:
```javascript
const API_URL = 'https://your-new-api-endpoint.com/exec';
```

### UI 스타일 변경

`src/ui.html`의 `:root` CSS Variables 수정:
```css
:root {
  --primary: 222.2 47.4% 11.2%;  /* 원하는 색상으로 변경 */
  --radius: 0.5rem;               /* 모서리 둥글기 */
}
```

### 변환 규칙 추가

`src/utils.ts`의 `conversionRules` 배열에 추가:
```typescript
{
  pattern: /새로운패턴/g,
  replacement: '변환결과',
  description: '규칙 설명'
}
```

---

## 🐛 문제 해결

### 플러그인이 메뉴에 안 보여요
- ✅ Figma Desktop 앱 사용 확인
- ✅ **Development** 메뉴 확인
- ✅ Figma 앱 재시작

### 텍스트 선택이 안 돼요
- ✅ **하나의** 텍스트 레이어만 선택
- ✅ 그룹이나 프레임이 아닌 텍스트 레이어 선택
- ✅ 잠김 해제 확인

### API 호출이 실패해요
- ✅ 네트워크 연결 확인
- ✅ API URL 정확성 확인
- ✅ CORS 설정 확인 (GAS에서 설정 필요)
- ✅ 콘솔에서 에러 메시지 확인

### 빌드가 실패해요
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules package-lock.json
npm install

# 빌드 재시도
npm run build
```

### 폰트 로드 에러
```
Error: Could not load font
```
- Figma에 해당 폰트가 설치되어 있는지 확인
- 폰트 권한 확인
- 대체 폰트 사용 (코드에서 Inter로 폴백)

---

## 📊 성능 최적화

### 권장 사항
1. **선택 최소화**: 하나의 텍스트만 선택
2. **긴 텍스트**: 단락 단위로 분할 검수
3. **API 타임아웃**: 30초 이상 걸리면 재시도
4. **로컬 캐싱**: 이전 검수 결과 재사용 (추후 구현)

---

## 🔐 보안 고려사항

### 네트워크 권한
`manifest.json`에 명시된 도메인만 접근 가능:
```json
"networkAccess": {
  "allowedDomains": [
    "https://script.google.com"
  ]
}
```

### 데이터 처리
- 텍스트는 API 요청 시에만 전송
- 로컬 저장 없음
- 세션 종료 시 데이터 삭제

---

## 📚 참고 자료

### 공식 문서
- [Figma Plugin API](https://www.figma.com/plugin-docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Shadcn UI](https://ui.shadcn.com/)

### 관련 프로젝트
- [Google Apps Script](https://developers.google.com/apps-script)
- [Figma Plugin Samples](https://github.com/figma/plugin-samples)

---

## 🎯 로드맵

### 예정된 기능
- [ ] 여러 텍스트 레이어 일괄 처리
- [ ] 검수 히스토리 저장
- [ ] 커스텀 규칙 설정 UI
- [ ] 톤 강도 조절 (격식 ↔ 친근)
- [ ] 변경 사항 Undo/Redo
- [ ] 프리셋 관리
- [ ] 오프라인 모드 (로컬 변환)

---

## 🤝 기여 가이드

### 코드 스타일
- TypeScript strict mode 사용
- ESLint 규칙 준수
- 의미 있는 변수명 사용
- 함수에 JSDoc 주석 추가

### Pull Request
1. Feature branch 생성
2. 코드 작성 및 테스트
3. `npm run lint` 통과
4. `npm run build` 성공
5. PR 생성 및 설명 작성

---

## 📞 지원

### 문의 채널
- **이슈**: GitHub Issues
- **이메일**: cx-team@company.com
- **Slack**: #cx-ux-writer

---

## 📄 라이선스

MIT License

---

**Made with ❤️ by CX Team**

마지막 업데이트: 2026-01-14
