# Plan razvoja

*Poslednja izmena: 6. 12. 2026. Ažurira se kad se korak završi ili promeni redosled.*

Ovo je plan **razvoja igre**. Poslovni koraci (firma, cene, nalozi, kampanje) su u [business/plan.md](business/plan.md). Oznake koraka ovde prate tamošnje korake.

## Urađeno
- Igra za dva igrača na jednom telefonu: pravila, pritisni-i-drži, prevlačenje, okretanje gomile, TAČ (automatski i ručni).
- Tajmer poteza sa zlatnom svetlošću za igrača na potezu i pauzom posle tri uzastopna isteka vremena.
- 9 jezika (srpski latinica i ćirilica, engleski, nemački, francuski, španski, italijanski, poljski, norveški).
- Sintetizovani zvuci, vibracija (Android), bez zumiranja na iPhone-u.
- Demonstracija za početnike „Kako se igra“.
- PWA: instalacija na početni ekran, rad bez interneta.
- Igra na laptopu: dva igrača ispred jednog ekrana, sto okrenut za 90°, igra se tasterima (levi A, S, D, F, Q; desni H, J, K, L, P), karta se uvek prvo uzme u ruku.

## Sledeće

### 1. Sistem tema *(čeka dizajn vlasnika)*
- Tema = paleta stola, izgled lica karata, poleđina, (kasnije) set zvukova.
- Svaka tema ima oznaku besplatno ili Pro; zaključavanje se za sada samo priprema, a uključuje tek uz naplatu.
- Karte kao slike (SVG/PNG u `cards/`), da vlasnik može da ubaci svoj dizajn bez diranja koda.
- Izbor teme u meniju, pamti se.
- Kasnije: sopstveni dizajn igrača (vidi ga samo on).

### 2. Jedan igrač po ekranu i igra protiv računara
- Novi raspored: tvoje karte dole, protivnik gore, sve okrenuto ka tebi (isti raspored treba i online).
- Rad na tabletu, širokom ekranu i mišem.
- Računar: lak nivo (spor, ponekad previdi potez) besplatno, težak nivo Pro.
- Osnovna statistika partija (detaljna je Pro).

### 3. Aplikacije u prodavnicama *(posebna sesija, grana sa `ios/` i `android/`)*
- Pakovanje preko Capacitor-a, ikonice, početni ekran, haptika i na iPhone-u.
- Kupovina Pro-a u aplikaciji i „Vrati kupovine“.
- Reklame (AdMob) samo između partija, saglasnost za reklame, porodični režim.
- Analitika i izveštaji o rušenju, uz saglasnost.

### 4. Online privatne sobe *(posebna sesija, `server/`)*
- Soba preko linka, server je sudija (isti `engine.js`), zatvorene karte se ne šalju telefonu.
- Tolerancija na kašnjenje za TAČ, povratak posle prekida veze, kraj partije ako igrač nestane.

### 5. Kasnije
- Traženje protivnika, nalozi, rang lista.
- Paketi tema, novi jezici (švedski, danski).

## Šta ne smeš zaboraviti

### Pre lansiranja
- [ ] Nalozi programera: Apple (99 USD godišnje), Google (25 USD jednom).
- [ ] Google za nove lične naloge traži zatvoreno testiranje sa testerima tokom 14 dana pre objave.
- [ ] Politika privatnosti i uslovi korišćenja na javnoj stranici.
- [ ] Rejting za uzrast, upitnici o podacima (App Privacy, Data safety).
- [ ] Testiranje na pravim uređajima: stari Android, mali iPhone, tablet.
- [ ] Ključevi za potpisivanje aplikacije na sigurnom mestu, sa rezervnom kopijom, **nikad u repou**. Izgubljen Android ključ = izgubljena aplikacija.

### Pri lansiranju
- [ ] Analitika koja poštuje privatnost (koliko igra, koliko se vraća, gde odustaje).
- [ ] Izveštaji o rušenju.
- [ ] Kanal za utiske igrača (email ili forma) i odgovaranje na recenzije.
- [ ] Rad na granama: `main` ide igračima tek posle provere.

### Održavanje
- [ ] Brojevi verzija i spisak izmena za svako izdanje.
- [ ] Godišnje ažuriranje za nove verzije iOS-a i Android-a (Google sakriva aplikacije koje ne prate novi nivo Android API-ja).
- [ ] Obnova Apple naloga svake godine.

### Usavršavanje
- [ ] Odluke na osnovu podataka: koje teme se kupuju, gde ljudi odustaju u demonstraciji, koliko partija igraju, koliko često reklame smetaju.
