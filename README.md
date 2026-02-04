# 물리 블로그

LaTeX로 작성하는 물리학 블로그입니다. Pandoc을 사용하여 `.tex` 파일을 HTML로 변환하고, GitHub Pages로 호스팅합니다.

## 사용법

### 새 포스트 작성

1. `posts/` 폴더에 새 `.tex` 파일 생성
   - 파일명 형식: `YYYY-MM-DD-제목.tex`

2. 기본 템플릿:

```latex
\documentclass{article}
\usepackage{amsmath, amssymb}

\title{포스트 제목}

\begin{document}

\section{섹션 제목}

내용 작성...

수식 예시:
\begin{equation}
    E = mc^2
\end{equation}

\end{document}
```

3. `index.html`에 새 포스트 링크 추가

4. 커밋 & 푸시하면 자동 배포

### 지원되는 LaTeX 명령어

#### 기본 수학
- `\frac{a}{b}` - 분수
- `\sqrt{x}` - 제곱근
- `\sum`, `\int`, `\prod` - 합, 적분, 곱
- `\partial` - 편미분 기호

#### physics 스타일 매크로 (MathJax에서 지원)
- `\bra{\psi}`, `\ket{\phi}` - 브라, 켓
- `\braket{a|b}` - 브라켓
- `\expval{\hat{A}}` - 기댓값
- `\mel{a}{A}{b}` - 행렬 요소
- `\dv{f}{x}`, `\pdv{f}{x}` - 미분, 편미분
- `\vb{r}` - 볼드 벡터
- `\grad`, `\div`, `\curl`, `\laplacian` - 벡터 연산자
- `\qty()`, `\abs{}`, `\norm{}` - 괄호류
- `\comm{A}{B}`, `\acomm{A}{B}` - 교환자, 반교환자
- `\dd{x}` - 적분 미소량

#### 수식 환경
- `equation` - 번호 있는 단일 수식
- `align` - 정렬된 여러 수식
- `gather` - 중앙 정렬 여러 수식

## 로컬 테스트

Pandoc이 설치되어 있다면 로컬에서 테스트 가능:

```bash
# 단일 파일 변환
pandoc posts/파일.tex -o test.html --standalone --mathjax --template=templates/post.html

# 브라우저에서 열기
start test.html  # Windows
open test.html   # macOS
```

## 배포

`main` 브랜치에 푸시하면 GitHub Actions가 자동으로:
1. `.tex` 파일을 HTML로 변환
2. GitHub Pages에 배포

## GitHub 설정

1. 저장소 Settings → Pages
2. Source: **GitHub Actions** 선택
