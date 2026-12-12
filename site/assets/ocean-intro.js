(() => {
  if (window.self !== window.top || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const intro = document.createElement('div');
  intro.className = 'ocean-intro';
  intro.setAttribute('aria-label', 'Opening Market Watch');
  intro.innerHTML = '<div class="ocean-water"><div class="ocean-wave"></div><div class="ocean-light"></div></div><div class="ocean-fish"><img src="/assets/tinyfish.svg" alt=""></div><div class="ocean-splash" aria-hidden="true"><i></i><i></i><i></i><i></i></div><button class="ocean-skip">Skip intro</button>';
  document.body.append(intro);
  const finish = () => intro.remove();
  intro.querySelector('button').addEventListener('click', finish);
  setTimeout(finish, 3050);
})();
