# Lighting Tech Multitool

**[Open the app / Abrir la app](https://pedrolaicoli.github.io/lighting-tech-multitool/)** · [English](#english) · [Castellano](#castellano)

![3D visualiser with the sample show](docs/visualiser.png)

## English

A pocket toolkit for lighting technicians. It covers the job from the venue plan to the focus session, runs in the browser on a phone, tablet or computer, and works offline once installed. Available in English and Spanish.

### What it does

- **Shows**: keep each job separate, with its own patch, power, plot, scenes and PDF dossier.
- **PDF plan import**: upload one or more plans exported from a drawing program. The app reads the scale, key and symbols, and proposes the fixtures, trusses, scenery, supplies, distros and cable runs. You review everything before it is added. It also remembers the items and symbols you choose to save.
- **Patch**: fixture library with DMX modes, search over more than 650 fixtures with what each channel does (works offline), automatic addressing by zone and universe, DIP switches, import of MagicQ shows (.shw or CSV), and a patch CSV for MagicQ with its own head names.
- **Power**: supplies, distros and adapters, with phase balance, watts, amps and weight per line, and warnings before you reach the limit.
- **Plot**: scaled grid with fixtures, truss, stage objects, and power and signal lines.
- **Visualiser**: 3D view with beams, gobos, focus positions, scenes and layers by group (lighting, power, signal, video and sound, scenery).
- **Flashlight**: red, green, blue or white screen.
- **Dark interface**: black background, with a red mode to protect your night vision.
- **Built-in tutorial**: under Settings, step by step, with a sample show to practise on.

### Install it

Open the [app](https://pedrolaicoli.github.io/lighting-tech-multitool/) once while online, then:

- **Android (Chrome)**: three-dot menu > Install app.
- **iPhone and iPad (Safari)**: Share > Add to Home Screen.
- **Windows and Mac (Chrome or Edge)**: install icon in the address bar.

Updates download by themselves when you open the app online, and appear the next time you open it.

### Your data

Everything is stored on your device: there are no accounts and no server. Plans are read on the device and are not uploaded anywhere. Save a backup from the **Data** tab now and then, and use it to move to another device.

### Good to know

- PDF plans must be exported from a drawing program. Photos and scans cannot be interpreted.
- Open the app once with an internet connection: it saves itself and the [pdf.js](https://mozilla.github.io/pdf.js/) reader (from a CDN) on the device. After that, plans open offline too.
- Beams are approximate and meant for planning. The visualiser does not calculate lux or receive DMX.
- Power figures are an aid. Check them against the equipment documentation and local regulations.

## Castellano

Un juego de herramientas de bolsillo para técnicos de iluminación. Cubre el trabajo desde el plano del espacio hasta el enfoque, se abre en el navegador del móvil, la tableta o el ordenador, y funciona sin conexión una vez instalada. Está en castellano y en inglés.

### Qué hace

- **Shows**: al abrir la app eliges si empiezas uno nuevo, sigues con el último o cargas otro. Cada trabajo va por separado, con su patch, sus cargas, su plot, sus escenas y su dossier en PDF.
- **Importar planos PDF**: sube uno o varios planos exportados de un programa de dibujo. La app lee la escala, la leyenda y los símbolos, y propone focos, truss, escenografía, tomas, cuadros y tiradas de cable. Lo revisas todo antes de añadirlo. También recuerda los elementos y símbolos que decidas guardar.
- **Patch**: biblioteca de equipos con sus modos DMX, buscador con más de 650 equipos y qué hace cada canal (sin conexión), direcciones automáticas por zonas y universos, interruptores DIP importación de shows de MagicQ (.shw o CSV) y un CSV del patch para MagicQ con sus nombres de aparatos.
- **Cargas**: tomas, cuadros y adaptadores, con reparto de fases, vatios, amperios y peso por línea, y avisos antes de llegar al límite.
- **Plot**: cuadrícula a escala con aparatos, truss, objetos de escenario y líneas de corriente y señal.
- **Visor**: vista 3D con haces, gobos, posiciones de enfoque, escenas y capas por grupos (iluminación, corriente, señal, vídeo y sonido, escenografía).
- **Linterna**: pantalla en rojo, verde, azul o blanco.
- **Interfaz oscura**: fondo negro, con un modo rojo para no perder la visión nocturna.
- **Tutorial incluido**: en Ajustes, paso a paso y con un show de ejemplo para practicar.

### Instalarla

Abre la [app](https://pedrolaicoli.github.io/lighting-tech-multitool/) una vez con conexión y después:

- **Android (Chrome)**: menú de los tres puntos > Instalar aplicación.
- **iPhone y iPad (Safari)**: Compartir > Añadir a pantalla de inicio.
- **Windows y Mac (Chrome o Edge)**: icono de instalar en la barra de direcciones.

Las actualizaciones se descargan solas al abrir la app con conexión y se ven la siguiente vez que la abras.

### Tus datos

Todo se guarda en tu dispositivo: no hay cuentas ni servidor. Los planos se leen en el propio dispositivo y no se envían a ningún sitio. Guarda una copia de vez en cuando desde la pestaña **Datos**; también sirve para pasar a otro dispositivo.

### Conviene saber

- Los planos PDF tienen que salir de un programa de dibujo. Una foto o un escaneo no se pueden interpretar.
- Abre la app una vez con conexión: se guarda en el dispositivo junto con el lector [pdf.js](https://mozilla.github.io/pdf.js/), que viene de un CDN. Después, los planos también se abren sin conexión.
- Los haces son aproximados y sirven para preparar. El visor no calcula lux ni recibe DMX.
- Los cálculos eléctricos son una ayuda. Contrástalos con la documentación de los equipos y la normativa.

---

## Licence / Licencia

© 2026-2027 Pedro Laíño Colinas. All rights reserved. / Todos los derechos reservados.

**English:** the app is free to use, including for work. Copying, modifying, distributing or selling it requires written permission from the author. Its figures are for guidance: a qualified person must check every installation. See [LICENSE](LICENSE). To ask for permission, [open an issue](https://github.com/pedrolaicoli/lighting-tech-multitool/issues).

**Castellano:** la app es gratuita, también para trabajar. Para copiarla, modificarla, distribuirla o venderla hace falta permiso escrito del autor. Sus cálculos son orientativos: una persona cualificada debe revisar cada montaje. Consulta [LICENSE](LICENSE). Para pedir permiso, [abre una incidencia](https://github.com/pedrolaicoli/lighting-tech-multitool/issues).

PDF reading uses [pdf.js](https://mozilla.github.io/pdf.js/) (Apache License 2.0). Fixture data comes from [Open Fixture Library](https://open-fixture-library.org/) (MIT License). Product names and trademarks belong to their owners; this project is not affiliated with them. / La lectura de PDF usa [pdf.js](https://mozilla.github.io/pdf.js/) (licencia Apache 2.0). Los datos de equipos vienen de [Open Fixture Library](https://open-fixture-library.org/) (licencia MIT). Los nombres de productos y las marcas son de sus propietarios; este proyecto no está vinculado a ellos.
