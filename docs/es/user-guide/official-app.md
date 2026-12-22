# ¿Es el PipePipe auténtico?

Algunas aplicaciones reutilizan el código de PipePipe y se publican con otro nombre, en
Google Play y en otros sitios, a veces con anuncios añadidos. **No tienen ninguna relación
con PipePipe**: el proyecto no las hace, no las distribuye y no puede ayudarte con ellas.
El mantenedor lo explica en el
[aviso oficial](https://github.com/InfinityLoop1308/PipePipe/issues/3293) (en inglés).

Esta página te ayuda a comprobar la aplicación que tienes y a pasar a la oficial sin
perder tus suscripciones.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/es/official-app.svg-->
</div>

## La aplicación oficial

| | El PipePipe oficial |
| --- | --- |
| Nombre | **PipePipe** |
| Precio | Gratis, sin anuncios, de código abierto |
| Dónde se publica | [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases/latest), [F-Droid](https://f-droid.org/packages/InfinityLoop1309.NewPipeEnhanced/), [IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/InfinityLoop1309.NewPipeEnhanced) |
| Google Play | **No está allí** |
| Nombre de paquete | `InfinityLoop1309.NewPipeEnhanced` |

El **nombre de paquete** es el nombre técnico que Android da a una aplicación. El título y
el icono son fáciles de imitar, así que el nombre de paquete es una pista mejor.

La cuenta de GitHub termina en **1308** y el nombre de paquete en **1309**: los dos son
correctos. `NewPipeEnhanced` también es normal, porque PipePipe procede de NewPipe.

En GitHub, comprueba la dirección antes de descargar:

<div class="screenshot-callout" role="img" aria-label="Página de versión en GitHub con la dirección y el nombre del proyecto InfinityLoop1308 / PipePipe resaltados">
  <img src="/screenshots/pipepipe-github-release-5.7.1-api36.png" alt="Página oficial de versiones de PipePipe en GitHub">
  <svg viewBox="0 0 1080 1500" aria-hidden="true">
    <rect class="callout-box" x="122" y="150" width="560" height="126" rx="28" />
    <circle class="callout-number" cx="700" cy="150" r="42" /><text x="700" y="150">1</text>
    <rect class="callout-box" x="36" y="470" width="566" height="100" rx="28" />
    <circle class="callout-number" cx="640" cy="520" r="42" /><text x="640" y="520">2</text>
  </svg>
</div>

***1**: el sitio es github.com. **2**: el proyecto es InfinityLoop1308 / PipePipe.*

::: info «Apoya el proyecto» no es un anuncio
Después de una actualización, la aplicación oficial puede mostrar un mensaje **Apoya el
proyecto** con un enlace a Ko-fi, o un **Anuncio** del desarrollador. Vienen del propio
proyecto PipePipe. Puedes tocar **No** y seguir usando la aplicación como antes.
:::

## Copias conocidas

| Nombre mostrado | Nombre de paquete |
| --- | --- |
| Tube Video Downloader &Mp3, o Video Downloader | `com.video.downloader.ttypldre` |
| SuperVideo | `com.video.downloader.eopiu` |
| TubeDownloader | `com.tubeDownloader.video.dfdoo` |

Compara el nombre de paquete, no el título: un editor puede cambiar el título en cualquier
momento, y puede ser distinto del de esta tabla.

La lista no está completa: si tu aplicación no aparece, eso no demuestra que sea la
oficial. Los nombres nuevos se añaden al
[aviso oficial](https://github.com/InfinityLoop1308/PipePipe/issues/3293).

## Comprueba tu aplicación

Son cuatro comprobaciones, de la más rápida a la más segura. Detente en cuanto una de
ellas te diga que es una copia.

### 1. El nombre

La aplicación oficial se llama **PipePipe**. Si tiene otro nombre, es otra aplicación,
aunque sus pantallas se parezcan.

Eso no convierte en mala a toda aplicación parecida. NewPipe, por ejemplo, se parece mucho
porque PipePipe procede de ella; es un proyecto distinto, con su propia ayuda.

Una aplicación llamada **PipePipe Debug** es una versión de prueba. Solo la tienes si la
instalaste a propósito, para probar una corrección.

### 2. De dónde viene

1. Mantén el dedo sobre el icono de la aplicación y toca **Información de aplicación**.
2. Baja hasta el final de la página, hasta **Detalles de la aplicación**.
3. Lee la línea **Aplicación instalada desde**.

<div class="screenshot-callout" role="img" aria-label="Final de la página App info de Android con la línea App installed from Chrome resaltada">
  <img src="/screenshots/pipepipe-app-info-5.7.1-api36.png" alt="Página App info de PipePipe en Android">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="30" y="2010" width="1020" height="172" rx="28" />
    <path class="callout-arrow" d="M 860 1880 C 800 1910, 730 1950, 660 2000" />
    <circle class="callout-number" cx="890" cy="1860" r="42" /><text x="890" y="1860">1</text>
  </svg>
</div>

***1**: este PipePipe se descargó con Chrome (aquí, el teléfono está en inglés).*

| Lo que lees | Lo que significa |
| --- | --- |
| Google Play Store | No es PipePipe |
| F-Droid | Buena señal, PipePipe se publica allí |
| Obtainium | Oficial si la fuente que añadiste es `https://github.com/InfinityLoop1308/PipePipe` |
| Chrome, otro navegador, un gestor de archivos | Depende del sitio: pasa a la comprobación siguiente |
| Nada | Android no lo sabe: pasa a la comprobación siguiente |

Las palabras pueden cambiar un poco de una marca de teléfono a otra.

### 3. El nombre de paquete

Debe ser exactamente este:

```text
InfinityLoop1309.NewPipeEnhanced
```

Los ajustes de Android no siempre lo muestran. Puedes leerlo aquí:

- **En una página de Google Play.** Mira la dirección en el navegador: el nombre de paquete
  va después de `id=`. En la aplicación Play Store, comparte la página y mira el enlace.
- **En un informe de error.** Lee la línea **Paquete** (**Package**).
- **En AppVerifier.** Está escrito encima del nombre de cada aplicación; consulta la
  [comprobación siguiente](#_4-la-firma).

<div class="screenshot-callout" role="img" aria-label="Informe de error de PipePipe con la línea Package resaltada">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="Informe de error del PipePipe oficial">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="26" y="1159" width="1028" height="54" rx="16" />
    <path class="callout-arrow" d="M 880 1370 C 850 1330, 815 1280, 780 1232" />
    <circle class="callout-number" cx="900" cy="1405" r="42" /><text x="900" y="1405">1</text>
  </svg>
</div>

***1**: el nombre de paquete de la aplicación oficial. Desliza la línea hacia la izquierda
para leer el final.*

No hace falta esperar a un error de verdad para ver esta página:

1. Activa **Configuraciones > Avanzado > Permitir informar de todos los errores desde el
   panel de errores**, la última línea de la página.
2. Desactiva el Wi-Fi y los datos móviles, y abre un vídeo.
3. Toca **Reportar**. No se envía nada mientras no pulses uno de los botones del final de
   la página.
4. Vuelve atrás y activa Internet de nuevo.

### 4. La firma

Es la comprobación más segura. Un desarrollador firma su aplicación con una clave secreta,
y nadie más puede producir la misma firma. Una copia puede tomar el nombre, el icono e
incluso el nombre de paquete de PipePipe, pero no su firma.

[AppVerifier](https://github.com/soupslurpr/AppVerifier) hace la comparación por ti. Es una
aplicación gratuita y de código abierto, en inglés, que funciona sin Internet y necesita
Android 9 o posterior. Instálala desde
[Accrescent](https://accrescent.app/app/dev.soupslurpr.appverifier) o desde
[su página de GitHub](https://github.com/soupslurpr/AppVerifier/releases/latest), y acepta
sus condiciones la primera vez que la abras.

1. Copia estas dos líneas, las dos:

   ```text
   InfinityLoop1309.NewPipeEnhanced
   DE:C7:34:29:CE:25:63:27:5F:5E:D1:98:25:E4:46:52:B3:2B:36:3A:46:F3:8B:DF:F9:AD:6D:CD:E4:84:2D:88
   ```

2. Abre AppVerifier, toca **App List** y busca la aplicación que quieres comprobar.
3. Toca su nombre y después **Verify from clipboard**.
4. Lee **Verification Status**, abajo.

<div class="screenshot-callout" role="img" aria-label="Lista de aplicaciones de AppVerifier con el nombre de paquete de PipePipe resaltado">
  <img src="/screenshots/appverifier-list-api36.png" alt="Lista de aplicaciones de AppVerifier con PipePipe Debug y PipePipe">
  <svg viewBox="0 0 1080 800" aria-hidden="true">
    <rect class="callout-box" x="24" y="548" width="1032" height="166" rx="28" />
    <circle class="callout-number" cx="960" cy="548" r="42" /><text x="960" y="548">1</text>
  </svg>
</div>

***1**: la aplicación oficial, con su nombre de paquete encima. La otra, que termina en
`.debug`, es una versión de prueba.*

<div class="screenshot-pair">
<div class="screenshot-callout" role="img" aria-label="Resultado SUCCESS en AppVerifier para el PipePipe oficial">
  <img src="/screenshots/appverifier-success-api36.png" alt="AppVerifier muestra SUCCESS para el PipePipe oficial">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="224" y="1880" width="632" height="168" rx="80" />
    <circle class="callout-number" cx="930" cy="1964" r="48" /><text x="930" y="1964">1</text>
  </svg>
</div>
<div class="screenshot-callout" role="img" aria-label="Resultado FAILURE en AppVerifier para una aplicación que no es el PipePipe oficial">
  <img src="/screenshots/appverifier-failure-api36.png" alt="AppVerifier muestra FAILURE para otra aplicación">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="248" y="1880" width="584" height="168" rx="80" />
    <circle class="callout-number" cx="906" cy="1964" r="48" /><text x="906" y="1964">2</text>
  </svg>
</div>
</div>

- **1, SUCCESS en verde**: es el PipePipe oficial.
- **2, FAILURE en rojo**: no es la aplicación oficial; aquí hemos comparado la versión de
  prueba. Antes de decidir, comprueba que copiaste las dos líneas completas.
- **Internal Database Status: NOT FOUND** es normal. AppVerifier tiene su propia lista de
  aplicaciones y PipePipe no está en ella. Solo cuenta el estado de abajo.

**Antes de instalar un archivo**, puedes hacer la misma comprobación: toca **Verify APK
File** en AppVerifier, elige el archivo descargado y toca **Verify from clipboard**.

## Instalaste una copia

No la borres enseguida: recupera primero tus suscripciones. No hemos probado estas copias,
así que sus menús pueden ser distintos de los de abajo.

1. **Guarda tus suscripciones.** En la copia, busca **Configuraciones > Respaldar >
   Exportar suscripciones** y conserva el archivo. Deja de lado la base de datos completa,
   porque puede llevar los ajustes de la copia a tu nueva aplicación. Si ese menú no
   existe, apunta los canales que sigues.
2. **Cierra la sesión.** Si iniciaste sesión en YouTube o en otro servicio dentro de la
   copia, ciérrala allí. Mira después los
   [dispositivos conectados a tu cuenta de Google](https://support.google.com/accounts/answer/3067630)
   y cierra las sesiones que no reconozcas.
3. **Revisa tus pagos.** PipePipe es gratis. Si pagaste algo en la copia, el dinero fue a
   su editor. Desinstalar una aplicación no detiene una suscripción de Google Play; tienes
   que [cancelarla tú](https://support.google.com/googleplay/answer/7018481).
4. **Desinstala la copia.** Instalar PipePipe no la sustituye: para Android son dos
   aplicaciones distintas.
5. **Instala la aplicación oficial** desde una de las fuentes de la
   [página de instalación](./installation#donde-conseguirlo).
6. **Recupera tus suscripciones** con **Configuraciones > Respaldar > Importar
   suscripciones**. Abre algunos canales para comprobar que está todo.

El proyecto PipePipe no puede garantizar lo que hacen estas aplicaciones, ni para tu
seguridad ni para tu privacidad.

## Pedir ayuda

- **Usas una copia.** Escribe a su editor; en Google Play, su dirección está en la página
  de la aplicación. Las copias conservaron el informe de error de PipePipe, así que pueden
  proponerte escribir al proyecto PipePipe. No es el lugar adecuado: el proyecto no puede
  arreglar una aplicación que no publica.
- **Usas la aplicación oficial.** Sigue [Informar un problema](/es/issues/reporting).
