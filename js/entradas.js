(() => {
  const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (movimentoReduzido.matches || !("IntersectionObserver" in window)) return;

  const observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      entrada.target.classList.add("entrou");
      observador.unobserve(entrada.target);
    }
  }, { threshold: 0.08 });

  document.querySelectorAll("[data-entrada]").forEach((elemento) => observador.observe(elemento));
})();
