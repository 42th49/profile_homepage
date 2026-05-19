# 배포 체크리스트

연구자 웹 이력서를 배포하기 전에 다음 항목들을 확인하세요.

## 📋 배포 전 체크리스트

### 콘텐츠 검증
- [ ] 이름, 직함, 소속이 정확한가?
- [ ] 이메일 주소가 올바른가?
- [ ] 모든 외부 링크가 작동하는가?
- [ ] 논문 정보가 최신인가?
- [ ] 경력 정보가 정확한가?
- [ ] 프로필 사진이 전문적인가?

### 기술적 검증
- [ ] `index.html` 문법이 유효한가? (HTML Validator 사용)
- [ ] 모든 이미지가 로드되는가?
- [ ] 모든 스타일이 올바르게 적용되는가?
- [ ] JavaScript 콘솔에 에러가 없는가? (F12)
- [ ] 모든 필터와 인터랙션이 작동하는가?

### 반응형 디자인 테스트
- [ ] 모바일 (320px - 425px)에서 완벽한가?
- [ ] 태블릿 (768px - 1024px)에서 완벽한가?
- [ ] 데스크톱 (1280px+)에서 완벽한가?
- [ ] 네비게이션이 모든 크기에서 작동하는가?

### 접근성 검증
- [ ] 모든 이미지에 alt 텍스트가 있는가?
- [ ] 색상 대비가 충분한가? (WCAG AA)
- [ ] 키보드 네비게이션이 작동하는가?
- [ ] 탭 순서가 논리적인가?
- [ ] 다크모드에서도 읽기 쉬운가?

### 성능 최적화
- [ ] Lighthouse 점수가 90점 이상인가?
- [ ] 페이지 로드 시간이 3초 이내인가?
- [ ] 이미지가 압축되어 있는가?
- [ ] CSS가 최소화되어 있는가?

### SEO 검증
- [ ] `<title>` 태그가 의미 있는가?
- [ ] `<meta description>`이 있는가?
- [ ] 헤더 구조가 논리적인가?
- [ ] 시맨틱 HTML이 사용되었는가?

### 인쇄 테스트
- [ ] 인쇄 시 레이아웃이 맞는가?
- [ ] 배경색이 제거되었는가?
- [ ] 텍스트가 명확한가?
- [ ] PDF로 저장할 수 있는가?

### 다크모드 테스트
- [ ] 다크모드에서 모든 텍스트가 읽기 좋은가?
- [ ] 다크모드 토글이 작동하는가?
- [ ] 설정이 localStorage에 저장되는가?

## 🚀 배포 단계

### Step 1: 최종 테스트 (로컬)
```bash
# 1. 브라우저에서 로컬 테스트
# 2. DevTools에서 성능 확인
# 3. 모든 링크 및 기능 테스트

# Chrome Lighthouse 확인
# DevTools → Lighthouse → 보고서 생성
```

### Step 2: Git 준비
```bash
# Git 초기화 (이미 되어 있으면 스킵)
cd /path/to/profile
git init

# 파일 추가
git add .

# 첫 번째 커밋
git commit -m "Initial commit: Researcher web resume"

# 브랜치명 변경 (필요시)
git branch -M main
```

### Step 3: GitHub 저장소 설정
```bash
# 원격 저장소 추가
# GitHub에서 새 저장소 생성: username/profile

git remote add origin https://github.com/username/profile.git
git push -u origin main
```

### Step 4: GitHub Pages 활성화
1. GitHub 저장소 페이지 이동
2. **Settings** 클릭
3. 좌측 메뉴에서 **Pages** 선택
4. **Source**: "Deploy from a branch" 선택
5. **Branch**: "main" / "/" (root) 선택
6. **Save** 클릭

### Step 5: 배포 확인
- 약 1-2분 대기
- 배포 상태 확인: **Settings** → **Pages** → 녹색 체크마크
- 라이브 URL: `https://username.github.io/profile/`

## 📊 배포 후 검증

### 배포된 사이트 확인
```bash
# 실시간 확인
# 모든 기능이 정상인지 재확인

# 모바일에서 테스트
# 다른 브라우저에서 테스트
```

### Google Search Console 등록
1. Google Search Console 방문
2. 사이트 추가
3. DNS 또는 HTML 파일로 검증
4. 사이트맵 제출

### Google Analytics 설정 (선택)
```html
<!-- index.html의 </head> 직전에 추가 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## 🔄 지속적 업데이트

### 논문 추가 시
1. Publications 섹션에 새 항목 추가
2. 올바른 `data-year` 속성 설정
3. 로컬에서 테스트
4. Git 커밋: `git commit -m "Add publication: [title]"`
5. GitHub에 푸시: `git push`

### 경력 정보 업데이트
1. Experience 섹션 수정
2. 가장 최근 항목을 맨 위에 배치
3. 테스트 후 배포

### 정기 유지보수
- 월 1회: 콘텐츠 검토
- 분기 1회: 성능 최적화 확인
- 연 2회: 접근성 재검증

## ⚠️ 트러블슈팅

### 배포가 안 될 경우
```bash
# 1. 브랜치 이름 확인
git branch -v

# 2. 원격 저장소 확인
git remote -v

# 3. 강제 푸시 (마지막 수단)
git push --force origin main
```

### 변경사항이 반영 안 될 경우
1. 브라우저 캐시 지우기 (Ctrl+Shift+Delete)
2. 전체 새로고침 (Ctrl+Shift+R)
3. GitHub Pages 재빌드 대기 (약 1-2분)

### CSS/JS가 안 보일 경우
1. 파일 경로 확인
2. 상대 경로 사용 확인 (./assets/css/style.css)
3. 파일 대소문자 확인 (GitHub는 대소문자 구분)

## 📞 도움말

- **GitHub Pages 문서**: https://pages.github.com/
- **GitHub Actions**: https://github.com/features/actions
- **HTML 검증**: https://validator.w3.org/
- **접근성 검사**: https://www.webaim.org/articles/contrast/

## ✅ 체크리스트 완료 후

배포가 완료되면:

1. [ ] 라이브 URL을 이력서에 추가
2. [ ] 링크를 이메일 서명에 추가
3. [ ] 소셜 미디어에 공유
4. [ ] 동료/멘토에게 피드백 요청
5. [ ] 주기적으로 업데이트

---

**배포 완료 일시**: ________________  
**라이브 URL**: https://username.github.io/profile/  
**마지막 업데이트**: ________________
