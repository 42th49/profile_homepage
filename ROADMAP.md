# 연구자 웹 이력서 프로젝트 로드맵

## 🎯 프로젝트 개요

연구자 웹 이력서는 학력, 경력, 연구성과, 수상경력을 한눈에 보여주는 정적 포트폴리오 웹사이트입니다.
학술 커뮤니티와 채용담당자에게 전문성을 효과적으로 전달하는 것이 목표입니다.

### 기술 스택
- **마크업**: HTML5
- **스타일링**: TailwindCSS (CDN)
- **인터랙션**: Vanilla JavaScript
- **배포**: GitHub Pages / Netlify (자유 선택)

---

## 📁 프로젝트 구조

```
profile/
├── index.html              # 메인 페이지
├── ROADMAP.md             # 이 파일
├── assets/
│   ├── css/
│   │   └── style.css      # 커스텀 스타일 (선택)
│   ├── js/
│   │   └── main.js        # 인터랙션 스크립트
│   └── img/
│       ├── profile.jpg    # 프로필 사진
│       └── ...            # 기타 이미지 자산
└── README.md              # 프로젝트 설명 (배포용)
```

---

## 🚀 구현 단계

### Phase 1: 프로젝트 세팅 (1-2시간)

**목표**: 기본 HTML 구조 및 개발 환경 준비

- [ ] HTML5 보일러플레이트 작성
  - TailwindCSS CDN 링크 추가
  - 메타태그 설정 (인코딩, 뷰포트, SEO)
- [ ] 폴더 구조 생성
  - `assets/css/`, `assets/js/`, `assets/img/` 디렉토리 생성
- [ ] 라이브 서버로 로컬 테스트 환경 구성 (선택)

**체크리스트**:
```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>연구자 이름 - 웹 이력서</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <!-- 콘텐츠 -->
</body>
</html>
```

---

### Phase 2: 레이아웃 구조 (1-2시간)

**목표**: 네비게이션 바와 섹션 틀 구축

#### 2.1 상단 네비게이션 바
- 고정/스티키 헤더
- 로고 또는 이름 (좌측)
- 메뉴 (우측): About, Research, Publications, Experience, Contact
- 모바일 햄버거 메뉴 (JavaScript)
- 선택사항: 다크모드 토글

#### 2.2 메인 영역
```
┌─ Hero Section ─────────┐
│  이름, 직함, 소속     │
│  Contact 링크          │
└────────────────────────┘

┌─ 섹션 1: About ────────┐
│  짧은 소개글           │
└────────────────────────┘

┌─ 섹션 2: Research Int. ┐
│  관심사 태그           │
└────────────────────────┘

┌─ 섹션 3: Education ────┐
│  학력 타임라인         │
└────────────────────────┘

┌─ 섹션 4: Publications ─┐
│  논문 목록             │
│  필터 기능             │
└────────────────────────┘

┌─ 섹션 5: Experience ───┐
│  경력 역순 나열        │
└────────────────────────┘

┌─ 섹션 6: Awards ───────┐
│  수상 및 장학금        │
└────────────────────────┘

┌─ 섹션 7: Contact ──────┐
│  연락처, 소셜 링크     │
└────────────────────────┘
```

**체크리스트**:
- [ ] 네비게이션 바 마크업
- [ ] 각 섹션 `<section>` 요소 생성
- [ ] TailwindCSS 그리드/플렉스 레이아웃 적용

---

### Phase 3: 섹션별 콘텐츠 구현 (3-4시간)

#### 3.1 Hero Section
```html
<section class="h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
    <div class="text-center text-white">
        <h1 class="text-5xl font-bold">이름</h1>
        <p class="text-xl mt-2">직함 (예: Assistant Professor, PhD Candidate)</p>
        <p class="text-lg mt-1">소속 대학/기관</p>
        <div class="flex gap-4 mt-6 justify-center">
            <a href="mailto:email@example.com" class="px-6 py-2 bg-white text-blue-600 rounded hover:bg-gray-100">Email</a>
            <a href="https://github.com" target="_blank" class="px-6 py-2 border-2 border-white text-white rounded hover:bg-white hover:text-blue-600">GitHub</a>
        </div>
    </div>
</section>
```

#### 3.2 About Section
- 약 150-300단어의 연구 배경 및 전문성 소개
- 전문 사진 추가 (선택)

#### 3.3 Research Interests
- 주요 연구 분야를 태그 형식으로 표시
```html
<div class="flex flex-wrap gap-2">
    <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">Machine Learning</span>
    <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full">NLP</span>
    <!-- ... -->
</div>
```

#### 3.4 Education
- 대학, 학위, 전공, 졸업년도 나열
- 타임라인 레이아웃 권장

#### 3.5 Publications
- 논문 제목, 저자, 저널/학회, 연도, 링크
- 데이터 구조: JSON 배열 (JavaScript에서 동적 렌더링)
```javascript
const publications = [
    { title: "...", authors: "...", venue: "...", year: 2024, link: "..." },
    { title: "...", authors: "...", venue: "...", year: 2023, link: "..." }
];
```

#### 3.6 Experience
- 직책, 기관, 기간, 설명
- 역순 나열 (최신부터)

#### 3.7 Awards
- 수상명, 기관, 연도
- 시간순 나열

#### 3.8 Contact
- 이메일 링크
- 소셜 미디어 (GitHub, Google Scholar, LinkedIn 등)

