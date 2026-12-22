# Plugins

Para elegir las funciones, entender el comportamiento de la app e instalar tu plugin en local, empieza por la [guía de plugins](/es/plugin-guide/).

Un servicio ya no tiene que vivir en el extractor. Un **plugin** es un paquete
aparte que añade un `StreamingService` a la app en tiempo de ejecución. SoundCloud,
PeerTube, media.ccc.de y Bandcamp salieron así del extractor; se publican como los
plugins integrados oficiales. YouTube, BiliBili y NicoNico siguen en el extractor.

::: warning Los plugins se ejecutan con los permisos de la app
Un plugin es código descargado de un repositorio y ejecutado dentro de PipePipe.
Nadie revisa los plugins de terceros, así que la app pide confirmación antes de
activarlos y solo conviene instalar plugins de autores de confianza.
:::

## El contrato {#el-contrato}

Un plugin implementa una sola interfaz,
[`PipePipePlugin`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/plugin/PipePipePlugin.java):

```java
public interface PipePipePlugin {
    int API_VERSION_MAJOR = 1;
    int API_VERSION_MINOR = 3;

    @Nonnull
    StreamingService createService(int serviceId, @Nonnull PluginContext context);
}
```

El host instancia la clase indicada en `entryClass` con un constructor público sin
argumentos y llama a `createService` una vez por proceso. El `serviceId` debe pasarse
sin cambios al constructor de `StreamingService`. `PluginContext` da al plugin su id y
un almacén `PluginPreferences` privado, donde viven los valores de sus ajustes
declarados.

A partir de ahí, el plugin es un servicio normal: manejadores de enlaces y extractores
detrás de los mismos métodos de `StreamingService` que uno integrado, consulta
[Añadir un servicio](./adding-a-service).

## Identificadores de servicio {#identificadores-de-servicio}

[`ServiceList`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/ServiceList.java)
guarda los servicios integrados, YouTube (0), BiliBili (5) y NicoNico (6), y acepta
servicios registrados en tiempo de ejecución con `register()`. Los ids 1 a 4 siguen
reservados para los antiguos servicios integrados: sus plugins declaran
`legacyServiceId`, así que las suscripciones, el historial y las listas guardados con
el id antiguo siguen funcionando. Cualquier otro plugin recibe un id a partir de 1000
(`FIRST_DYNAMIC_PLUGIN_ID`), calculado por la app a partir de un hash de su
`pluginId`. El id es por tanto el mismo en cada dispositivo e instalación, lo que
mantiene legible una copia de seguridad en otro lugar; es también una razón más para
no cambiar nunca `pluginId`. Un plugin cuyo id ya está ocupado por otro cargado se
rechaza.

Como un hash no permite recuperar el plugin, la app registra en su base de datos qué
plugin posee cada id de servicio, de modo que las copias de seguridad lo incluyen.
Cuando hay suscripciones o listas guardadas que pertenecen a un servicio que no está
cargado, por ejemplo tras una actualización que sacó un servicio del extractor o tras
importar una copia de seguridad,
[`MissingPluginHelper`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/plugin/MissingPluginHelper.kt)
indica al usuario qué plugins necesitan esos datos.

## `plugin.json` {#plugin-json}

Cada paquete lleva un manifiesto, validado por
[`PluginManifest`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/plugin/PluginManifest.java):

