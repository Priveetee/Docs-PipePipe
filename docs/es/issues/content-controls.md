# Filtros, comentarios y subtítulos

## Una palabra clave no oculta nada

Abre **Configuraciones > Filtro de Contenido > Palabras clave bloqueadas** y comprueba estos
puntos:

1. **Una entrada por palabra clave.** Toca **+** para cada una. Una línea como
   `trailer, teaser` busca exactamente ese texto, con la coma.
2. **Aplicar filtros a** debe incluir el lugar donde todavía ves el vídeo: búsqueda,
   vídeos relacionados, canales, listas.
3. Actualiza la lista: lo que ya estaba cargado no cambia.

![Ajustes de Filtro de Contenido](/screenshots/pipepipe-content-filter-5.5.0-api36.png)

Para bloquear varias palabras en una sola línea, escríbelas entre barras y sepáralas
con una barra vertical: `/trailer|teaser/`.

![Añadir una entrada que bloquea dos palabras a la vez](/screenshots/pipepipe-filter-add-regex-5.5.0-api36.png)

Las palabras clave se comparan con el título que recibe PipePipe. Cuando YouTube
[traduce un título](./interface-and-language#los-titulos-de-los-videos-estan-en-otro-idioma),
puede que la palabra que bloqueaste no esté en él.

## Ocultar los Shorts

Activa **Configuraciones > Filtro de Contenido > Filtrar vídeos cortos**. Funciona en YouTube.
En el feed de suscripciones, algunos Shorts pueden pasar con el
[modo rápido](./library-and-feeds#modo-rapido-o-modo-normal), que no los reconoce.

## Bloquear un canal

Mantén pulsado uno de sus vídeos y elige **Añadir canal a la lista de bloqueos**.

- **No cancela tu suscripción** y no quita nada de tu historial. Puedes desbloquear el
  canal sin perder nada.
- **La página de un canal bloqueado sigue cerrada**, aunque hayas quitado todos los
  lugares de **Aplicar filtros a**. Para abrirla, quita el canal de **Canales
  bloqueados** o de **ID de canales bloqueados**.
- Un canal bloqueado por su nombre vuelve si cambia de nombre. Bloquearlo desde el menú
  de pulsación larga es más seguro: PipePipe guarda entonces su ID cuando puede.

## Un canal solo muestra unos pocos vídeos

Cuando tus filtros ocultan la mayoría de los vídeos de una página, PipePipe puede
detenerse antes de cargar el resto. Quita los vídeos de canal de **Aplicar filtros a** y
abre el canal de nuevo. Si aparece todo, uno de tus filtros es demasiado amplio: vuelve
a activarlos uno por uno.

Un filtro no puede aplicarse a un solo canal: las entradas son las mismas en todas
partes.

## Comentarios

- **Faltan comentarios.** Mira la segunda parte de **Configuraciones > Filtro de Contenido**:
  palabras clave bloqueadas, nombres de usuario bloqueados y **Me gusta mínimos**, que
  debe ser `0` para mostrarlo todo.
- **Un mensaje dice que se filtraron comentarios.** Tus filtros ocultaron todos los de
  la página.
- **No hay ningún comentario.** Puede que el autor los haya desactivado. Comprueba la
  página en un navegador.

Los comentarios que se desplazan sobre el vídeo en BiliBili y NicoNico tienen sus
propios ajustes; consulta
[Chat en vivo y danmaku](/es/user-guide/core-features#chat-en-vivo-y-danmaku).

## Subtítulos

- **La traducción automática aparece en gris.** Necesita una cuenta de YouTube;
  consulta [Cuentas y servicios](./accounts-and-services).
- **No se ofrece ningún subtítulo.** Puede que el vídeo no tenga. Compruébalo en un
  navegador.
- **Son demasiado pequeños o se leen mal.** Abre **Configuraciones > Reproductor >
  Subtítulos** y reinicia la aplicación.

## Informar de un problema de filtro

Copia la entrada exactamente como la escribiste y di dónde sigue apareciendo el vídeo.
Añade la dirección del vídeo y si **Aplicar filtros a** incluye ese lugar.
