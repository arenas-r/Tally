// Save display settings in the browser.
(() => {
  'use strict';

  // Default settings for new users.
  const key = 'tally.displayPreferences.v1';
  const root = document.documentElement;
  const defaults = Object.freeze({
    theme: 'light', textSize: 'normal', font: 'default',
    colorBlind: false,
  });

  const fonts = ['default', 'verdana', 'georgia', 'tahoma'];

  // Read saved settings and ignore old or invalid options.
  function readPreferences(raw) {
    let saved;
    try { saved = JSON.parse(raw); } catch { saved = null; }
    return {
      theme: saved?.theme === 'dark' ? 'dark' : 'light',
      textSize: ['normal', 'large', 'larger'].includes(saved?.textSize) ? saved.textSize : 'normal',
      font: fonts.includes(saved?.font) ? saved.font : defaults.font,
      colorBlind: saved?.colorBlind === true,
    };
  }

  let preferences = { ...defaults };
  try { preferences = readPreferences(window.localStorage.getItem(key)); } catch { /* Storage may be blocked. */ }

  // Apply settings without changing page content.
  function apply() {
    root.dataset.bsTheme = preferences.theme;
    root.dataset.tallyText = preferences.textSize;
    root.dataset.tallyFont = preferences.font;
    root.toggleAttribute('data-tally-color-blind', preferences.colorBlind);
  }

  // Apply the theme before the page appears.
  apply();

  document.addEventListener('DOMContentLoaded', () => {
    const byId = (id) => document.getElementById(id);
    const controls = byId('tally-preferences');
    if (!controls) return;
    const theme = byId('tally-theme-toggle');
    const label = byId('tally-theme-label');
    const open = byId('tally-accessibility-open');
    const dialog = byId('tally-accessibility-dialog');
    const textSize = byId('tally-text-size');
    const font = byId('tally-font');
    const colorBlind = byId('tally-color-blind');

    // Match the controls to the saved settings.
    function syncControls() {
      const dark = preferences.theme === 'dark';
      theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      label.textContent = dark ? 'Light mode' : 'Dark mode';
      textSize.value = preferences.textSize;
      font.value = preferences.font;
      colorBlind.checked = preferences.colorBlind;
    }

    // Save changes and update the page.
    function update(changes) {
      preferences = { ...preferences, ...changes };
      apply();
      syncControls();
      try { window.localStorage.setItem(key, JSON.stringify(preferences)); } catch { /* Keep working for this page. */ }
    }

    // Handle the theme and accessibility controls.
    theme.addEventListener('click', () => update({ theme: preferences.theme === 'dark' ? 'light' : 'dark' }));
    textSize.addEventListener('change', () => update({ textSize: textSize.value }));
    font.addEventListener('change', () => update({ font: font.value }));
    colorBlind.addEventListener('change', () => update({ colorBlind: colorBlind.checked }));
    open.addEventListener('click', () => {
      if (!dialog.open) dialog.showModal();
    });
    byId('tally-accessibility-close').addEventListener('click', () => dialog.close());
    byId('tally-accessibility-done').addEventListener('click', () => dialog.close());
    // Return focus when the dialog closes.
    dialog.addEventListener('close', () => open.focus());
    // Reset accessibility without changing the theme.
    byId('tally-preferences-reset').addEventListener('click', () => update({
      textSize: defaults.textSize,
      font: defaults.font,
      colorBlind: defaults.colorBlind,
    }));
    // Sync settings across open tabs.
    window.addEventListener('storage', (event) => {
      if (event.key !== key && event.key !== null) return;
      preferences = readPreferences(event.newValue);
      apply();
      syncControls();
    });
    syncControls();
    controls.hidden = false;
  });
})();