**체크리스트**:
- [ ] 더미 데이터로 각 섹션 작성
- [ ] TailwindCSS 클래스로 스타일 지정
- [ ] 반응형 레이아웃 확인 (모바일/태블릿/데스크톱)

---

### Phase 4: 인터랙션 및 고급 기능 (2-3시간)

#### 4.1 네비게이션
- [ ] 스무스 스크롤 네비게이션 (JavaScript)
  ```javascript
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          target.scrollIntoView({ behavior: 'smooth' });
      });
  });
  ```

#### 4.2 논문 필터
- [ ] 연도별 필터 (예: 2024, 2023, 2022)
- [ ] 키워드별 필터 (예: Machine Learning, NLP)
```javascript
function filterPublications(year) {
    publications.forEach(pub => {
        if (pub.year === year || year === 'all') {
            // 표시
        } else {
            // 숨김
        }
    });
}
```

#### 4.3 다크모드 (선택)
- [ ] 토글 버튼 추가
- [ ] localStorage에 사용자 선택 저장
- [ ] Tailwind `dark:` 클래스 활용

#### 4.4 모바일 햄버거 메뉴
- [ ] 반응형 네비게이션
- [ ] JavaScript로 메뉴 열고 닫기

**체크리스트**:
- [ ] `assets/js/main.js` 작성
- [ ] 브라우저 콘솔에서 에러 확인

---

### Phase 5: 스타일링 및 최적화 (1-2시간)

#### 5.1 미세 조정
- [ ] 글꼴 추가 (예: Google Fonts)
- [ ] 색상 팔레트 일관성 확인
- [ ] 간격, 패딩, 마진 조정
- [ ] 호버 효과, 트랜지션 추가

#### 5.2 접근성 (a11y)
- [ ] ARIA 라벨 추가
- [ ] 색상 대비 확인
- [ ] 키보드 네비게이션 테스트

#### 5.3 성능
- [ ] 이미지 최적화 (압축, 웹포맷)
- [ ] 불필요한 CSS 제거
- [ ] 페이지 로딩 속도 테스트 (Lighthouse)

**체크리스트**:
- [ ] 모든 섹션이 시각적으로 일관된가?
- [ ] 모든 링크가 작동하는가?
- [ ] 모바일에서 제대로 보이는가?

---

### Phase 6: 배포 (1시간)

#### 6.1 GitHub Pages (추천)
```bash
# 1. GitHub 저장소 생성
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/profile.git
git push -u origin main

# 2. Settings > Pages > Source = main / root 선택
```
배포 URL: `https://username.github.io/profile/`

#### 6.2 Netlify (대안)
- Netlify 웹사이트에서 저장소 연결
- 자동 배포 설정

**체크리스트**:
- [ ] 저장소 생성
- [ ] `index.html`이 루트 디렉토리에 있는가?
- [ ] 배포된 사이트 방문하여 확인

---

## ✅ 검증 체크리스트

### 기능 테스트
- [ ] 모든 섹션이 브라우저에 표시되는가?
- [ ] 네비게이션 메뉴가 작동하는가?
- [ ] 스무스 스크롤이 작동하는가?
- [ ] 논문 필터가 작동하는가? (있을 경우)
- [ ] 모든 외부 링크가 작동하는가?
- [ ] 이메일 링크가 메일 클라이언트를 열어주는가?

### 반응형 디자인
- [ ] 모바일 (320px)
- [ ] 태블릿 (768px)
- [ ] 데스크톱 (1024px 이상)

### 성능 및 최적화
- [ ] Chrome DevTools Lighthouse 점수 90+ 목표
- [ ] 페이지 로드 시간 < 3초
- [ ] 콘솔 에러 없음

### 접근성
- [ ] 모든 이미지에 alt 텍스트
- [ ] 키보드로만 네비게이션 가능
- [ ] 색상 대비 충분 (WCAG AA 기준)

---

## 📚 추가 리소스

- **TailwindCSS**: https://tailwindcss.com/docs
- **MDN Web Docs**: https://developer.mozilla.org/
- **Lighthouse**: https://developers.google.com/web/tools/lighthouse

---

## 🎓 권장 섹션별 샘플 콘텐츠

### About
> 저는 자연언어처리(NLP) 분야의 연구자로, 특히 다국어 모델과 한국어 언어 이해에 관심이 있습니다. 
> OO대학교에서 컴퓨터과학 박사학위를 취득했으며, 현재 OO 연구소에서 선임연구원으로 재직 중입니다.

### Research Interests
- Natural Language Processing
- Machine Learning
- Korean Language Understanding
- Multilingual Models
- Transfer Learning

### Experience 샘플
```
Senior Researcher, OO Research Institute (2022 - Present)
- Led development of multilingual NLP models
- Published 12+ papers at top-tier venues

PhD Candidate, OO University (2019 - 2022)
- Advisor: Prof. XXX
- Dissertation: "..."
```

---

## 🔧 다음 단계

1. **Phase 1 시작**: 기본 HTML 구조 작성
2. **더미 콘텐츠 준비**: 실제 이력서 정보 수집
3. **단계별 구현**: 각 Phase의 체크리스트 따라가기
4. **피드백 수집**: 동료/멘토에게 검토 요청
5. **배포**: GitHub Pages 또는 Netlify에 공개

---

**로드맵 버전**: v1.0  
**마지막 업데이트**: 2026-05-12  
**예상 완성 기간**: 8-12시간 (전체 개발)
