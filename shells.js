// A small shell hidden in the sand. Finding one says a quiet hello.
(() => {
  const message = '조개 발견, 오늘 운이 좋은 날';
  const spots = [
    ['.personal', 'shell-spot-personal']
  ];
  const shape = '<img src="assets/shell.webp" width="192" height="194" alt="" draggable="false">';
  const live = document.createElement('p');
  live.className = 'shell-live';
  live.setAttribute('aria-live', 'polite');
  document.body.append(live);
  spots.forEach(([selector, spot]) => {
    const section = document.querySelector(selector);
    if (!section || section.hidden) return;
    const shell = document.createElement('button');
    shell.type = 'button';
    shell.className = `shell ${spot}`;
    shell.setAttribute('aria-label', '모래 속 조개');
    shell.innerHTML = shape;
    shell.addEventListener('click', () => {
      shell.querySelector('.shell-note')?.remove();
      const note = document.createElement('span');
      note.className = 'shell-note';
      note.setAttribute('aria-hidden', 'true');
      note.textContent = message;
      shell.append(note);
      shell.classList.remove('is-found');
      void shell.offsetWidth;
      shell.classList.add('is-found');
      live.textContent = '';
      requestAnimationFrame(() => { live.textContent = message; });
      note.addEventListener('animationend', () => note.remove());
    });
    section.append(shell);
  });
})();
