import { enhancements } from '../../__ntgds__';

/**
 * Quick Exit - client-side behaviour.
 *
 * The browser gives websites no API to delete or block access to entries
 * already in the user's history. What this script does instead:
 *  1. On activation, replace() the current entry with the exit URL, so the
 *     exit itself never becomes a "back"-able page.
 *  2. Push a decoy history entry on load, and redirect to the exit URL on
 *     any popstate (Back/Forward). This steers renewed Back/Forward
 *     presses toward the neutral destination instead of returning to the
 *     page that hosted this banner - it does not erase browser history.
 *  3. Injects to target (element) at position
 *     defaults to inject after `[data-component="global-alerts"]`
 *     otherwise as overwritten by env 
 *     if target not found then to the top of body
 */

enhancements.set('quick-exit', () => {
  removeEvents();
  const quickExits = document.querySelectorAll('[data-component="quick-exit"]');
  if (!quickExits.length) return;
  addEvents();

  for (const quickExit of quickExits) {
    setupExit(quickExit);
    
    const [position, ...target] = quickExit?.dataset?.inject?.split(',') ?? ['',''];
      
    const injectionTarget = quickExit.closest(target.join(',')) ?? document.body;
    
    injectionTarget.insertAdjacentElement(
      injectionTarget === document.body && ['afterbegin', 'beforeend'].includes(position) 
      ? position 
      : 'afterbegin',
      quickExit
    );
  }
});

const exitURLS = new Map();
const destroy = Symbol();

function setupExit(quickExit) {
  quickExit.classList.add('enhanced');
  const button = quickExit.querySelector('[data-quick-exit-url]');
  if (exitURLS.has(button)) return;
  exitURLS.set(button, button?.dataset?.quickExitUrl ?? destroy);
}

function exit(e) {
  const button = e.target.closest('[data-component="quick-exit"] [data-quick-exit-url]');
  if (!button) return;

  const url = exitURLS.get(button);
  if (url === destroy) {
    // destroy the dom
    document.body.innerHTML = '<h2>NOT FOUND</h2>';
  } else {
    window.location.replace(url);
  }
}

function pushDecoyState() {
  try {
    window.history.pushState(null, '', window.location.href);
  } catch (err) {
    /* History API unavailable; click-to-exit still works without the Back/Forward guard. */
  }
}

function addEvents() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pushDecoyState);
  } else {
    pushDecoyState();
  }
  document.addEventListener('click', exit);
}

function removeEvents() {
  document.removeEventListener('DOMContentLoaded', pushDecoyState);
  document.removeEventListener('click', exit);
}