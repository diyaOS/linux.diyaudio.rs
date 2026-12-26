**SRP · Srpski** | [ENG · English](https://github.com/diyaOS/linux.diyaudio.rs/blob/main/.github/README.en.md)

# diyaudio.rs Linux

[Javni sajt](https://linux.diyaudio.rs/) · [Preuzmi ISO](https://linux.diyaudio.rs/preuzimanje/) · [Izrada sistema](https://github.com/diyaOS/diyaudio-linux) · [Izdanje R5.6](https://github.com/diyaOS/diyaudio-linux/releases/tag/r5.6)

Ovde je javna kopija sajta [linux.diyaudio.rs](https://linux.diyaudio.rs/). Svih 13 odeljaka možete da čitate na srpskom i engleskom. Kad promenite jezik, ostajete u istom odeljku.

[**Pismo AI-ju iz 2076. godine**](https://linux.diyaudio.rs/2076/) · [Tekst na GitHubu](https://github.com/diyaOS/diyaudio-linux/blob/main/docs/2076.md)

## Od fleša do prvog albuma

- [Pokretanje sa USB-a i instalacija](https://linux.diyaudio.rs/instalacija/)
- [Gde su Chrome, Firefox ESR, Viber, LibreOffice, GIMP i MKVToolNix](https://linux.diyaudio.rs/instalacija/#dodatni-programi)
- [TIDAL Hi-Fi i fooyin](https://linux.diyaudio.rs/instalacija/#tidal-fooyin)
- [AP Web GUI, izbor DAC-a i fascikle sa muzikom](https://linux.diyaudio.rs/zvuk/#aplayer)
- [Koju adresu sa Conky-ja upisati u telefon](https://linux.diyaudio.rs/zvuk/#telefon)
- [Kako povezati mconnect i AP Renderer](https://linux.diyaudio.rs/zvuk/#mconnect)

## Kako da otvorite sajt kod sebe

Potrebni su Git, Python 3 i za proveru fajlova `sha256sum`. U terminalu pokrenite

```sh
git clone --depth 1 https://github.com/diyaOS/linux.diyaudio.rs.git
cd linux.diyaudio.rs
sha256sum --check --quiet .github/SHA256SUMS
python3 -m http.server 8000 --bind 127.0.0.1
```

Ako je sve u redu, provera kontrolnih suma prolazi bez poruka. U pregledaču otvorite [srpsku](http://127.0.0.1:8000/) ili [englesku stranu](http://127.0.0.1:8000/en/). Server zaustavljate sa Ctrl+C. Putanje kreću od korena sajta, zato koristite lokalni server.

Stranice, pretraga, snimci ekrana i video rade iz kopije. Za spoljne izvore i preuzimanje sistema treba vam internet. Uz tekstove su navedeni autori, izvori i veze do originalnih rasprava.

U korenu su isti fajlovi koje služi javni sajt. U `.github/` su ova dva uputstva i kontrolne sume za svih 150 javnih fajlova. Skripte za izradu ISO-a i dokumentacija distribucije su u [diyaOS/diyaudio-linux](https://github.com/diyaOS/diyaudio-linux).
