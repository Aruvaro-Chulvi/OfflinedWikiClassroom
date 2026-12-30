# WikiClassroom

[English](README.md) · **Español**

![WikiClassroom — cursos escolares interactivos, sin conexión: Matemáticas, Física y Química de 1.º de Primaria a 2.º de Bachillerato](.github/social-preview.png)

**Cursos escolares interactivos que funcionan sin internet.**
De **Álvaro C. Chulvi** · un proyecto de **[Offlined](https://www.offlined.org)** · en la app en español se llama **WikiAula**

WikiClassroom es la biblioteca de cursos de **Wikis → WikiAula** en [Offlined](https://www.offlined.org), la
app que lleva Wikipedia, mapas e IA a tu ordenador sin internet. Cada idioma es **un solo archivo
[ZIM](https://wiki.openzim.org/wiki/ZIM_file_format)** con todos los cursos:

- **Lecciones escritas como un artículo de enciclopedia**, con dibujos a la acuarela hechos a mano, fórmulas,
  ejemplos resueltos, errores frecuentes y enlaces a los artículos de Wikipedia que les corresponden.
- **Ejercicios que cambian cada vez** (generados, nunca con los mismos números), nivel de dominio por
  lección, prueba con medallas en cada unidad, repaso espaciado, puntos de experiencia, rachas y logros.
- **Matemáticas de 1.º de Primaria a 2.º de Bachillerato; Física y Química de 2.º de ESO a 2.º de
  Bachillerato.**

## Descargas

| Idioma | Archivo | Cursos | Lecciones | Tamaño | Estado |
|---|---|---:|---:|---:|---|
| English (EE. UU.) | [`wikiaula_en_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_en_all_2027-01.zim) | 19 | 722 | 13,4 MB | ✅ Disponible |
| Español | [`wikiaula_es_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_es_all_2027-01.zim) | 19 | 722 | 13,6 MB | ✅ Disponible |
| Français (Francia) | [`wikiaula_fr_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_fr_all_2027-01.zim) | 19 | 722 | 14,4 MB | ✅ Disponible |
| Deutsch | [`wikiaula_de_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_de_all_2027-01.zim) | 22 | 722 | 14,6 MB | ✅ Disponible |
| हिन्दी | [`wikiaula_hi_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_hi_all_2027-01.zim) | 19 | 722 | 9,8 MB | ✅ Disponible |
| Italiano | [`wikiaula_it_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_it_all_2027-01.zim) | 22 | 722 | 13,6 MB | ✅ Disponible |
| Русский | [`wikiaula_ru_all_2027-01.zim`](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom/releases/download/2027-01/wikiaula_ru_all_2027-01.zim) | 22 | 722 | 41,4 MB | ✅ Disponible |
| Português, 中文, العربية | — | — | — | — | 🛠️ Próximamente |

Todos los idiomas tienen las mismas 722 lecciones, adaptadas al sistema educativo de cada país. Las traducciones se
han hecho y revisado con IA, no por profesores nativos: si algo suena raro, [avísanos](../../issues/new/choose).

Una descarga por idioma, con todas sus asignaturas y cursos. Todos los archivos están en [Releases](../../releases);
[`manifest.json`](manifest.json) los lista con su tamaño y su MD5.

| Asignatura | Grados (sistema de EE. UU.) | Currículo español |
|---|---|---|
| Matemáticas | 1–12 | 1.º–6.º Primaria, 1.º–4.º ESO, Matemáticas I y II (Bachillerato) |
| Física y Química | 8–10 | 2.º–4.º ESO |
| Física | 11–12 | Física y Química (1.º Bach), Física (2.º Bach) |
| Química | 11–12 | Física y Química (1.º Bach), Química (2.º Bach) |

## En Offlined

Abre **Wikis → WikiAula** y elige tu idioma: Offlined lee [`manifest.json`](manifest.json) de la última
release, descarga el ZIM, comprueba su MD5 y lo instala. El progreso se guarda en cada perfil de usuario, las
lecciones se convierten en cartas de *Mi WikiÁlbum* y Michael Knowledge, la IA de Offlined, puede explicarte
una lección o un error sin darte la respuesta. Si ya tienes el archivo, usa *Ya lo tengo: elegir archivo*.

## En cualquier lector Kiwix

El ZIM también se abre en [Kiwix](https://kiwix.org) (escritorio, Android, iOS, kiwix-serve). Ahí el
progreso se guarda en el navegador y no están disponibles las funciones de IA.

## Cursos de la comunidad

Cualquiera puede escribir un curso de WikiAula —ajedrez, primeros auxilios, la historia de tu comarca…— y
compartirlo aquí. Los cursos llegan como pull requests en [`community/`](community), se comprueban solos
(estructura, licencia, el código de sus generadores de ejercicios, un ZIM de prueba) y **los revisa a mano
el responsable del proyecto**. Solo cuando se acepta, el curso se compila con el motor oficial y se añade a
`community.json` en la [release `community`](../../releases/tag/community), la única lista que lee Offlined
(*WikiAula → Comunidad*). Cada curso tiene progreso por perfil, cartas de Mi WikiÁlbum y la ayuda de
Michael Knowledge, sin programar nada. Un curso se puede retirar más adelante; Offlined deja entonces de
servirlo.

**Cómo escribir y compartir uno: [CONTRIBUTING.es.md](CONTRIBUTING.es.md)** · el kit para compilar está en
[`kit/`](kit) (MIT) · plantillas en [`templates/`](templates).

## Avisar de un error

¿Una respuesta mal, una errata o un dibujo roto? [Abre un aviso](../../issues/new/choose) (issue): una lección
por aviso, por favor. Para un curso de la comunidad, usa *Problema con un curso de la comunidad*.

## Créditos y licencia

© 2026 Álvaro C. Chulvi. Contenido bajo [CC BY-SA 4.0](LICENSE): puedes usarlo, compartirlo y adaptarlo,
también con fines comerciales, citando al autor y compartiendo tus cambios con la misma licencia. Ver
[NOTICE.md](NOTICE.md) para las partes de terceros (KaTeX y las tipografías Patrick Hand, Kalam y Pangolin).

## Parte del ecosistema Offlined

Offlined es una app de escritorio que se nutre de varios repositorios abiertos; la [página del ecosistema](https://www.offlined.org/es/ecosistema/) muestra cómo encajan.

- [Offlined](https://github.com/Aruvaro-Chulvi/OFFLINED) — la propia app de escritorio (README y avisos de problemas).
- [Offlined Addons](https://github.com/Aruvaro-Chulvi/OfflinedAddons) — addons y su SDK, para el menú **Addons** de la app.
- [Offlined Guided Tours](https://github.com/Aruvaro-Chulvi/OfflinedTours) — tours guiados para **Mapas 3D en vuelo**.
- [Offlined Landmarks 3D](https://github.com/Aruvaro-Chulvi/OfflinedLandmarks3D) — monumentos en 3D para **Mapas 3D en vuelo**.
- [Offlined Sea 3D Models](https://github.com/Aruvaro-Chulvi/OfflinedSea3DModels) — pecios y arrecifes en 3D para **Wiki Submarino**.
- [Offlined Sea Charts](https://github.com/Aruvaro-Chulvi/OfflinedSeaCharts) — faros, boyas y balizas de OpenStreetMap para **Mares y Océanos**.
- [Offlined Seafloor](https://github.com/Aruvaro-Chulvi/OfflinedSeafloor) — relieve del fondo marino de GEBCO para **Mares y Océanos**.
- [WikiClassroom](https://github.com/Aruvaro-Chulvi/OfflinedWikiClassroom) (este repositorio) — cursos escolares interactivos para **WikiAula**.
- [WikiTrees](https://github.com/Aruvaro-Chulvi/OfflinedWikiTrees) — árboles de temas de Wikipedia para **WikiÁrboles**.
- [offlined.org](https://www.offlined.org/) — la web: descargas, guías y novedades.
