/* Landing-only enhancement: copy the illustrative policy without a backend. */
(() => {

  // Feature split: the accordion changes the product visual.
  const featureSection = document.querySelector('[data-feature-section]');
  if (featureSection) {
    const tabs = [...featureSection.querySelectorAll('[data-feature-tab]')];
    const panels = [...featureSection.querySelectorAll('[data-feature-panel]')];
    const stage = featureSection.querySelector('#feature-stage');
    function selectFeature(tab, focus = false) {
      if (!tab) return;
      const key = tab.dataset.featureTab;
      tabs.forEach(item => {
        const selected = item === tab;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        const plus = item.querySelector('.cx-feature-plus');
        if (plus) plus.textContent = selected ? '−' : '+';
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.featurePanel !== key; });
      if (stage) stage.setAttribute('aria-labelledby', 'feature-tab-' + key);
      if (focus) tab.focus();
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectFeature(tab));
      tab.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        selectFeature(tabs[next], true);
      });
    });
    selectFeature(tabs[0]);
  }

  const button = document.querySelector('[data-copy-code]');
  if (!button) return;
  const legacyCopy = text => {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { copied = false; }
    area.remove();
    return copied;
  };
  button.addEventListener('click', async () => {
    const source = document.querySelector('#policy-code');
    if (!source) return;
    const text = source.innerText;
    let copied = legacyCopy(text);
    if (!copied && navigator.clipboard?.writeText) {
      try { await navigator.clipboard.writeText(text); copied = true; } catch { copied = false; }
    }
    button.textContent = copied ? 'Copied' : 'Copy';
    button.setAttribute('aria-live', 'polite');
    setTimeout(() => { button.textContent = 'Copy'; }, 1600);
  });
})();
