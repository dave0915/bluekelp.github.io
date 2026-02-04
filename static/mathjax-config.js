window.MathJax = {
  tex: {
    inlineMath: [['$', '$'], ['\\(', '\\)']],
    displayMath: [['$$', '$$'], ['\\[', '\\]'], ['\\begin{equation}', '\\end{equation}'], ['\\begin{align}', '\\end{align}']],
    packages: {'[+]': ['ams', 'boldsymbol', 'mathtools']},
    tags: 'ams',
    macros: {
      // physics 패키지 매크로
      vb: ['{\\mathbf{#1}}', 1],
      va: ['{\\vec{\\mathbf{#1}}}', 1],
      dd: ['{\\mathrm{d}#1}', 1],
      dv: ['{\\frac{\\mathrm{d}#1}{\\mathrm{d}#2}}', 2],
      pdv: ['{\\frac{\\partial #1}{\\partial #2}}', 2],
      
      // 브라켓
      bra: ['{\\langle #1 |}', 1],
      ket: ['{| #1 \\rangle}', 1],
      braket: ['{\\langle #1 \\rangle}', 1],
      Bra: ['{\\left\\langle #1 \\right|}', 1],
      Ket: ['{\\left| #1 \\right\\rangle}', 1],
      expval: ['{\\langle #1 \\rangle}', 1],
      mel: ['{\\langle #1 | #2 | #3 \\rangle}', 3],
      
      // 괄호 - \pqty{}, \bqty{}, \Bqty{} 사용
      pqty: ['{\\left( #1 \\right)}', 1],
      bqty: ['{\\left[ #1 \\right]}', 1],
      Bqty: ['{\\left\\{ #1 \\right\\}}', 1],
      
      abs: ['{\\left| #1 \\right|}', 1],
      norm: ['{\\left\\| #1 \\right\\|}', 1],
      comm: ['{\\left[ #1, #2 \\right]}', 2],
      acomm: ['{\\left\\{ #1, #2 \\right\\}}', 2],
      
      // 벡터 연산자
      grad: '{\\nabla}',
      div: '{\\nabla \\cdot}',
      curl: '{\\nabla \\times}',
      laplacian: '{\\nabla^2}'
    }
  },
  loader: {
    load: ['[tex]/ams', '[tex]/boldsymbol', '[tex]/mathtools']
  },
  chtml: {
    scale: 1,
    minScale: 0.5
  }
};
