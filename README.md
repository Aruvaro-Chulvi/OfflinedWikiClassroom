# WikiClassroom

**English** · [Español](README.es.md)

![WikiClassroom — interactive school courses, offline: Maths, Physics and Chemistry from grade 1 to grade 12](.github/social-preview.png)

**Interactive school courses that work without internet.**
By **Álvaro C. Chulvi** · a project of **[Offlined](https://www.offlined.org)** · in Spanish: **WikiAula**

WikiClassroom is the course library behind **Wikis → WikiAula** in [Offlined](https://www.offlined.org),
the app that brings Wikipedia, maps and AI to your computer without internet. Each language is **one
[ZIM](https://wiki.openzim.org/wiki/ZIM_file_format) file** with every course in it:

- **Lessons written like an encyclopedia article**, with hand-drawn watercolour figures, formulas,
  worked examples, common mistakes and links to the matching Wikipedia articles.
- **Exercises that change every time** (generated, never the same numbers twice), a mastery level per
  lesson, a test per unit with medals, spaced review, experience points, streaks and achievements.
- **Maths from grade 1 to grade 12, Physics and Chemistry from grade 8 to grade 12.**

## Downloads

| Language | File | Courses | Lessons | Size | Status |
|---|---|---:|---:|---:|---|
| English (US) | [`wikiaula_en_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_en_all_2027-01.zim) | 19 | 722 | 13.4 MB | ✅ Available |
| Español | [`wikiaula_es_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_es_all_2027-01.zim) | 19 | 722 | 13.6 MB | ✅ Available |
| Français (France) | [`wikiaula_fr_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_fr_all_2027-01.zim) | 19 | 722 | 14.4 MB | ✅ Available |
| Deutsch | [`wikiaula_de_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_de_all_2027-01.zim) | 22 | 722 | 14.6 MB | ✅ Available |
| हिन्दी | [`wikiaula_hi_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_hi_all_2027-01.zim) | 19 | 722 | 9.8 MB | ✅ Available |
| Italiano | [`wikiaula_it_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_it_all_2027-01.zim) | 22 | 722 | 13.6 MB | ✅ Available |
| Русский | [`wikiaula_ru_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_ru_all_2027-01.zim) | 22 | 722 | 41.4 MB | ✅ Available |
| Português, 中文, العربية | — | — | — | — | 🛠️ Coming soon |

All languages have the same 722 lessons, adapted to each country's school system. The translations were made and
checked with AI, not by native-speaking teachers: if something reads oddly, please [tell us](../../issues/new/choose).

One download per language, with all its subjects and grades. All files are in [Releases](../../releases);
[`manifest.json`](manifest.json) lists them with their size and MD5.

| Subject | Grades | Spanish curriculum |
|---|---|---|
| Maths | 1–12 | 1.º–6.º Primaria, 1.º–4.º ESO, Matemáticas I and II (Bachillerato) |
| Physics and Chemistry | 8–10 | 2.º–4.º ESO |
| Physics | 11–12 | Física y Química (1.º Bach), Física (2.º Bach) |
| Chemistry | 11–12 | Física y Química (1.º Bach), Química (2.º Bach) |

## In Offlined

Open **Wikis → WikiAula** and choose your language: Offlined reads [`manifest.json`](manifest.json) from the
latest release, downloads the ZIM, checks its MD5 and installs it. Progress is saved per user profile,
lessons become cards in *My WikiAlbum* and Michael Knowledge, Offlined's AI, can explain a lesson or a mistake
without giving the answer away. If you already have the file, use *I already have it: choose file*.

## In any Kiwix reader

The ZIM also opens in [Kiwix](https://kiwix.org) (desktop, Android, iOS, kiwix-serve). There, progress is
kept in the browser and the AI features are not available.

## Community courses

Anyone can write a WikiAula course — chess, first aid, your region's history… — and share it here. Courses
arrive as pull requests in [`community/`](community), are checked automatically (structure, licence, the
code of their exercise generators, a preview ZIM) and **reviewed by hand by the maintainer**. Only after a
course is merged is it built with the official engine and listed in `community.json` of the
[`community` release](../../releases/tag/community), which is the only list Offlined reads (*WikiAula →
Community*). Every course gets progress per profile, My WikiAlbum cards and Michael Knowledge's help, with
nothing to program. A course can be withdrawn later; Offlined then stops serving it.

**How to write and share one: [CONTRIBUTING.md](CONTRIBUTING.md)** · the build kit is in [`kit/`](kit)
(MIT) · templates in [`templates/`](templates).

## Report a mistake

Found a wrong answer, a typo or a broken figure? [Open an issue](../../issues/new/choose) — one lesson per
report, please. For a community course, use *Problem with a community course*.

## Credits and license

© 2026 Álvaro C. Chulvi. Content under [CC BY-SA 4.0](LICENSE): you may use, share and adapt it, also
commercially, crediting the author and sharing your changes under the same license. See
[NOTICE.md](NOTICE.md) for the third-party parts (KaTeX and the Patrick Hand, Kalam and Pangolin fonts).

## Part of the Offlined ecosystem

Offlined is a desktop app fed by several open repositories; the [ecosystem page](https://www.offlined.org/en/ecosystem/) shows how they fit together.

- [Offlined](https://github.com/Aruvaro-Chulvi/OFFLINED) — the desktop app itself (README and issues).
- [Offlined Addons](https://github.com/Aruvaro-Chulvi/OfflinedAddons) — add-ons and their SDK, for the app's **Addons** menu.
- [Offlined Guided Tours](https://github.com/Aruvaro-Chulvi/OfflinedTours) — guided tours for **3D Map Flight**.
- [Offlined Landmarks 3D](https://github.com/Aruvaro-Chulvi/OfflinedLandmarks3D) — 3D landmarks for **3D Map Flight**.
- [Offlined Sea 3D Models](https://github.com/Aruvaro-Chulvi/OfflinedSea3DModels) — 3D shipwrecks and reefs for **Wiki Submarine**.
- [Offlined Sea Charts](https://github.com/Aruvaro-Chulvi/OfflinedSeaCharts) — OpenStreetMap lighthouses, buoys and beacons for **Seas and Oceans**.
- [Offlined Seafloor](https://github.com/Aruvaro-Chulvi/OfflinedSeafloor) — GEBCO seafloor relief for **Seas and Oceans**.
- [WikiClassroom](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom) (this repository) — interactive school courses for **WikiClassroom** (*WikiAula* in the Spanish app).
- [WikiTrees](https://github.com/Aruvaro-Chulvi/OfflinedWikiTrees) — Wikipedia topic trees for **WikiTrees** (*WikiÁrboles* in the Spanish app).
- [offlined.org](https://www.offlined.org/) — the website: downloads, guides and news.
