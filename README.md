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
- košarica z dodajanjem izdelkov, spreminjanjem količine, odstranjevanjem in izračunom zneska;
- obrazec za osebno svetovanje in kontakt;
- prijava in registracija uporabnika (vizualni prototip);
- administracijski pregled izdelkov, naročil in strank (vizualni prototip).

## 5. Uporabniške vloge in pravice
| Vloga | Predvidene pravice |
|---|---|
| Obiskovalec | ogled strani, kataloga in informacij, pošiljanje povpraševanja |
| Registrirani uporabnik | priljubljeni izdelki, košarica, pregled naročil in urejanje profila |
| Administrator | upravljanje izdelkov, pregled naročil in strank |

Prijava in avtorizacija v tej vaji nista povezani s strežnikom. Vloge so načrtovane za nadaljnji razvoj.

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
Projekt vsebuje 14 lastnih komponent: korensko komponento, 4 skupne komponente in 9 vsebinskih strani.

| Komponenta | Namen |
|---|---|
| App | korenska postavitev in usmerjanje |
| Header | glava in glavna navigacija; vključena v korensko postavitev |
| Footer | noga strani in dodatne povezave; vključena v korensko postavitev |
| Home | domača stran in predstavitev ponudbe |
| Shop | katalog, filtri in razvrščanje |
| ProductCard | ponovljiv prikaz izdelka; na domači strani je uporabljen večkrat |
| CategoryCard | ponovljiv prikaz kategorije; na domači strani je uporabljen večkrat |
| About | zgodba in vrednote trgovine |
| Consultation | obrazec za osebno svetovanje |
| Contact | kontaktni podatki in kontaktni obrazec |
| Favorites | prikaz priljubljenih izdelkov |
| Cart | košarica in povzetek nakupa |
| Login | vizualni obrazec za prijavo in registracijo |
| Admin | administracijski pregled |

Vsebinski prikazi so dosegljivi prek Angular Routerja: domača stran, trgovina, o nas, svetovanje, kontakt, priljubljeni izdelki, košarica, prijava in administracija.

## 8. Uporabljene tehnologije in knjižnice
- Angular 22 in TypeScript
- HTML in SCSS
- Angular Router
- Angular Material: `MatButtonModule`, `MatCardModule`, `MatFormFieldModule` in `MatInputModule`
- Font Awesome for Angular (`@fortawesome/angular-fontawesome`) in ikone Solid

Ikone Font Awesome so vključene prek TypeScript uvozov in prikazane z `<fa-icon>` v predlogah.

## 9. Namestitev in zagon
Zahtevana sta Node.js in npm. V terminalu odprite mapo projekta in zaženite:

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
Dnevnik povzema izvedeno delo v projektu. Stanje je zapisano ob zaključevanju projekta; ni mišljeno kot dokaz, da so bile posodobitve v orodju opravljene vsak teden sproti.

| Teden | Načrtovano delo | Izvedeno delo / rezultat |
|---|---|---|
| 1. teden | Izbira ideje, opis namena, uporabnikov, funkcionalnosti in podatkov. | Izbrana je bila ideja LUMÉ Living. Pripravljeni so bili opis aplikacije, uporabniške vloge in osnovni podatkovni model. |
| 2. teden | Osnovna Angular struktura, skupne komponente in strani. | Ustvarjena je Angular aplikacija z usmerjanjem, skupno glavo in nogo ter ločenimi komponentami. V predlogah niso uporabljeni `@if`, `@for`, `*ngIf` ali `*ngFor`. |
| 3. teden | Izdelava vsebinskih prikazov in obrazcev. | Pripravljene so strani doma, trgovina, o nas, svetovanje, kontakt, priljubljeni izdelki, košarica, prijava in administracija. |
| 4. teden | Ponovna uporaba komponent in vizualna dodelava. | `ProductCard` in `CategoryCard` sta izdelani kot samostojni komponenti in večkrat uporabljeni na domači strani. Dodan je skupni servis za stanje košarice in priljubljenih. |
| 5. teden | Vključitev Angular Material in Font Awesome. | Vključeni so štirje tipi Angular Material modulov (gumb, kartica, polje obrazca in vnosno polje). Font Awesome je vključen prek Angular integracije; uporabljene so ikone v glavi in košarici. |
| 6. teden | Končni pregled, dokumentacija in oddaja. | README in projektna mapa sta pripravljena, repozitorij GitHub je ustvarjen in izvorna koda je bila objavljena na glavni veji `main`. Pred oddajo je treba še opraviti zadnji lokalni pregled delovanja ter dodati dejanske posnetke zaslona aplikacije. |

## 11. Neimplementirane funkcionalnosti in nadaljnji razvoj
- Node.js backend, REST API in podatkovna baza;
- dejanska registracija, prijava, odjava in avtorizacija;
- trajno shranjevanje košarice in priljubljenih (trenutno so podatki shranjeni v pomnilniku aplikacije in se ob ponovnem zagonu izgubijo);
- povezava administracije s katalogom in naročili;
- oddaja in obdelava naročil ter plačila;
- validacija in pošiljanje obrazcev na strežnik.

Te funkcionalnosti so v okviru trenutne vaje načrtovane, ne pa zahtevane za implementacijo.

## Organizacija dela
Za evidenco nalog je priložena datoteka `NAČRT-DELA.csv`, ki povzema šest tedenskih sklopov in njihovo stanje ob zaključku. Projekt je objavljen v GitHub repozitoriju:

https://github.com/jasna162/Lume-Living

