# Tač / Touch – uputstvo za rad na projektu

Tač (na stranim jezicima **Touch**) je igra kartama za dva igrača na jednom telefonu: telefon leži na stolu između igrača, svaki ima svoje gomile na svom kraju ekrana. Igra je web aplikacija koja se instalira na telefon (PWA), objavljena na GitHub Pages: https://brother-dule.github.io/touch-card-game/

- Pravila igre, podešavanja i struktura koda: [README.md](README.md). README je izvor istine za pravila; testovi u `tests/engine.test.js` ih proveravaju.
- Plan razvoja i spisak za lansiranje: [ROADMAP.md](ROADMAP.md).
- Poslovni plan (naplata, porezi, marketing, odluke vlasnika): [business/plan.md](business/plan.md).

## Komunikacija
- Vlasnik piše na srpskom. Odgovaraj na srpskom, latinicom, jednostavno i bez žargona.
- Vlasnik je u Norveškoj, sam dizajnira teme i sam vodi reklamne kampanje.

## Sesije
Projekat se vodi u više Claude Code sesija:
- **Razvoj igre**: pravila, izgled, teme, igra protiv računara. Ovde se piše kod igre.
- **Komercijalizacija**: naplata, porezi, prodavnice, marketing. Radi samo u `business/`, ne dira kod igre.
- Kasnije i posebne sesije za **objavljivanje u prodavnicama** (Capacitor, `ios/`, `android/`) i za **online server** (`server/`), svaka na svojoj grani.

Pravila:
- Dve sesije nikad ne menjaju iste fajlove istovremeno.
- Odluke koje važe za sve upisuju se u fajlove u repou (ovaj fajl, ROADMAP.md, dnevnik odluka u business/plan.md), jer sesije ne vide razgovore jedna drugoj.

## Kako je kod napravljen
- Čist HTML/CSS/JS sa ES modulima, **bez build koraka i bez npm zavisnosti**. Spoljne biblioteke se ne dodaju bez dogovora.
- `js/engine.js` je **čista logika bez DOM-a**: `apply(state, action) → { state, events }`, stanje se ne menja na mestu. Mora tako da ostane, jer isti engine kasnije radi na online serveru.
- UI (`js/ui.js`) ne odlučuje o pravilima, nego pita engine. Sve akcije idu kroz `act()` u `js/main.js`.
- Sav tekst koji igrač vidi ide kroz `t('ključ')` iz `js/i18n.js`. Novi ključ se dodaje u **svih 8 jezika** (sr, en, de, fr, es, it, pl, nb). Ćirilica se pravi automatski iz `sr`.
- Zvuci se sintetizuju u `js/audio.js` (Web Audio), bez audio fajlova.
- Demonstracija za početnike (`js/demo.js`) igra kroz pravi engine. Kad se promene pravila, proveri i scenarij `DEMO_STEPS`, jer test proverava da je validan.
- `sw.js`: kad dodaješ novi fajl, dodaj ga u `FILES` i povećaj broj u `CACHE`.

## Dogovori o proizvodu koji utiču na kod
- Igra se ne ograničava dnevno; reklame (kasnije, samo u aplikaciji iz prodavnica) idu samo između partija, nikad tokom partije.
- Izgled se pravi kao **sistem tema** (paleta stola i karata, poleđina, zvuci), a svaka tema ima oznaku besplatno ili Pro. Teme dizajnira vlasnik.
- Sopstveni dizajn igrača online vidi samo on, a protivnik vidi običan dizajn.
- Osnovni efekti koji pomažu da se igra razume (TAČ zvuk i animacija) ostaju besplatni.
- Web verzija ne može da zaštiti plaćeni sadržaj; prava naplata ide kroz prodavnice (ili server sa nalozima).

## Provera rada
- Lokalni server: `python3 -m http.server 8765` (u desktop aplikaciji preview konfiguracija `tac` iz `.claude/launch.json`). Igra je na http://localhost:8765, a testovi na http://localhost:8765/tests/.
- Na razvojnom računaru **nema Node-a**: testovi se pokreću u pregledaču.
- Izmene pravila uvek prate testovi u `tests/engine.test.js`.
- `?debug` u adresi daje `window.__tac` (`state` za čitanje i postavljanje, `act`) za proveru u pregledaču.
- Ako je panel pregledača sakriven, animacije (`requestAnimationFrame`) stoje i tajmer se ne pomera. Snimak ekrana menja vidljivost stranice, pa prekida demonstraciju i otvara meni.
- Pregledač zna da drži stari CSS/JS u kešu; pri sumnji učitaj fajl ponovo sa `?v=...`.
- Pri testiranju ne menjaj trajno podešavanja vlasnika u `localStorage` (`tac-settings`), a ako ih menjaš, vrati ih.

## Git
- Commit poruke su na srpskom: kratak naslov, pa telo sa spiskom izmena.
- Commit samo kad vlasnik to traži ili kad je to dogovoreni deo zadatka.
- **Push radi vlasnik iz svog terminala** (ovaj računar nema GitHub pristup). Nikad ne pokreći petlje koje čekaju ili proveravaju objavu.
- `main` se odmah objavljuje na GitHub Pages. Kad igra dobije prave igrače, svaka promena ide preko posebne grane.
- **Repo je javan.** Ne commituj poverljive stvari (ključeve, lozinke, ključeve za potpisivanje aplikacije, poslovne podatke koje vlasnik ne želi javno).
