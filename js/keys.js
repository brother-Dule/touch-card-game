// Igra na laptopu: dva igrača ispred jednog ekrana, svaki ima svoje tastere (KEYS u ui.js).
// Tastatura šalje iste akcije kao dodir, pa pravila i dalje odlučuje samo engine.
//
// Drži A/L: karta se okreće sa zatvorene i drži se „u ruci“. S/D (K/J) je stavlja na sredinu
// ili na protivnikovu gomilu. Pušten A/L bez toga = karta pada na igračevu otvorenu gomilu.
// S/D (K/J) bez držanja A/L igra kartu sa vrha otvorene gomile.
// A/L kad je zatvorena prazna okreće celu otvorenu gomilu (ili je „Dalje“ za poslednju kartu).
import { KEYS } from './ui.js';

// e.code = fizički taster, isti na engleskom, norveškom, srpskom… rasporedu
const CODES = {};
KEYS.forEach((k, player) => {
  for (const [what, letter] of Object.entries(k)) CODES[`Key${letter}`] = { player, what };
});

const KEY_SPEED = 0.8; // „brzina ruke“ za zvuk spuštene karte (kao srednje brz pokret prsta)

/**
 * enabled() – da li se trenutno igra tastaturom (režim uključen, meni zatvoren, nema demonstracije)
 * getState() – trenutno stanje partije; act(action) – ista ulazna tačka kao za dodir
 */
export function initKeys({ enabled, getState, act, ui }) {
  const held = (p) => {
    const h = ui.getHold();
    return h?.keys && h.player === p ? h : null;
  };

  window.addEventListener('keydown', (e) => {
    const key = CODES[e.code];
    if (!key || e.metaKey || e.ctrlKey || e.altKey || !enabled()) return;
    e.preventDefault();
    if (e.repeat) return; // taster koji se drži ne ponavlja potez
    const { player: p, what } = key;
    const s = getState();
    if (!s || s.winner !== null) return;

    // ručni TAČ: kao dugme TAČ! – može i kad igrač nije na potezu
    if (what === 'touch') {
      if (!s.autoTouch) act({ type: 'CALL_TOUCH', player: p });
      return;
    }
    if (s.current !== p || ui.dragging()) return; // tasteri igrača koji čeka ne rade ništa

    if (what === 'flip') {
      if (s.flipped) return; // karta je već u ruci
      const pl = s.players[p];
      if (!pl.closed.length) {
        if (pl.open.length) act({ type: 'RECYCLE', player: p });
        return;
      }
      if (!act({ type: 'FLIP', player: p })) return;
      const now = getState();
      // TAČ pri okretanju: karta se nije ni okrenula
      if (now.flipped && now.current === p) {
        ui.setHold({ player: p, hot: true, keys: true });
        ui.render(now);
      }
      return;
    }

    // what = 'center' | 'opp'
    const from = held(p) && s.flipped ? 'flipped' : 'open';
    act({ type: 'PLAY', player: p, from, to: what, speed: KEY_SPEED });
  });

  window.addEventListener('keyup', (e) => {
    const key = CODES[e.code];
    if (!key || key.what !== 'flip' || !enabled()) return;
    const p = key.player;
    const s = getState();
    // karta koja je još u ruci pada na igračevu otvorenu gomilu i red prelazi
    if (s && held(p) && s.flipped && s.current === p) {
      act({ type: 'PLAY', player: p, from: 'flipped', to: 'own', speed: KEY_SPEED });
    }
  });
}
