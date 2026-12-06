# Tač (Touch) – igra kartama za dva igrača

Igra kartama za dva igrača na jednom ekranu. Na telefonu: telefon se stavi na sto između igrača, a svaki igrač ima svoje gomile na svom kraju ekrana. Na laptopu: igrači sede jedan pored drugog i igraju tasterima (vidi [Igra na laptopu](#igra-na-laptopu-tastatura)).

## Pravila igre
- **Cilj:** pobeđuje igrač koji se prvi reši svih svojih karata.
- **Početak:** svaki igrač dobija 26 karata u **zatvorenoj** gomili, licem nadole. Karte koje ne može da odigra slaže na svoju **otvorenu** gomilu, između zatvorene gomile i sredine stola. Partiju počinje nasumično izabran igrač.
- **Sredina:** karte se ređaju rastuće: A, 2, 3 … K, pa ponovo A. Znak nije bitan. Prva karta na sredini mora biti kec.
- **Protivnikova gomila:** na protivnikovu otvorenu gomilu stavlja se karta za jedan veća ili manja od karte na vrhu (na 6 ide 5 ili 7, na A ide K ili 2). Na praznu protivnikovu gomilu ne može ništa da se stavi. Ovo je dozvoljeno od prvog poteza, i dok na sredini još nema nijedne karte.
- **Sredina ima prednost:** karta koja može da ide i na sredinu i na protivnikovu gomilu mora da ide na sredinu. Ako je igrač stavi na protivnikovu gomilu, to je TAČ. Isto važi za keca dok je sredina prazna.
- **Tok poteza:** igrač prvo igra kartu sa vrha svoje otvorene gomile, ako je to moguće. Ako nije, pritisne i drži svoju zatvorenu gomilu: karta se okreće pod prstom i igrač je prevlači na sredinu ili na protivnikovu gomilu. Posle svake odigrane karte igrač nastavlja, sve dok ima poteza.
- **Kraj poteza:** kad okrenuta karta nema gde da ide, igrač je pusti bilo gde i ona pada na njegovu otvorenu gomilu. Tada je red na protivniku.
- **TAČ!** Igrač koji propusti potez dobija kaznenu kartu sa dna protivnikove zatvorene gomile i stavlja je na dno svoje. Potez je propušten kada je karta sa vrha otvorene gomile, ili karta koju igrač drži, mogla da ide na sredinu ili na protivnikovu gomilu, a igrač je umesto toga okrenuo novu kartu, spustio okrenutu kartu na svoju gomilu, okrenuo celu gomilu ili je pustio da mu istekne vreme. Igra ne pokazuje gde karta može da ide: igrač to mora sam da primeti.
- **Nemoguć potez nije TAČ:** karta spuštena tamo gde ne ide se ne kažnjava. Karta sa otvorene gomile se vraća na svoje mesto. Okrenuta karta pada na igračevu otvorenu gomilu i red prelazi na protivnika. Izuzetak: ako je okrenuta karta mogla da ide na neko drugo mesto, to je propušten potez i TAČ.
- **Okretanje gomile:** kad se zatvorena gomila potroši, a karta sa vrha otvorene nema gde da ide, igrač prevlači celu otvorenu gomilu na mesto zatvorene ili pritisne dugme **Okreni gomilu**. Gomila se okreće licem nadole, bez mešanja, i igrač nastavlja potez. Ako je na otvorenoj gomili ostala samo jedna karta, ona se ne okreće: igrač je samo dodirne ili pritisne **Dalje**, i red prelazi na protivnika.
- **Vremensko ograničenje** *(samo kad je uključeno)*: igrač ima 3, 5, 8 ili 10 sekundi, a svetlost sa njegove ivice ekrana se povlači kako vreme ističe. Vreme počinje da teče tek posle prvog poteza u partiji. Vraća se na početak samo kad igrač stavi kartu na sredinu ili na protivnikovu gomilu, i kad red pređe na protivnika. Kad vreme istekne, sledeća karta iz zatvorene gomile ide na igračevu otvorenu gomilu i red prelazi na protivnika. Ako je igrač imao potez, dobija i TAČ. Posle tri isteka vremena zaredom igra se pauzira.
- **Automatski TAČ** *(kad je uključen)*: igra sama primećuje propušten potez i odmah daje kaznenu kartu. Red tada prelazi na protivnika.
- **Ručni TAČ** *(kad je automatski TAČ isključen)*: igra ne kažnjava sama. Svaki igrač ima dugme **TAČ!** na svom kraju ekrana. Kad protivnik propusti potez, igrač pritiska TAČ!, i to dok protivnik još igra ili pre nego što sam odigra svoj prvi potez posle njega. Prekršilac tada dobija kaznenu kartu, a ako je bio na potezu, red prelazi na drugog igrača. Isti prekršaj se prijavljuje samo jednom, a pritisak kada prekršaja nema ne radi ništa. Istek vremena se i u ovom modu kažnjava automatski.

## Kako se igra (demonstracija)
U meniju dugme **Kako se igra** pokreće kratku animiranu partiju (oko minut) na pravom stolu: prst (na laptopu pritisnuti tasteri) pokazuje kako se okreće i prevlači karta, šta biva kad karta nema gde, kako se igra na protivnikovu gomilu i kako izgleda TAČ. Svi potezi idu kroz pravi engine, uz kratka objašnjenja. Dugme ✕ prekida demonstraciju u svakom trenutku; tekuća partija i podešavanja ostaju netaknuti.

## Igra na laptopu (tastatura)
Dva igrača sede jedan pored drugog ispred istog ekrana. Sto je okrenut za 90°: igrač #1 ima gomile levo, a igrač #2 desno. Karte i tekst su uspravni za oba igrača. Ispod gomila svakog igrača piše koji taster šta radi.

| | Levi igrač | Desni igrač |
|---|---|---|
| Drži: okreni kartu sa zatvorene gomile | A | H |
| Drži: uzmi kartu sa vrha otvorene gomile | S | J |
| Spusti kartu na sredinu | D | K |
| Spusti kartu na protivnikovu gomilu | F | L |
| Ručni TAČ | Q | P |

- Kao i prstom, karta se uvek prvo uzme u ruku. Karta u ruci je podignuta iznad svoje gomile, a D i F (K i L) je spuštaju. Bez karte u ruci D i F ne rade ništa.
- Kad igrač pusti A (H), okrenuta karta pada na njegovu otvorenu gomilu i red prelazi na protivnika. Kad pusti S (J), karta sa otvorene se vraća na mesto.
- Za sledeću kartu taster se pusti i pritisne ponovo. U ruci je uvek najviše jedna karta.
- Kad je zatvorena gomila prazna, A (H) okreće otvorenu gomilu, ili je „Dalje“ ako je ostala jedna karta.
- Tasteri igrača koji nije na potezu ne rade ništa, osim ručnog TAČ-a. Važe fizički tasteri, pa raspored tastature (engleski, norveški, srpski…) nije bitan.
- Na računaru bez ekrana na dodir režim se uključi sam. U meniju se menja prekidačem **Igra na tastaturi**. I demonstracija „Kako se igra“ je tada na stolu za laptop: umesto prsta se vide pritisnuti tasteri. Uvod u meniju takođe kaže da igrači sede jedan pored drugog ispred ekrana.

## Podešavanja
- **Zvuk**: uključen/isključen. Zvuci karata (podizanje, spuštanje, okretanje, okretanje cele gomile, mešanje na početku), udarac dlanom za TAČ, zvonce kad istekne vreme, kucanje sata u poslednje 3 sekunde i fanfara za pobedu. Svi zvuci se sintetizuju u kodu (Web Audio), bez audio fajlova.
- **Vremensko ograničenje**: uključeno/isključeno, a vreme za potez je 3, 5, 8 ili 10 s. Gradijent kreće od ivice ekrana igrača na potezu ka protivniku i povlači se kako vreme ističe, menjajući boju od zelene preko žute do crvene. Svako mora da igra: kad vreme istekne, sledeća karta iz zatvorene gomile ide na igračevu otvorenu (aplikacija je nikad ne igra u njegovu korist) i red prelazi na protivnika. Ako je igrač imao potez, dobija i TAČ. Vreme se vraća na početak samo kad igrač stavi kartu na sredinu ili na protivnika, i kad red pređe na drugog igrača. Vreme počinje da teče tek posle prvog poteza u partiji. Ako vreme istekne tri puta zaredom bez ijednog poteza, igra se pauzira i otvara se meni.
- **Automatski TAČ**: kad je isključen, aplikacija ne prijavljuje prekršaj sama. Svaki igrač ima dugme **TAČ!** na svom kraju ekrana, uvek aktivno. Pritisak kažnjava samo protivnika, i to samo ako je napravio prekršaj koji još nije prijavljen: tokom njegovog poteza ili dok ti ne odigraš svoj prvi potez posle njega. Isti prekršaj se prijavljuje samo jednom, a pritisak bez prekršaja ne radi ništa.

## Jezici
Igra je na srpskom (latinica i ćirilica), engleskom, nemačkom, francuskom, španskom, italijanskom, poljskom i norveškom. Jezik se bira u meniju, a prvi put se uzima jezik telefona. Prevodi su u `js/i18n.js`: novi jezik se dodaje kao još jedan objekat sa istim ključevima kao `sr`. Ćirilica se pravi automatski iz latinice.

## Pokretanje lokalno
```bash
python3 -m http.server 8765
```
Zatim otvori http://localhost:8765. Testovi logike su na http://localhost:8765/tests/.

## Objavljivanje na GitHub Pages
1. Napravi repozitorijum na GitHub-u i pošalji ove fajlove na `main` granu.
2. Na GitHub-u otvori **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`.
3. Posle minut-dva igra je na `https://<korisnik>.github.io/<repo>/`. Otvori link na telefonu i izaberi **Dodaj na početni ekran** da se igra pokreće preko celog ekrana.

## Struktura
- `js/engine.js`: pravila igre, bez DOM-a (spremno za online verziju)
- `js/ui.js`: prikaz stola, dodir i prevlačenje karata
- `js/timer.js`: tajmer poteza
- `js/audio.js`: zvučni efekti
- `js/main.js`: povezuje delove, meni i podešavanja
- `js/i18n.js`: prevodi
- `js/demo.js`: demonstracija za početnike (scenarij i animacija)
- `js/keys.js`: igra na laptopu, tasteri za dva igrača
- `tests/`: testovi pravila (u pregledaču ili sa `node tests/engine.test.js`)
