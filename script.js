// Перемикання проєктів: клік, дотик або стрілки на клавіатурі.
const tabs = [...document.querySelectorAll('[role="tab"]')];

function show(tab, animate = true) {
  for (const t of tabs) {
    const active = t === tab;
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    t.setAttribute('aria-selected', active);
    t.tabIndex = active ? 0 : -1;
    panel.hidden = !active;
    panel.classList.toggle('entering', active && animate);
  }
  document.body.dataset.project = tab.getAttribute('aria-controls');
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => {
    if (tab.getAttribute('aria-selected') !== 'true') show(tab);
  });
  tab.addEventListener('keydown', (e) => {
    const next = {
      ArrowDown: (i + 1) % tabs.length,
      ArrowUp: (i - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    tabs[next].focus();
    show(tabs[next]);
  });
});

show(tabs[0], false);
