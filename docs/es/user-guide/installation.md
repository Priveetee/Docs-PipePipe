# Instalación y actualizaciones

PipePipe no está en Google Play. Lo instalas desde una de las fuentes de abajo, y
lo más sencillo es mantener después la misma fuente para las actualizaciones.

::: warning Una aplicación de Google Play no es PipePipe
Algunas aplicaciones reutilizan PipePipe con otro nombre, a veces con anuncios. No tienen
ninguna relación con el proyecto. [¿Es el PipePipe auténtico?](./official-app) te ayuda a
reconocerlas y a dejar una sin perder tus suscripciones.
:::

## Antes de empezar

Necesitas **Android 7.0 o posterior**. Para comprobarlo, abre los **Ajustes** de
Android y busca **Acerca del teléfono** y luego **Versión de Android**.

Una versión nueva de PipePipe no se instala en Android 6. Las antiguas siguen en
la página de releases, pero ya no reciben correcciones y YouTube cambia demasiado
a menudo para que sigan funcionando.

## Qué archivo descargar

Cada release contiene varios archivos que terminan en `.apk`. Es la misma
aplicación, preparada para procesadores distintos. Solo necesitas uno.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/es/which-apk.svg-->
</div>

- **arm64-v8a** sirve para casi todos los teléfonos y tabletas. Empieza por este.
- **armeabi-v7a** es para teléfonos muy antiguos y para muchas cajas y sticks de
  TV.
- **x86_64** y **x86** son para PC y emuladores Android.

Equivocarse de archivo no estropea nada: Android se niega a instalarlo y puedes
probar otro.

## Dónde conseguirlo

### GitHub Releases

1. Abre [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases)
   en tu teléfono.
2. Elige la versión más reciente que **no** lleve la marca **Pre-release**.
3. En **Assets**, toca el archivo que corresponde a tu dispositivo.
4. Abre el archivo descargado. Android puede pedirte que permitas a tu navegador
   instalar aplicaciones: toca **Ajustes**, activa **Autorizar de esta fuente** y
   confirma.

<div class="screenshot-callout" role="img" aria-label="Archivos de una versión de PipePipe en GitHub, con el archivo arm64-v8a resaltado">
  <img src="/screenshots/pipepipe-github-assets-5.7.1-api36.png" alt="Lista de los archivos de PipePipe en GitHub">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="70" y="1530" width="940" height="260" rx="28" />
    <circle class="callout-number" cx="960" cy="1530" r="42" /><text x="960" y="1530">1</text>
  </svg>
</div>

***1**: el archivo que sirve para casi todos los teléfonos y tabletas.*

Es la fuente que recibe primero las versiones nuevas.

### Obtainium

[Obtainium](https://github.com/ImranR98/Obtainium/releases) vigila GitHub por ti
e instala las actualizaciones, sin cuenta de tienda de aplicaciones. Añade
`https://github.com/InfinityLoop1308/PipePipe` como fuente y compara el
certificado de firma [de abajo](#verificar-el-apk) la primera vez.

### F-Droid e IzzyOnDroid

[F-Droid](https://f-droid.org/packages/InfinityLoop1309.NewPipeEnhanced/) e
[IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/InfinityLoop1309.NewPipeEnhanced)
eligen solos el archivo correcto para tu dispositivo. Una versión nueva puede
llegar allí un poco más tarde que a GitHub.

## Actualizar

Actualiza desde la fuente que usaste para la instalación. Tus suscripciones, tu
historial y tus ajustes se conservan; no hace falta desinstalar antes.

GitHub, F-Droid e IzzyOnDroid publican PipePipe con la misma firma, así que también
puedes cambiar de fuente sin desinstalar. Android solo se niega a volver a una versión
más antigua que la tuya: espera entonces a que la nueva fuente se ponga al día.

PipePipe puede avisarte cuando hay una versión nueva. Abre **Configuraciones >
Actualizaciones**: el primer interruptor muestra una notificación cuando la hay,
y **Buscar actualizaciones** la busca en ese momento. Solo te avisa, no instala
nada por su cuenta.

**Mostrar pre-lanzamientos**, en la misma pantalla, anuncia también las versiones
de prueba. Déjalo desactivado salvo que quieras probar una corrección concreta, y
haz antes una [copia de seguridad](./backup-and-restore).

## Verificar el APK

Esta comprobación opcional confirma que el archivo viene realmente de PipePipe. La firma
es la misma para todas las fuentes y todas las versiones.

**Con AppVerifier.** Copia estas dos líneas, toca **Verify APK File** y elige el archivo;
después toca **Verify from clipboard**. La respuesta debe ser **SUCCESS**. La página
[¿Es el PipePipe auténtico?](./official-app#_4-la-firma) lo muestra con imágenes, y hace lo
mismo con una aplicación ya instalada.

```text
InfinityLoop1309.NewPipeEnhanced
DE:C7:34:29:CE:25:63:27:5F:5E:D1:98:25:E4:46:52:B3:2B:36:3A:46:F3:8B:DF:F9:AD:6D:CD:E4:84:2D:88
```

**Con Obtainium.** Acepta el SHA-256 sin dos puntos como clave de firma permitida:

```text
dec73429ce2563275f5ed19825e44652b32b363a46f38bdff9ad6dcde4842d88
```

¿Se rechaza la instalación? Consulta [Configuración, actualizaciones
y copias](/es/issues/setup#problemas-de-instalacion).
