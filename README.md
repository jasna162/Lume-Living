# LUMÉ Living – spletna trgovina s pohištvom

## 1. Ime aplikacije in kratek opis
**LUMÉ Living** je prototip spletne trgovine s pohištvom in dodatki za dom. Uporabnikom omogoča pregled kolekcije, iskanje izdelkov prek filtrov, ogled informacij o podjetju ter pripravo povpraševanja za osebno svetovanje.

## 2. Problem, ki ga aplikacija rešuje
Kupci želijo na enem mestu pregledati pohištvo, primerjati izdelke in dobiti navdih za opremo doma. Aplikacija združuje katalog izdelkov, informativne vsebine in kontaktne možnosti.

## 3. Ciljna skupina
- posamezniki in družine, ki opremljajo ali prenavljajo dom;
- kupci, ki iščejo sodobno, brezčasno pohištvo;
- uporabniki, ki želijo osebno pomoč pri izbiri izdelkov.

## 4. Načrtovane funkcionalnosti
- pregled ponudbe in kategorij;
- filtriranje izdelkov po kategoriji, ceni, barvi in materialu;
- razvrščanje izdelkov po ceni in novosti;
- seznam priljubljenih izdelkov;
- košarica in pregled naročila;
- obrazec za osebno svetovanje in kontakt;
- prijava in registracija uporabnika (vizualni osnutek);
- administracijski pregled izdelkov, naročil in strank (vizualni osnutek).

## 5. Uporabniške vloge in pravice
| Vloga | Predvidene pravice |
|---|---|
| Obiskovalec | ogled strani, kataloga in informacij, pošiljanje povpraševanja |
| Registrirani uporabnik | priljubljeni izdelki, košarica, pregled naročil in urejanje profila |
| Administrator | upravljanje izdelkov, pregled naročil in strank |

Prijava in avtorizacija v tej vaji nista povezani s strežnikom; vlogi sta načrtovani za nadaljnji razvoj.

## 6. Osnovni načrt podatkovnega modela
- **Uporabnik** (id, ime, priimek, e-pošta, geslo_hash, vloga)
- **Izdelek** (id, ime, opis, cena, kategorija_id, barva, material, slika, zaloga)
- **Kategorija** (id, naziv, opis)
- **PriljubljeniIzdelek** (uporabnik_id, izdelek_id)
- **Košarica** (id, uporabnik_id, datum_ustvarjanja)
- **PostavkaKošarice** (košarica_id, izdelek_id, količina)
- **Naročilo** (id, uporabnik_id, datum, status, skupni_znesek)
- **PostavkaNaročila** (naročilo_id, izdelek_id, količina, cena_ob_nakupu)
- **Povpraševanje** (id, ime, e-pošta, prostor, proračun, sporočilo)

Povezave: uporabnik ima lahko več naročil in eno košarico; košarica in naročilo vsebujeta več postavk; izdelek pripada eni kategoriji; uporabnik in izdelek sta povezana prek seznama priljubljenih.

## 7. Angular komponente
| Komponenta | Namen |
|---|---|
| App | korenska postavitev in usmerjanje |
| Header | glava in glavna navigacija |
| Footer | noga strani in dodatne povezave |
| Home | domača stran in predstavitev ponudbe |
| Shop | katalog, filtri in razvrščanje |
| ProductCard | ponovljiv prikaz izdelka; uporabljen večkrat na domači strani |
| CategoryCard | ponovljiv prikaz kategorije; uporabljen večkrat na domači strani |
| About | zgodba in vrednote trgovine |
| Consultation | obrazec za osebno svetovanje |
| Contact | kontaktni podatki in kontaktni obrazec |
| Favorites | prikaz priljubljenih izdelkov |
| Cart | košarica in povzetek nakupa |
| Login | vizualni obrazec za prijavo in registracijo |
| Admin | administracijski pregled |

## 8. Uporabljene tehnologije in knjižnice
- Angular 22 in TypeScript
- HTML in SCSS
- Angular Router
- Angular Material (kartica, gumb, vnosno polje in oblikovanje polj)
- Font Awesome for Angular (`@fortawesome/angular-fontawesome` in ikone Solid)

## 9. Namestitev in zagon
Zahtevana sta Node.js in npm.

```bash
npm install
npx ng serve -o
```

Aplikacija se odpre na `http://localhost:4200/`.

Za produkcijsko gradnjo:

```bash
npx ng build
```

## 10. Tedenski dnevnik napredka
| Teden | Načrtovano in izvedeno |
|---|---|
| 1. teden | Izbrana ideja LUMÉ Living, določeni uporabniki, funkcionalnosti, strani in osnovni podatkovni model. |
| 2. teden | Ustvarjena Angular struktura, skupna glava in noga ter osnovne strani. Pri predlogah se ne uporabljajo `@if`, `@for`, `*ngIf` ali `*ngFor`. |
| 3. teden | Izdelani prikazi domače strani, trgovine, kontaktnih vsebin, svetovanja, priljubljenih, košarice, prijave in administracije. |
| 4. teden | Urejena ponovna uporaba komponent ProductCard in CategoryCard ter enoten vizualni slog. |
| 5. teden | Dodane knjižnice Angular Material in Font Awesome ter uporabljene njihove komponente oziroma ikone. |
| 6. teden | Predviden končni pregled, testiranje, posnetki zaslona in priprava oddaje. |

## 11. Neimplementirane funkcionalnosti in nadaljnji razvoj
- Node.js backend, REST API in podatkovna baza;
- dejanska registracija, prijava, odjava in avtorizacija;
- trajno shranjevanje košarice in priljubljenih;
- povezava administracije s katalogom in naročili;
- oddaja in obdelava naročil ter plačila;
- validacija in pošiljanje obrazcev na strežnik.

Te funkcionalnosti so v okviru trenutne vaje načrtovane, ne pa zahtevane za implementacijo.

## Organizacija dela
Naloge je treba spremljati v izbranem orodju (npr. Trello, MS Planner ali GitHub Projects) in tedensko posodabljati stanje. V oddajo vključiti povezavo ali posnetke zaslona načrta dela.
