// Igra na laptopu: dva igrača ispred jednog ekrana, svaki ima svoje tastere (KEYS u ui.js).
// Tastatura šalje iste akcije kao dodir, pa pravila i dalje odlučuje samo engine.
//
// Kao i prstom, karta se uvek prvo uzme u ruku, pa se spusti:
// drži A (desni H): okreće se karta sa zatvorene gomile; pušten taster = karta pada na svoju otvorenu.
// drži S (desni J): uzima se karta sa vrha otvorene gomile; pušten taster = karta se vraća.
// Dok je karta u ruci: D (K) je stavlja na sredinu, F (L) na protivnikovu gomilu.
// A (H) kad je zatvorena prazna okreće celu otvorenu gomilu (ili je „Dalje“ za poslednju kartu).
import { KEYS } from './ui.js';
import * as sfx from './audio.js';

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
  /** Karta koju igrač drži tastaturom: { player, hot, keys, id? } ili null. */
  const held = (p) => {
    const h = ui.getHold();
    return h?.keys && h.player === p ? h : null;
  };
  const setHold = (h) => {
    ui.setHold(h);
    ui.render(getState());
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
    const h = held(p);
    const pl = s.players[p];

    if (what === 'flip') {
      if (h || s.flipped) return; // u ruci je već jedna karta
      if (!pl.closed.length) {
        if (pl.open.length) act({ type: 'RECYCLE', player: p });
        return;
      }
      if (!act({ type: 'FLIP', player: p })) return;
      const now = getState();
      // TAČ pri okretanju: karta se nije ni okrenula
      if (now.flipped && now.current === p) setHold({ player: p, hot: true, keys: true });
      return;
    }

    if (what === 'open') {
      if (h || s.flipped || !pl.open.length) return;
      sfx.pickup();
      setHold({ player: p, hot: false, keys: true, id: pl.open[pl.open.length - 1].id });
      return;
    }

    // what = 'center' | 'opp': spušta kartu koja je u ruci; bez karte u ruci ne radi ništa
    if (!h) return;
    if (h.hot) {
      if (s.flipped) act({ type: 'PLAY', player: p, from: 'flipped', to: what, speed: KEY_SPEED });
      return;
    }
    // karta sa otvorene: odigrana ili (nemoguć potez) vraćena na gomilu – ruka je prazna
    act({ type: 'PLAY', player: p, from: 'open', to: what, speed: KEY_SPEED });
    if (held(p)) setHold(null);
  });

  window.addEventListener('keyup', (e) => {
    const key = CODES[e.code];
    if (!key) return;
    const { player: p, what } = key;
    const h = held(p);
    if (!h) return;
    // karta sa otvorene se vraća i kad je u međuvremenu otvoren meni – ne sme da ostane „u ruci“
    if (!enabled()) {
      if (what === 'open' && !h.hot) setHold(null);
      return;
    }
    const s = getState();
    // okrenuta karta koja je još u ruci pada na igračevu otvorenu gomilu i red prelazi
    if (what === 'flip' && h.hot) {
      if (s?.flipped && s.current === p) act({ type: 'PLAY', player: p, from: 'flipped', to: 'own', speed: KEY_SPEED });
    }
    // karta sa otvorene se vraća na gomilu
    else if (what === 'open' && !h.hot) setHold(null);
  });
}
