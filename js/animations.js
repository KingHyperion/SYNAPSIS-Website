(function() {
  var L = document.getElementById('slcrbg');
  if (!L || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Array of equations and scientific terms from the old index
  var W = [
    'E = mc²', '∫ f(x) dx', 'π ≈ 3.14159', 'DNA', 'Photosynthesis',
    'Entropy', '∑ n²', 'a² + b² = c²', 'F = ma', 'Mitosis',
    'Derivatives', 'Fibonacci', 'Quantum', 'Probability', 'Periodic table',
    'Gravity', 'Algebra', 'Geometry', 'Evolution', 'Neurons',
    'Vectors', 'Prime numbers', 'Atoms', 'Orbits', 'log₂ n',
    'Calculus', 'Ecosystem', 'Relativity', '√2', 'sin²θ + cos²θ = 1',
    'H₂O', 'e^(iπ) + 1 = 0', 'ΔS ≥ 0', 'Matrices', 'Cells',
    'Waves', 'Limits', 'Genetics', 'Chemistry', 'Symmetry',
    'Infinity', 'Hypothesis', 'x = (-b ± √(b²-4ac)) / 2a', 'C₆H₁₂O₆',
    '∇·E = ρ/ε₀', 'Topology', 'Enzymes', 'Black holes', 'Photons'
  ];

  function pop() {
    if (!document.body.classList.contains('slcr') || document.hidden) return;
    
    var e = document.createElement('span');
    e.className = 'sw' + (Math.random() < .35 ? ' g' : '');
    e.textContent = W[Math.floor(Math.random() * W.length)];
    e.style.left = (2 + Math.random() * 84) + '%';
    e.style.top = (4 + Math.random() * 88) + '%';
    e.style.fontSize = (14 + Math.random() * 30) + 'px';
    e.style.animationDuration = (4 + Math.random() * 3) + 's';
    
    e.addEventListener('animationend', function() { e.remove(); });
    L.appendChild(e);
    
    while (L.children.length > 18) {
      L.firstChild.remove();
    }
  }

  setInterval(pop, 600);
})();