| Campo | Obligatorio | Significado |
| --- | --- | --- |
| `pluginId` | sí | Id en dominio inverso. No lo cambies nunca después de publicar. |
| `name` | sí | Debe coincidir con el nombre del `StreamingService`. |
| `versionCode`, `versionName` | sí | Aumenta `versionCode` en cada publicación. |
| `apiVersion` | sí | `major.minor` de la API de plugins. El host carga la misma versión mayor con una menor que no supere la suya; esta guía cubre la `1.3`. |
| `author` | sí | Se muestra en la lista de plugins. |
| `entryClass` | sí | Clase que implementa `PipePipePlugin`. |
| `legacyServiceId` | no | Solo para los antiguos servicios integrados. |
| `description` | no | Se muestra a los usuarios. |
| `icon` | no | PNG o WebP cuadrado y de un solo color, 512 px como máximo; la app lo tiñe. |
| `issueUrl` | no | Página `https` donde los usuarios informan de los fallos del plugin, 512 caracteres como máximo. La app enlaza a ella desde el plugin y desde sus informes de error. |
| `settings` | no | Ajustes que la app muestra para el plugin: `string`, `boolean`, `select` y `multiselect`. |
| `login` | no | Inicio de sesión por cookie o introducción manual de un token, con [usos de la cuenta](/es/plugin-guide/settings#which-features-need-an-account) opcionales. |
| `theme` | no | Colores primarios `light` y `dark` aplicados mientras el servicio está seleccionado. |

## Paquetes y repositorios {#paquetes-y-repositorios}

Un paquete es un archivo `.ppp`: un zip que es a la vez un jar de JVM (archivos
`.class`) y un contenedor dex de Android (`classes.dex`), con `plugin.json` en la
raíz. Los repositorios publican un `index.json` que lista cada paquete con su SHA-256
y una firma Ed25519 de ese resumen. La app fija la clave pública de un plugin en la
primera instalación y rechaza las actualizaciones firmadas con otra clave, así que el
autor debe firmar cada publicación con la misma clave. Los paquetes tienen un límite
de 32 MB.

La app conoce dos repositorios:
[PipePipe-builtin-plugins](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins),
el oficial, siempre listado mientras los plugins están activados; y
[awesome-pipepipe-plugins](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins),
una lista de la comunidad que se añade con un toque. Cualquier otro repositorio
`https` se puede añadir por su URL. Instalar, actualizar o quitar un plugin tiene
efecto tras reiniciar, porque un cargador de clases no se puede descargar.

Un repositorio puede retirar un plugin con una lista `revoked` en su `index.json`: un
`pluginId`, un `maxVersionCode` opcional (todas las versiones si falta) y un `reason`
opcional que se muestra al usuario. En cada inicio, la app consulta los dos repositorios
anteriores y el de origen de cada plugin; lo que encuentra se aplica en el inicio
siguiente. Un plugin revocado ya no se puede instalar ni cargar.

## Lo que un servicio puede declarar {#lo-que-un-servicio-puede-declarar}

El trabajo de plugins añadió a `StreamingService` y `Stream` algunos puntos de
extensión que también pueden usar los servicios integrados:

- `getInfoCacheExpirationMillis()`: cuánto tiempo quedan en la caché del cliente las
  infos extraídas, una hora por defecto. Redefínelo cuando las URL de los flujos
  caducan pronto.
- `getImageRequestHeaders(url)`: cabeceras como `Referer` que el cliente envía al
  cargar una imagen del servicio. Se llama para cada imagen, así que debe ser ligera y
  sin red.
- `Stream.setRequestHeaders()` y `Stream.setCacheable()`: las cabeceras que el
  reproductor debe enviar en cada petición de medios de un flujo, y si puede
  guardarlo en caché.
- `ServiceInstances`: una interfaz opcional para servicios servidos por instancias
  intercambiables, como PeerTube. La app solo muestra un selector de instancia para
  los servicios que la implementan; el servicio valida, normaliza y guarda sus
  instancias por sí mismo.

## Escribir un plugin {#escribir-un-plugin}

Parte de
[PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate).
Compila contra la rama `main` del extractor a través de JitPack (o contra un clon
local con `extractorDir` en `local.properties`), necesita el JDK 25 y el SDK de
Android (`build-tools;37.0.0`, `platforms;android-36`), y construye y firma el
paquete:

```sh
./gradlew :tools:genKey   # una vez; mantén signing.key en secreto
./gradlew :tools:index    # build/repo/<name>-<versionCode>.ppp e index.json
```

El paquete solo contiene tu propio código. El extractor, nanojson, jsoup,
commons-lang3 y spotbugs-annotations los aporta la app en tiempo de ejecución;
la plantilla no empaqueta otras bibliotecas. Consulta la
[compatibilidad en ejecución](/es/plugin-guide/testing#separate-build-problems-from-device-problems).

Para publicar, aloja el `.ppp` en una URL `https` estable y abre una pull request en
awesome-pipepipe-plugins con la entrada del índice y un enlace al código fuente. No
se aceptan plugins de código cerrado. Los plugins integrados buscan mantenedores; las
preguntas van a la
[discusión #3080](https://github.com/InfinityLoop1308/PipePipe/discussions/3080).

## Referencias {#referencias}

- [Paquete de la API de plugins](https://github.com/InfinityLoop1308/PipePipeExtractor/tree/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/plugin)
- [Formato de los paquetes y verificación](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/plugin/PluginPackage.java)
- [Gestor de plugins en la app](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/plugin/PluginManager.kt)
- [Plugins integrados](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins/tree/08aa41586b21064a807db2cedd9125c4ff35501f)
