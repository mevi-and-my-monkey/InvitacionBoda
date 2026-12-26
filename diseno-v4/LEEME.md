# Diseño opción 4 (sobre + invitación)

Diseño hecho en Claude para la invitación de Diana y Alejandro. Esta carpeta es **solo referencia**: no la importa la app ni entra al build de Vite.

## Qué hay aquí
- `vista-previa.html`: el diseño tal cual se ve. Para abrirlo, desde esta carpeta corre `npx serve .` (o `python3 -m http.server`) y entra a la dirección que te dé. No funciona con doble clic porque carga los archivos .jsx.
- `sobres.jsx` + `sobres.css`: el sobre azul con sello de cera. Al tocarlo, el sello sale girando, la carta doblada en tres sube y se despliega, salen rayos de luz y brotan flores. La secuencia completa es `SobreDespliega` y dura unos 6 s; los tiempos están en `sobres.css` (clase `.v2`).
- `opcion-4.jsx` + `opcion-4.css`: la invitación (`Invitacion4`).
- `propuesta.jsx` + `propuesta.css`: piezas compartidas que usa la opción 4: datos (`P3`), estilos base `.p3`, botones, itinerario de la tarde a la madrugada, dibujo de la iglesia, botones de calendario y el formulario de confirmación (solo diseño).
- `shared.jsx`: utilidades (`useCountdown`, `buildGCalUrl`, `buildIcsUrl`, iconos). Ya existen equivalentes en la app actual.
- `assets/v3/`: imágenes creadas para el diseño: `sello.png`, `papel.png` (textura), `forro.jpg`, `pareja-flores.jpg`, `pareja.png`, `ramon.png`, `perro.png`, `perra.png`, `cuyo.png`, `pez.png`, `flor1/2/4/6.png`, entre otras.
- `assets/web/cuando-donde.jpg`.

Los dibujos de la iglesia, el kiosco, el vestido de novia, el calendario, las ramas del fondo y el moño son SVG dentro del código; no son archivos aparte.

Fuentes de Google: Elsie (títulos), Pinyon Script (nombres) y Karla (texto).

## Lo que debe conservar la app real
- Nombre del invitado y número de pases desde la URL (`?invitado=...&boletos=...`); en el diseño están fijos en "Familia Garcia" y 2.
- El envío real de confirmaciones (`ConfirmationForm`).
- La música (`public/music/marte.mp3`).

## Correcciones que el diseño ya trae y la web no
- La cuenta regresiva termina a las 5:00 PM (la web usa 4:00 PM).
- Los enlaces `tel:` coinciden con los números que se ven (en la web marcaban otros).
- "Tu confirmación llega directo a nosotros" (la web dice "liga").
