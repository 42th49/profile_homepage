# 연구자 웹 이력서 (Researcher Web Resume)

프로페셔널한 연구자 포트폴리오 웹사이트입니다. 학력, 경력, 연구 성과를 효과적으로 보여줄 수 있도록 설계되었습니다.

## 🌐 라이브 데모

- **주소**: GitHub Pages 또는 배포된 URL

## ✨ 주요 기능

- 📱 **반응형 디자인** - 모든 디바이스에서 완벽하게 작동
- 🌙 **다크모드** - 편한 눈 보호 모드 (Alt+D 단축키)
- 🔍 **논문 필터** - 연도별 발표 논문 필터링
- ⚡ **스무스 스크롤** - 부드러운 페이지 이동
- ♿ **접근성** - WCAG 기준 준수
- 🎨 **모던 디자인** - TailwindCSS 기반 깔끔한 디자인
- 📄 **인쇄 최적화** - PDF로 간편하게 저장 가능

## 📂 프로젝트 구조

```
profile/
├── index.html                # 메인 페이지
├── README.md                # 이 파일
├── ROADMAP.md              # 개발 로드맵
├── assets/
│   ├── css/
│   │   └── style.css       # 커스텀 스타일
│   ├── js/
│   │   └── main.js         # 인터랙션 로직
│   └── img/                # 이미지 자산
└── .github/
    └── workflows/          # CI/CD (배포 시)
```

## 🚀 로컬 실행 방법

### 방법 1: Live Server (VS Code)
```bash
# VS Code 설치 후 Live Server 확장 설치
# index.html 우클릭 → "Open with Live Server"
```

### 방법 2: Python 간단 서버
```bash
cd /path/to/profile
python -m http.server 8000
# http://localhost:8000 접속
```

### 방법 3: Node.js HTTP 서버
```bash
npm install -g http-server
http-server
# http://localhost:8080 접속
```

### 방법 4: 브라우저에서 직접 열기
```bash
# 가장 간단한 방법 - 브라우저에서 직접 index.html 열기
```

## 📝 컨텐츠 수정 방법

### 이름, 직함, 소속 변경
`index.html` 파일을 열고 다음 부분을 수정하세요:

```html
<h1 class="text-5xl md:text-6xl font-bold mb-4">홍길동</h1>
<p class="text-xl md:text-2xl mb-2">조교수 (Assistant Professor)</p>
<p class="text-lg md:text-xl mb-6 opacity-90">컴퓨터과학과, OO 대학교</p>
```

### 논문 추가
Publications 섹션에서 다음과 같이 추가하세요:

```html
<div class="publication-item border-l-4 border-[color] pl-6 py-4 dark:bg-gray-800 rounded" data-year="2024">
    <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
        <a href="https://paper-link.com">논문 제목</a>
    </h3>
    <p class="text-gray-600 dark:text-gray-400 mt-1">저자명들</p>
    <p class="text-sm text-gray-500 dark:text-gray-400 mt-1"><em>저널/학회명</em>, 연도</p>
</div>
```

### 프로필 사진 추가
1. `assets/img/` 폴더에 프로필 사진 저장
2. Hero 섹션에 다음 코드 추가:
```html
<img src="assets/img/profile.jpg" alt="프로필 사진" class="w-32 h-32 rounded-full mx-auto mb-4">
```

## 🎨 커스터마이징

### 색상 변경
`assets/css/style.css`의 CSS 변수를 수정하세요:

```css
:root {
    --color-primary: #2563eb;  /* 주색상 */
    --color-primary-dark: #1e40af;
}
```

### 폰트 변경
`index.html`의 `<head>` 태그에 Google Fonts 추가:

```html
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR&display=swap" rel="stylesheet">
```

그 후 `style.css`에서:
```css
body {
    font-family: 'Noto Serif KR', serif;
}
```

## 📱 반응형 디자인 테스트

브라우저 DevTools (F12)에서 다양한 디바이스 크기로 테스트하세요:
- 📱 모바일: 320px, 375px, 425px
- 📱 태블릿: 768px, 1024px
- 🖥️ 데스크톱: 1280px 이상

