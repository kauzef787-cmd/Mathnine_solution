const questions = [
    {
      id: 1,
      title: "Exercise 1.1 - Q1  Identify rational or irrational",
      solution: `
        <h2>Exercise 1.1 - Question 1</h2>
        <p>Identify each of the following as a rational or irrational number:</p>
        <div class="solution-step">
          (i) 2.353535... → <strong>Rational</strong> (repeating decimal)
        </div>
        <div class="solution-step">
          (ii) \\(0.\\overline{6}\\) → <strong>Rational</strong>
        </div>
        <div class="solution-step">
          (iii) 2.236067... → <strong>Irrational</strong> (non-repeating, non-terminating)
        </div>
        <div class="solution-step">
          (iv) \\(\\sqrt{7}\\) → <strong>Irrational</strong>
        </div>
        <div class="solution-step">
          (v) \\(e\\) → <strong>Irrational</strong>
        </div>
        <div class="solution-step">
          (vi) \\(\\pi\\) → <strong>Irrational</strong>
        </div>
        <div class="solution-step">
          (vii) \\(5 + \\sqrt{11}\\) → <strong>Irrational</strong>
        </div>
        <div class="solution-step">
          (viii) \\(\\sqrt{3} + \\sqrt{13}\\) → <strong>Irrational</strong>
        </div>
        <div class="solution-step">
          (ix) \\(\\frac{15}{4}\\) → <strong>Rational</strong>
        </div>
        <div class="solution-step">
          (x) \\((2 - \\sqrt{2})(2 + \\sqrt{2})\\) = \\(4 - 2 = 2\\) → <strong>Rational</strong>
        </div>
      `
    },
    {
      id: 2,
      title: "Exercise 1.1 - Q3  Express repeating decimals as fractions",
      solution: `
        <h2>Exercise 1.1 - Question 3</h2>
        <p>Express as \\(\\frac{p}{q}\\):</p>
        <div class="solution-step">
          (i) \\(0.\\overline{4}\\) → Let \\(x = 0.444...\\)<br>
          \\(10x = 4.444...\\)<br>
          \\(9x = 4\\) → \\(x = \\frac{4}{9}\\)
        </div>
        <div class="solution-step">
          (ii) \\(0.\\overline{37}\\) → \\(100x = 37.3737...\\)<br>
          \\(99x = 37\\) → \\(x = \\frac{37}{99}\\)
        </div>
        <div class="solution-step">
          (iii) \\(0.\\overline{21}\\) → \\(100x = 21.2121...\\)<br>
          \\(99x = 21\\) → \\(x = \\frac{21}{99} = \\frac{7}{33}\\)
        </div>
      `
    },
    {
      id: 3,
      title: "Exercise 1.1 - Q4 & Q5  Properties of real numbers",
      solution: `
        <h2>Exercise 1.1 - Questions 4 & 5</h2>
        <div class="solution-step">
          <strong>Q4:</strong>
          (i) Associative property of addition<br>
          (ii) Commutative property of addition<br>
          (iii) Additive inverse<br>
          (iv) Distributive property<br>
          (v) Additive identity<br>
          (vi) Multiplicative identity<br>
          (vii) Associative property of multiplication<br>
          (viii) Commutative property of multiplication
        </div>
        <div class="solution-step">
          <strong>Q5:</strong>
          (i) Additive property of inequality<br>
          (ii) Reciprocal property of inequality<br>
          (iii) Additive property<br>
          (iv) Multiplicative property (c > 0)<br>
          (v) Multiplicative property (c < 0)<br>
          (vi) Trichotomy property
        </div>
      `
    },
    {
      id: 4,
      title: "Exercise 1.1 - Q6  Insert two rational numbers between",
      solution: `
        <h2>Exercise 1.1 - Question 6</h2>
        <div class="solution-step">
          (i) Between \\(\\frac{1}{3}\\) and \\(\\frac{1}{4}\\):<br>
          \\(\\frac{7}{24}, \\frac{13}{48}\\)
        </div>
        <div class="solution-step">
          (ii) Between 3 and 4:<br>
          \\(\\frac{7}{2}, \\frac{15}{4}\\)
        </div>
        <div class="solution-step">
          (iii) Between \\(\\frac{3}{5}\\) and \\(\\frac{4}{5}\\):<br>
          \\(\\frac{7}{10}, \\frac{3}{4}\\)
        </div>
      `
    },
    {
      id: 5,
      title: "Exercise 1.2 - Q1  Rationalize the denominator",
      solution: `
        <h2>Exercise 1.2 - Question 1</h2>
        <div class="solution-step">
          (i) \\(\\frac{13}{4+\\sqrt{3}} = 4 - \\sqrt{3}\\)
        </div>
        <div class="solution-step">
          (ii) \\(\\frac{\\sqrt{2}+\\sqrt{5}}{\\sqrt{3}} = \\frac{\\sqrt{6} + \\sqrt{15}}{3}\\)
        </div>
        <div class="solution-step">
          (iii) \\(\\frac{\\sqrt{2}-1}{\\sqrt{5}} = \\frac{\\sqrt{10} - \\sqrt{5}}{5}\\)
        </div>
        <div class="solution-step">
          (iv) \\(\\frac{6-4\\sqrt{2}}{6+4\\sqrt{2}} = 17 - 12\\sqrt{2}\\)
        </div>
        <div class="solution-step">
          (v) \\(\\frac{\\sqrt{3}-\\sqrt{2}}{\\sqrt{3}+\\sqrt{2}} = 5 - 2\\sqrt{6}\\)
        </div>
        <div class="solution-step">
          (vi) \\(\\frac{4\\sqrt{3}}{\\sqrt{7}+\\sqrt{5}} = 2\\sqrt{3}(\\sqrt{7} - \\sqrt{5})\\)
        </div>
      `
    },
    {
      id: 6,
      title: "Exercise 1.2 - Q3  If x = 3 + √8, find values",
      solution: `
        <h2>Exercise 1.2 - Question 3</h2>
        <p>x = 3 + \\(\\sqrt{8}\\), \\(\\frac{1}{x} = 3 - \\sqrt{8}\\)</p>
        <div class="solution-step">
          (i) \\(x + \\frac{1}{x} = 6\\)
        </div>
        <div class="solution-step">
          (ii) \\(x - \\frac{1}{x} = 2\\sqrt{8}\\)
        </div>
        <div class="solution-step">
          (iii) \\(x^2 + \\frac{1}{x^2} = 34\\)
        </div>
        <div class="solution-step">
          (iv) \\(x^2 - \\frac{1}{x^2} = 12\\sqrt{8}\\)
        </div>
        <div class="solution-step">
          (v) \\(x^4 + \\frac{1}{x^4} = 1154\\)
        </div>
        <div class="solution-step">
          (vi) \\(\\left(x - \\frac{1}{x}\\right)^2 = 32\\)
        </div>
      `
    },
    {
      id: 7,
      title: "Exercise 1.3 - Q1  Three consecutive integers sum = 42",
      solution: `
        <h2>Exercise 1.3 - Question 1</h2>
        <p>Let integers be x, x+1, x+2</p>
        <div class="solution-step">
          x + (x+1) + (x+2) = 42<br>
          3x + 3 = 42<br>
          3x = 39<br>
          x = 13
        </div>
        <p><strong>Answer:</strong> 13, 14, 15</p>
      `
    }
    // You can add 20–30 more entries like this from remaining pages
  ];
  
  const list = document.getElementById('question-list');
  questions.forEach(q => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = "#";
    a.textContent = q.title;
    a.dataset.id = q.id;
  
    a.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelectorAll('.sidebar a').forEach(el => el.classList.remove('active'));
      this.classList.add('active');
  
      const area = document.getElementById('solution-area');
      const selected = questions.find(item => item.id == this.dataset.id);
      if (selected) {
        area.innerHTML = selected.solution;
        MathJax.typesetPromise();   // re-render math after content update
      }
    });
  
    li.appendChild(a);
    list.appendChild(li);
  });