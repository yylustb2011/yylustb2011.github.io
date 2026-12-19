// The wave and phasor plots stack on narrow screens.
if (window.frameElement && typeof ResizeObserver !== 'undefined') {
  const box = document.querySelector('main');
  const fit = () => { window.frameElement.style.height = Math.ceil(box.getBoundingClientRect().height) + 2 + 'px'; };
  new ResizeObserver(fit).observe(box);
  fit();
}