## ♿ 접근성 체크리스트

- ✅ 모든 이미지에 alt 텍스트
- ✅ 충분한 색상 대비 (WCAG AA)
- ✅ 키보드 네비게이션 지원
- ✅ 포커스 표시기 명확함
- ✅ 스크린 리더 지원

## 🖨️ PDF 인쇄

### 방법 1: 브라우저 인쇄
1. `Ctrl+P` (또는 `Cmd+P`)
2. "PDF로 저장" 선택
3. "마진"을 "없음" 또는 "최소"로 설정
4. 저장

### 방법 2: Chrome 개발자 도구
1. `F12` → 장치 스타일 렌더링
2. CSS 미디어 선택: "인쇄"
3. 확인 후 인쇄

## 📊 성능 최적화

### Lighthouse 점수 확인
1. Chrome 개발자 도구 → Lighthouse
2. "보고서 생성" 클릭
3. 각 항목 90점 이상 목표

### 최적화 팁
- 이미지 압축: TinyPNG.com 사용
- CSS 최소화: CSS Minifier 사용
- 캐싱 설정: GitHub Pages는 자동 처리

## 🌐 배포 방법

### 옵션 1: GitHub Pages (추천) ⭐

#### Step 1: GitHub 저장소 생성
```bash
# GitHub에서 새 저장소 생성
# 저장소 이름: username.github.io (또는 profile)
```

#### Step 2: 로컬에서 Git 초기화
```bash
cd /path/to/profile
git init
git add .
git commit -m "Initial commit: Researcher web resume"
git branch -M main
git remote add origin https://github.com/username/profile.git
git push -u origin main
```

#### Step 3: GitHub Pages 설정
1. GitHub 저장소 → **Settings**
2. **Pages** (좌측 메뉴)
3. **Source**: "Deploy from a branch" 선택
4. **Branch**: "main" / "/ (root)" 선택
5. **Save** 클릭

#### Step 4: 배포 확인
- 약 1-2분 후 페이지 활성화
- 주소: `https://username.github.io/profile/`

### 옵션 2: Netlify

#### Step 1: Netlify 가입
- https://netlify.com 방문
- GitHub 계정으로 가입

#### Step 2: 저장소 연결
1. **New site from Git** 클릭
2. GitHub 저장소 선택
3. 배포 설정 확인 후 배포

#### Step 3: 커스텀 도메인 (선택)
- Netlify 대시보드 → Site settings
- "Domain management"에서 도메인 구성

### 옵션 3: Vercel

#### Step 1: Vercel 가입
- https://vercel.com 방문
- GitHub으로 로그인

#### Step 2: 프로젝트 배포
1. **Import Project** 클릭
2. GitHub 저장소 선택
3. 자동 배포

## 🔧 유지보수

### 정기적 업데이트
- 논문 추가 시마다 업데이트
- 연도 시작 시 Awards, Publications 섹션 확인
- 경력 정보 업데이트

### 백업
```bash
# 정기적으로 로컬 백업
git push origin main
```

## 📖 참고 자료

- **TailwindCSS**: https://tailwindcss.com/docs
- **MDN Web Docs**: https://developer.mozilla.org/
- **GitHub Pages**: https://pages.github.com/
- **WCAG 접근성**: https://www.w3.org/WAI/WCAG21/quickref/

## 🎯 다음 단계

1. ✅ 콘텐츠 수정 (이름, 학력, 경력 등)
2. ✅ 프로필 사진 추가
3. ✅ 실제 논문 정보로 업데이트
4. ✅ 로컬에서 테스트
5. ✅ GitHub에 배포
6. ✅ 친구/동료에게 피드백 받기

## ⌨️ 단축키

- **Alt + D**: 다크모드 토글
- **Alt + T**: 상단으로 스크롤
- **Ctrl/Cmd + P**: 인쇄

## 📧 문의

질문이나 피드백이 있으시면 연락 주세요:
- 📧 이메일: gildong@university.edu
- 🔗 GitHub: https://github.com/username

## 📄 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

---

**마지막 업데이트**: 2024년 5월 12일  
**버전**: 1.0.0  
**상태**: ✅ Production Ready
