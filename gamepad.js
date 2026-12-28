// Xbox / W3C standard mapping. Standalone copy for this GitHub Pages site.
window.createIslandPads = function (game) {
  'use strict';
  const hint = document.getElementById('pad-info'), offline = hint.textContent;
  const slots = [null, null];
  let ids = '', previous = [], selected, root, held = 0, repeatAt = 0;
  const stick = (x = 0, y = 0) => {
    const r = Math.hypot(x, y);
    const scale = r > .2 ? Math.min(1, (r - .2) / .8) / r : 0;
    return [x * scale, y * scale];
  };
  function mark(el) {
    selected?.removeAttribute('data-pad-focus');
    selected = el;
    if (!el) return;
    el.setAttribute('data-pad-focus', '');
    el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function choices() {
    return [...root.querySelectorAll('button,summary,input[type=checkbox],[tabindex="0"]')]
      .filter(el => !el.disabled && !el.matches('#btn-reset,#newBtn,#sReset,#s-reset,#s-yes,.slot:not(.filled)') && el.getClientRects().length);
  }
  // Choose a neighbour in screen space. LB/RB also traverse long or irregular menus in DOM order.
  function navigate(dir) {
    const list = choices();
    if (!list.length) return;
    if (Math.abs(dir) === 3) return mark(list[(list.indexOf(selected) + Math.sign(dir) + list.length) % list.length]);
    const center = el => { const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; };
    const [x, y] = center(selected);
    let best, min = Infinity;
    for (const el of list) {
      const [u, v] = center(el), horiz = Math.abs(dir) === 1;
      const along = (horiz ? u - x : v - y) * Math.sign(dir);
      const across = Math.abs(horiz ? v - y : u - x);
      // The tablet settings button sits under the two title actions.
      if (root.id === 'title' && horiz && across > 12) continue;
      if (along > 2 && along + across * 3 < min) { best = el; min = along + across * 3; }
    }
    if (best) mark(best);
  }
  function menuInput(pads, dt) {
    // Shared controls: overlapping presses on two pads count as a single press.
    const pressed = i => pads.some(p => p.tap(i)) && !pads.some(p => p.wasDown(i));
    if (pressed(1)) { held = null; game.back(); return; }
    if (!root) return; // With input locked, allow Back but not a second answer.
    if (!selected || !root.contains(selected) || selected.disabled || selected.closest('[hidden]')) {
      const list = choices();
      mark(list.find(el => el.matches(game.primary)) || list.find(el => el.closest('.mbody')) || list[0]);
      held = null;
    }
    if (pressed(0) && selected) {
      held = null;
      if (game.canConfirm?.() === false) return;
      if (selected.click) selected.click();
      else selected.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      return;
    }
    if (!selected) return;
    const scroll = pads.find(p => p.ry)?.ry;
    if (scroll) (root.querySelector('.mbody') || root).scrollTop += scroll * dt * 540;
    const p = pads.find(p => Math.max(Math.abs(p.x), Math.abs(p.y)) > .48);
    const dir = pressed(4) ? -3 : pressed(5) ? 3 : !p ? 0 : Math.abs(p.x) > Math.abs(p.y) ? Math.sign(p.x) : Math.sign(p.y) * 2;
    // Walking into a conversation with the stick held must not change the first choice.
    if (held === null && dir) return;
    const now = performance.now();
    if (dir && (dir !== held || now >= repeatAt)) {
      navigate(dir);
      repeatAt = now + (dir !== held ? 360 : 145);
    }
    held = dir;
  }
  function release() { previous = []; slots.fill(null); held = null; mark(null); }
  window.addEventListener('blur', release);
  let blocked = false;
  function poll(dt) {
    slots.fill(null);
    if (blocked || !navigator.getGamepads) return;
    if (document.hidden || !document.hasFocus()) { if (previous.length) release(); return; }
    let devices;
    try { devices = Array.from(navigator.getGamepads()).filter(p => p?.connected && p.mapping === 'standard').slice(0, 2); }
    catch { blocked = true; devices = []; } // The embedding page can deny access.
    const duo = game.duo();
    const nextIds = devices.map(p => p.index).join(',') + (devices.length && duo ? ':duo' : '');
    if (ids !== nextIds) {
      ids = nextIds; release();
      hint.textContent = devices.length ? `手柄 × ${devices.length} · 方向键选择 · A 确认 / 跳 · B 返回 · X 互动 · RT 跑 · Y 集合` : offline;
      game.changed(devices.length);
    }
    if (!devices.length) return;
    if (!duo) devices.length = 1;
    // Snapshot button values, not Gamepad objects: browsers can mutate those in place.
    const pads = devices.map((device, i) => {
      const buttons = device.buttons.map(b => b.pressed || b.value > .5);
      const old = previous[i] || buttons; previous[i] = buttons;
      const [x, y] = stick(device.axes[0], device.axes[1]);
      const [rx, ry] = stick(device.axes[2], device.axes[3]);
      const id = duo && devices.length === 1 ? 1 : i;
      return { id, x: (buttons[15] - buttons[14]) || x, y: (buttons[13] - buttons[12]) || y,
        rx, ry, run: buttons[7], tap: n => buttons[n] && !old[n], wasDown: n => old[n] };
    });
    if (window.worldMapPads?.(pads,dt)) { mark(null); root = undefined; held = null; return; }
    if (window.islandTablet?.active) {
      if (pads.some(p => p.tap(1)) && !pads.some(p => p.wasDown(1))) window.islandTablet.close();
      mark(null); root = undefined; held = null; return;
    }
    if (window.islandPlay?.handlePads(pads, dt)) { mark(null); root = undefined; held = null; return; }
    if (window.chapterAtlas?.handlePads(pads,dt)) { mark(null); root = undefined; held = null; return; }
    const panel = game.panel(); // null: exploring; undefined: locked / cutscene
    if (panel !== root) { mark(null); root = panel; held = null; }
    if (panel !== null) return menuInput(pads, dt);
    const camera = pads.find(p => p.rx || p.ry);
    if (camera) game.look(camera.rx * dt, camera.ry * dt);
    for (const p of pads) {
      slots[p.id] = p;
      game.play(p);
      if (game.panel() !== null) { slots.fill(null); break; }
    }
  }
  return { slots, poll };
};
