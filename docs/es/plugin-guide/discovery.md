# Búsqueda, listas y listas de reproducción

Da una forma de llegar al primer elemento sin conocer su URL. Para un archivo, empieza por la búsqueda. En un servicio de directos, un kiosco **En directo** puede ser más útil que un buscador que obliga a saber el nombre de un emisor.

## Elige el punto de entrada adecuado {#choose-the-right-entry-point}

| Lo que pide la gente | Función | Qué devolver |
| --- | --- | --- |
| ¿Qué hay hoy? | Kiosco | Una lista como **En directo** o **Últimos conciertos**. |
| ¿Dónde está este artista? | Resultados de canales | Un enlace al artista, aunque no esté en directo. |
| ¿En qué conciertos suena esta canción? | Resultados de flujos | Enlaces a las grabaciones que coinciden. |
| ¿Puedo escuchar un álbum entero? | Resultados de listas | Las pistas en el orden previsto por el sitio. |
| ¿Qué veo después? | Elementos relacionados | Otras grabaciones, sin enlaces alternativos a la actual. |

## Crea un kiosco a partir de una búsqueda {#kiosks}

Un kiosco puede ser una búsqueda con las opciones ya elegidas. Quien abre **Últimos conciertos** quiere explorar enseguida, sin escribir una palabra clave. A menudo puedes ofrecer esa lista aunque el sitio no tenga una API específica para su portada.

| Punto de entrada | Consulta | Filtro | Orden |
| --- | --- | --- | --- |
| Buscar Alice | `Alice` | Grabaciones | Relevancia |
| Últimos conciertos | Sin palabra clave | Grabaciones | Más recientes primero |
| En directo | Sin palabra clave | En directo ahora | Más espectadores primero |

Estos ejemplos suponen que la búsqueda del sitio acepta esas combinaciones. Si exige una palabra clave, una consulta fija como `jazz` ordenada por fecha podría alimentar **Últimos conciertos de jazz**. Usa un título que describa lo que la consulta devuelve de verdad.

Registra la lista en `KioskList`. El extractor del kiosco y el de búsqueda pueden compartir la petición, la lectura de los resultados y la paginación. El kiosco aporta sus propias opciones fijas en cada página, así que buscar Alice en otro sitio no cambia lo que sigue en **Últimos conciertos**. Las dos listas deben abrir la misma URL para la misma actuación.

## Separa los nombres de los enlaces {#keep-names-separate-from-links}

Una respuesta de búsqueda puede contener un nombre visible `Riot Games`, un identificador de cuenta `riotgames` y un id numérico. Muestra el primero y construye el enlace del canal con el identificador que el sitio acepta de verdad. Escapar el espacio no convierte un nombre visible en un identificador de cuenta. Un [fallo de búsqueda real](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins/pull/1#issuecomment-6671995710) lo dejó claro.

Una consulta con `&` o `+` debe llegar al sitio tal como se escribió. Un nombre en la respuesta puede contener espacios o caracteres no latinos aunque la consulta sea ASCII. Si un elemento no tiene un enlace utilizable, sáltalo y conserva los demás. Si no se puede leer toda la respuesta, informa del fallo para que se distinga de una búsqueda sin resultados.

## Da a cada fila información suficiente {#give-each-row-enough-information}

Una lista puede aparecer en la búsqueda, en una lista de reproducción o en el feed de suscripciones sin que nadie abra la página de detalle. Devuelve el enlace estable, el tipo y el título. Incluye la miniatura, el enlace al autor, la duración y la fecha de publicación cuando existan. Una etiqueta como «ayer» no sustituye a una fecha que la app pueda comparar.

Prefiere los datos que ya están en el listado. Si una página de 30 resultados necesita 31 peticiones, mira si existe una petición por lotes o si un campo opcional que falta puede esperar a que se abra el elemento.

## Mantén la misma búsqueda entre páginas {#keep-the-same-search-across-pages}

Imagina que alguien elige **Grabaciones** y luego **Más antiguas primero**. La segunda página debe continuar esa consulta en el mismo orden. Lleva con la página la consulta, los filtros, el orden y el cursor del servidor si lo hay. Un cursor guardado en el servicio, que es compartido, se puede sobrescribir cuando alguien abre otra búsqueda.

Una primera página repetida suele significar que la petición siguiente perdió su cursor. Un cambio repentino a resultados populares apunta a un filtro o un orden que falta. Cuando no haya continuación, termina la lista. Una página corta puede significar solo que se filtraron algunos elementos.

Las sugerencias de búsqueda son opcionales. Ofrecen completar el texto mientras se escribe, antes de que la app envíe la búsqueda completa.

## Listas, comentarios y respuestas {#playlists-comments-and-replies}

Un álbum o una gira es una colección ordenada. Conserva el orden de las pistas entre páginas. Una canción repetida puede ser intencionada, así que eliminar duplicados por título puede hacer desaparecer un bis. Abre la última pista y comprueba que reproduce la versión que figura en el álbum.

Las respuestas necesitan su propia continuación en cada hilo. Cargar más bajo un comentario no debe tocar los demás hilos. Si los comentarios no se cargan, la grabación debe seguir reproduciéndose.
