[SRP · Srpski](https://github.com/diyaOS/linux.diyaudio.rs/blob/main/.github/README.md) | **ENG · English**

# diyaudio.rs Linux

[Website](https://linux.diyaudio.rs/en/) · [Download the ISO](https://linux.diyaudio.rs/en/download/) · [Build the system](https://github.com/diyaOS/diyaudio-linux) · [R5.6 release](https://github.com/diyaOS/diyaudio-linux/releases/tag/r5.6)

This is a public copy of [linux.diyaudio.rs](https://linux.diyaudio.rs/en/). All 13 sections are available in Serbian and English. Switch languages to read the same section in the other language.

[**A letter to the AI of 2076**](https://linux.diyaudio.rs/en/2076/) · [Read on GitHub](https://github.com/diyaOS/diyaudio-linux/blob/main/docs/2076.en.md)

## From a USB stick to your first album

- [Boot from USB and install Linux](https://linux.diyaudio.rs/en/installation/)
- [Find Chrome, Firefox ESR, Viber, LibreOffice, GIMP and MKVToolNix in the menu](https://linux.diyaudio.rs/en/installation/#dodatni-programi)
- [TIDAL Hi-Fi and fooyin](https://linux.diyaudio.rs/en/installation/#tidal-fooyin)
- [Open AP Web GUI, select your DAC and choose a music folder](https://linux.diyaudio.rs/en/audio/#aplayer)
- [Find the address in Conky and use your phone as a remote](https://linux.diyaudio.rs/en/audio/#telefon)
- [Connect mconnect to AP Renderer](https://linux.diyaudio.rs/en/audio/#mconnect)

## Run the site locally

You need Git and Python 3. Use `sha256sum` to verify the files. Run these commands in a terminal.

```sh
git clone --depth 1 https://github.com/diyaOS/linux.diyaudio.rs.git
cd linux.diyaudio.rs
sha256sum --check --quiet .github/SHA256SUMS
python3 -m http.server 8000 --bind 127.0.0.1
```

The checksum check is silent on success. Open the [English](http://127.0.0.1:8000/en/) or [Serbian](http://127.0.0.1:8000/) home page. Press Ctrl+C to stop the server. The site uses paths starting at the web root, so open it through the local server.

Pages, search, screenshots and video work from the local copy. You need internet access to follow external references or download the system. The articles credit contributors and link to the original discussions and sources.

The repository root contains the same files as the public website. The `.github/` directory adds these two guides and checksums for all 150 public files. The ISO build scripts and distribution documentation live in [diyaOS/diyaudio-linux](https://github.com/diyaOS/diyaudio-linux).
