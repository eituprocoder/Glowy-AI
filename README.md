# Glowy Chat 6.2 · Creative Studio

Actualización de Glowy Chat 6.1. Conserva los modelos locales Fast, Think y Pro, las imágenes, la memoria y Wikipedia.

## GitHub Pages (Android / tablet)
1. Extraé el ZIP. Creá un repositorio de GitHub y subí **todos** los archivos de esta carpeta a la raíz (incluidos `index.html`, `sw.js`, `manifest.webmanifest`, y los iconos). El HTML funciona por separado; los archivos adicionales son necesarios para instalar la PWA.
2. En Settings → Pages, elegí Deploy from a branch → main → / (root), y guardá.
3. Abrí la URL de Pages por HTTPS. En Chrome, usá Instalar Glowy o el menú → Instalar aplicación / Añadir a pantalla de inicio.
4. La primera visita requiere conexión; el service worker guarda los recursos locales. Los artículos nuevos de Wikipedia sí necesitan Internet. La memoria queda en el navegador; los pesos de voz se distribuyen con la aplicación.

## Voz lista para usar
El motor de voz integrado usa TensorFlow.js incluido en `index.html`, un modelo de embeddings de onda PCM con activación tanh (694.272 parámetros entrenables). El corpus contiene 113 unidades fonéticas españolas de hasta 6144 muestras a 16 kHz; se generó con eSpeak, un sintetizador por reglas, **solo para los datos de entrenamiento**. Los pesos iniciales incluidos en el HTML se entrenaron desde una distribución aleatoria con Adam y MSE, 60 pasos, pérdida final 0.00001437. No usa pesos neuronales externos ni voz del sistema durante la síntesis propia. Es un modelo de unidades concatenadas, no TTS neuronal de voz humana natural. La aplicación carga automáticamente los pesos ya entrenados. No incluye interfaz ni código de entrenamiento ni corpus PCM. Español inicial; la opción del sistema es independiente.

## Música
17 estilos; mezcla de dos estilos, BPM automático/manual, 8 capas (melodía, bajo, acordes, batería, arpegios, ambiente, contramelodía, efectos), interruptor y volumen por capa. Letra automática mediante generación procedural temática y variantes, o letra personalizada; podés generar una letra editable antes de crear la canción. Ejemplo: `Crea una canción sobre Glowy y programación con rock y dubstep`. El WAV vocal incluye narración rítmica, no canto melódico. Hasta 60 segundos.

## Video
Animación 2D procedural con escenas, acciones por personaje, fondos temáticos, cámaras, subtítulos y diálogos. El campo guion admite:

```
Escena 1: robot violeta baila en ciudad
Robot: ¡Hola! Hoy comienza nuestra aventura.
Escena 2: gato salta en bosque
Gato: ¡Vamos a explorar!
```

También podés escribir un prompt con `luego`, `después`, o `Robot dice "Hola"`. La voz propia se mezcla con música y efectos en WebM si el navegador permite grabación; AVI de respaldo no contiene audio. La memoria conserva la escena final y sus ajustes para una continuación. Hasta 60 segundos por video. Los personajes y los movimientos son limitados al motor de dibujo 2D; no genera video fotorrealista.

## Verificación
Se comprobó la sintaxis JS, la carga de los pesos y síntesis PCM, la generación de música en ocho capas y el análisis de guion con diálogos usando Node.js. No se pudo ejecutar la prueba integral de Chromium porque el entorno bloqueó el servidor local (ERR_BLOCKED_BY_ADMINISTRATOR). Probar instalación, reproducción y exportación WebM en Chrome Android después de publicar.
