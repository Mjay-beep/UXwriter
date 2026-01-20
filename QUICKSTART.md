# ⚡ CX팀 UX Writer - 빠른 시작 가이드

## 🎯 3분 안에 시작하기

### Step 1: 설치 (1분)

```bash
# 터미널에서 프로젝트 폴더로 이동
cd "/Users/1113869/Minjae Park/73. AI Code/UX라이팅tools/UX writer"

# 패키지 설치
npm install

# 빌드
npm run build
```

### Step 2: Figma 등록 (1분)

1. **Figma Desktop 앱** 실행
2. 메뉴: `Plugins` → `Development` → `Import plugin from manifest...`
3. 이 폴더의 `manifest.json` 선택
4. ✅ 완료!

### Step 3: 사용 (1분)

1. Figma에서 **텍스트 레이어 선택**
2. `Plugins` → `Development` → `CX팀 UX Writer`
3. **"UX 톤 검수하기"** 클릭
4. 결과 확인 후 **"Figma에 적용하기"** 클릭

---

## 💡 첫 번째 검수 해보기

### 예시 텍스트

Figma에 다음 텍스트를 입력하고 검수해보세요:

```
확인해보세요
저장해주세요
완료되었습니다
이용하실 수 있습니다
```

### 예상 결과

AI가 다음과 같이 개선 제안할 수 있습니다:

```
확인하기
저장하기
완료됐어요
이용할 수 있어요
```

---

## 🔧 개발 모드 (개발자용)

### Watch 모드로 실시간 개발

```bash
# 터미널에서 실행
npm run watch
```

이제 `src/` 폴더의 파일을 수정하면 자동으로 빌드됩니다!

### 수정 → 테스트 사이클

1. `src/code.ts` 또는 `src/ui.html` 수정
2. 파일 저장 (자동 빌드)
3. Figma에서 플러그인 다시 실행
4. 변경사항 확인

---

## 🎨 UI 커스터마이징

### 색상 변경

`src/ui.html`을 열고 `:root` 섹션 수정:

```css
:root {
  /* 메인 컬러 변경 예시 */
  --primary: 222.2 47.4% 11.2%;    /* 어두운 남색 → 원하는 색상 */
  --radius: 0.5rem;                 /* 모서리 둥글기 */
}
```

### 버튼 텍스트 변경

`src/ui.html`에서 버튼 텍스트 수정:

```html
<!-- Before -->
<button id="check-btn" class="button button-primary">
  <span id="check-btn-text">UX 톤 검수하기</span>
</button>

<!-- After -->
<button id="check-btn" class="button button-primary">
  <span id="check-btn-text">AI 검수 시작</span>
</button>
```

변경 후 `npm run build` 실행!

---

## 🐛 문제 발생 시

### 플러그인이 안 보여요
```bash
# Figma Desktop 앱 재시작
# 또는 플러그인 재등록
```

### 빌드 에러
```bash
# 패키지 재설치
rm -rf node_modules package-lock.json
npm install
npm run build
```

### API 연결 안 돼요
- 네트워크 연결 확인
- 브라우저 콘솔에서 에러 확인 (플러그인 창 우클릭 → Inspect)

---

## 📚 다음 단계

✅ 기본 사용법을 익혔다면:

1. [CX팀_UX_Writer_가이드.md](./CX팀_UX_Writer_가이드.md) - 전체 기능 설명
2. [README.md](./README.md) - 프로젝트 개요
3. `src/utils.ts` - 로컬 변환 규칙 확인

---

## 💬 팁

### 💡 Tip 1: 키보드 단축키
- Mac: `⌘ + Option + P` → "CX팀 UX Writer" 검색
- Windows: `Ctrl + Alt + P` → "CX팀 UX Writer" 검색

### 💡 Tip 2: 빠른 테스트
여러 텍스트를 만들어두고 빠르게 검수해보세요:
1. 텍스트 선택
2. 플러그인 실행 (단축키)
3. 검수 → 적용
4. 다음 텍스트로

### 💡 Tip 3: 개발 콘솔
디버깅이 필요하면:
- Figma: `Plugins` → `Development` → `Open Console`
- UI: 플러그인 창 우클릭 → `Inspect`

---

## 🎉 완료!

이제 CX팀 UX Writer를 사용할 준비가 되었습니다!

질문이나 이슈가 있으면 언제든지 문의해주세요.

**Happy UX Writing! ✨**
