---
title: Historial de cambios
summary: Qué cambió en cada versión del ModLoader.
order: 9
---

# Historial de cambios

## 1.3.0 — 2026-12-16 (cliente + servidor, estable)

Descargas: [ZIP del cliente](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.3.0/ModLoader-Client-v1.3.0-vgame-0.0.9.zip) · [ZIP del servidor](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.3.0/ModLoader-Server-v1.3.0-vgame-0.0.9-Debug.zip). Para el juego **0.0.9-Debug**; no funciona con la 0.0.8-Debug (ahí usa la 1.2.1).

- **Los ítems tirados se ven** (vanilla y de mods), y los drops del servidor, los cofres y el ítem del cursor funcionan en la 0.0.9.
- **Los mobs y la mano se siguen viendo** detrás del menú de pausa y de los inventarios; la mano vacía es un brazo normal.
- **Inventarios nuevos con el estilo del juego.** Supervivencia: jugador, armadura, crafteo a mano, almacén y hotbar. Creativo: 8 pestañas, búsqueda y todos los ítems, también los de mods, más las casillas de armadura. Los corazones y el hambre se ocultan en creativo.
- **Manejo completo con el ratón** en todos los inventarios: arrastrar para repartir, clic derecho para dividir, Shift+clic, doble clic para juntar, teclas numéricas, Q / Ctrl+Q y clic fuera para tirar. Todo lo valida el servidor.
- **Armadura**, guardada por mundo en el servidor del ModLoader (el juego no tiene casillas de armadura).
- **Pantalla de crafteo nueva con diseño propio**: tarjetas de receta con lo que tienes y lo que falta, categorías, búsqueda, craftear 1 / x5 / Todo, una cola corta y recetas que se descubren al recoger sus ingredientes. Los mods registran recetas con `CraftingRecipes` como antes.
- **Protocolo ModLoader v2**: cliente y servidor negocian versión y funciones al entrar, y en servidores sin ModLoader se usan los clics nativos del juego. Mira los paquetes `net` en el Javadoc.
- **Menús y Opciones con el estilo del juego**, por categorías.
- Usa el nuevo SoundEngine del juego; un icono de ítem que falta ya no cierra el juego.

## 1.2.1 — 2026-12-14 (cliente + servidor, estable)

Descargas: [ZIP del cliente](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.2.1/ModLoader-Client-v1.2.1-vgame-0.0.8.zip) · [ZIP del servidor](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.2.1/ModLoader-Server-v1.2.1-vgame-0.0.8-Debug.zip). Para la **0.0.8-Debug publicada el 2026-12-14** (la que bajan ahora los launchers). El juego se actualizó con el mismo nombre de versión y la 1.2.0 solo funciona con la de octubre.

- El terreno vuelve a verse con el juego nuevo (guarda los chunks en un formato empaquetado nuevo).
- Los bloques del ModLoader (mesa de crafteo, cofre, cama...) ya no salen negros.
- El juego movió su API de plugins a `net.openvoxel.server.api`: ModLoader-Server y los mods de servidor en un jugador están actualizados. **Recompila tus plugins de servidor** contra el jar nuevo del juego.
- `-Dml.autojoin=<host>[:puerto]` entra a un servidor al arrancar, para probar mods.

## 1.2.0 — 2026-12-14 (cliente + servidor, estable)

Descargas: [ZIP del cliente](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.2.0/ModLoader-Client-v1.2.0-vgame-0.0.8.zip) · [ZIP del servidor](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.2.0/ModLoader-Server-v1.2.0-vgame-0.0.8-Debug.zip). Para el juego **0.0.8-Debug**. Todo lo de 1.2.0-pre1 (abajo), y además:

**Cliente**
- Las opciones incluyen los ajustes propios del juego: **Renderizador del juego** (OpenGL / Vulkan) y **Ajustes del juego...** (teclas, volumen, distancia de renderizado).
- Ya no crashea si el juego está en Vulkan: con el ModLoader el juego arranca en OpenGL y tu elección de Vulkan se guarda para jugar sin mods.
- Los mobs, los ítems en el suelo y el ítem en la mano vuelven a verse en primera persona (solo salían con F5).
- `ModContext.giveItem` usa el `/give` del servidor (el inventario antiguo del cliente ya no existe); `registerRecipe` queda obsoleto: las recetas se añaden en el servidor con `CraftingRecipes`.
- [Javadoc del cliente](javadoc/client/index.html) completo: todos los paquetes, primero la API de mods.

**Servidor**
- `CraftingRecipes` para plugins: `shaped(...)`, `remove(id)`, `ids()`; los jugadores conectados reciben las recetas nuevas al momento.
- [Javadoc del servidor](javadoc/server/index.html) completo: todos los paquetes, primero la API de plugins.

**Ambos**
- Los ZIP se descomprimen bien en Linux (en 1.2.0-pre1 las carpetas `logs`, `mods` y `plugins` salían como archivos).

## 1.2.0-pre1 — 2026-12-14 (cliente + servidor, beta)

Descargas: [ZIP del cliente](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.2.0-pre1/ModLoader-Client-v1.2.0-pre1-vgame-0.0.8.zip) · [ZIP del servidor](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.2.0-pre1/ModLoader-Server-v1.2.0-pre1-vgame-0.0.8-Debug.zip). Para el juego **0.0.8-Debug**. Actualiza el cliente y el servidor a la vez.

**Cliente**
- Funciona en 0.0.8-Debug y usa el **inventario nativo** del juego: ya no hay un inventario paralelo del ModLoader, así que los ítems no desaparecen, no se duplican ni se desincronizan con el servidor.
- Nueva pantalla de inventario (**I**) sobre el inventario nativo: clic, clic derecho, mayús + clic, **Q** para soltar (Ctrl+Q toda la pila) y teclas numéricas para cambiar con la barra rápida. Sustituye a la pantalla del juego, que en 0.0.8-Debug deja la ventana gris.
- **Crafteo** a través del servidor: **C** abre las recetas 2x2 en cualquier sitio y la mesa de crafteo las muestra todas. Primero las que puedes hacer; clic craftea 1, clic derecho 8, mayús todas.
- Las mesas de crafteo, los cofres (ventana de contenedor nativa, guardada con el mundo) y las camas se colocan y usan a través del servidor.
- **Los mods de servidor funcionan en un jugador**: el servidor integrado carga el núcleo del servidor ModLoader desde `instance/server` y los plugins de `instance/plugins`.
- Muestra los títulos, la action bar y el sidebar del servidor, y autocompleta sus comandos con Tab.
- El servidor suelta el loot de los mobs.
- **Permitir trucos** por mundo de un jugador (menú de pausa), guardado en la carpeta del mundo.
- Para desarrolladores: `-Dml.autostart=<mundo>` y `-Dml.autorun="/cmd1;/cmd2"`.

**Servidor**
- Hecho para 0.0.8-Debug: ejecuta el servidor del propio juego con el jar del juego sin modificar.
- Los ítems de mods se registran como **ítems nativos** (`ModItems`) y se sincronizan con cada cliente junto con sus texturas; `placesBlock(...)` hace que un ítem coloque un bloque del ModLoader.
- Loot de bloques: los minerales necesitan pico y sueltan su recurso, la hierba suelta tierra y las hojas a veces sueltan manzanas; en creativo no se suelta nada.
- `/clear [jugador] [ítem]`, recetas y crafteo validados por el servidor; el anfitrión de un jugador es OP.
## 1.1.0-pre3 — 2026-10-18 (cliente + servidor, beta)

Descargas: [ZIP cliente](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.1.0-pre3/ModLoader-Client-v1.1.0-pre3-vgame-0.0.8.zip) · [ZIP servidor](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.1.0-pre3/ModLoader-Server-v1.1.0-pre3-vgame-0.0.8.zip). Los mods con bloques nativos deben instalarse también en el servidor (`mods/`, con el agente en `agent/`).

**Mods**
- **Bloques nativos**: `ctx.nativeBlock("mimod:bloque_rubi")...register()` añade tipos de bloque reales del motor (registro al estilo Fabric/Forge): texturas, luz, translucidez, gravedad, dureza y herramientas; ids deterministas compartidos por cliente y servidor.
- El agente ModLoader funciona en servidores dedicados (`ModLoader-Server/agent/`) para que conozcan los bloques de los mods; `ctx.isServer()`.
- `registerRecipe` / `registerBlock` se pueden usar en `onLoad` (se aplican cuando el juego está listo).
- Javadoc completo de la API pública, publicado en [javadoc/client](javadoc/client/index.html) y [javadoc/server](javadoc/server/index.html).

- **/give** funciona como en Minecraft: los objetos van al inventario (se juntan), lo que sobra cae a tus pies, el objeto de la mano no se reemplaza y la cantidad llega a 2304; en servidores ModLoader necesita `openvoxel.command.give` (`.others` para otros jugadores).
- La plantilla de mod ya no llena el chat con la posición del jugador (ahora tiene un comando `/where`).

- El autocompletado con Tab sugiere los valores correctos para cada argumento (antes repetía la lista del primero).
- La lista de servidores muestra el **MOTD** de cada servidor ModLoader (dos líneas con colores) y su máximo real de jugadores.
- Código reorganizado en paquetes (`core`, `ui`, `item`, `world`, `net`...); la API de mods sigue en `com.happyuky7.openvoxelmoding.loader`, así que los mods siguen funcionando.

**Servidor**
- `gameplay.motd` ahora es el texto de la lista de servidores, como en Minecraft; el mensaje al entrar pasa a `gameplay.welcome-message` (las configuraciones antiguas siguen funcionando).
- **Cambio incompatible para plugins**: `Permissions` se movió a `com.happyuky7.openvoxelmoding.server.permissions.Permissions`. El código está dividido en paquetes (`command`, `listener`, `tablist`, `config`...).
- `header`/`footer` de la tab list pueden ser listas YAML o texto con `\n`: varias líneas cada uno.
- `/give [jugador] <objeto> [cantidad]` con permisos.
- Los scripts de arranque cargan el agente desde `agent/` y solo despliegan a `plugins/` los jars de `mods/` con `plugin.yml`.

## 1.1.0-pre2 — 2026-10-18 (cliente + servidor, beta)

Descargas: [ZIP del cliente](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.1.0-pre2/ModLoader-Client-v1.1.0-pre2-vgame-0.0.8.zip) · [ZIP del servidor](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.1.0-pre2/ModLoader-Server-v1.1.0-pre2-vgame-0.0.8.zip). Actualiza cliente y servidor a la vez: los modos de juego, los permisos y la tab list necesitan ambos.

**Cliente**
- Los bloques del ModLoader son **bloques de verdad**: su id va en el estado del bloque, así que el renderizado de chunks los dibuja con la iluminación del mundo, el guardado los conserva y en servidores los ven los demás jugadores con ModLoader. Los bloques de mundos de la 1.1.0-pre1 se actualizan solos.
- Registro de bloques con id con namespace (`modloader:chest`, `mimod:bloque_rubi`) y `ModContext.registerBlock` para mods.
- Pantalla de muerte con *Reaparecer* / *Menú principal*, causas reales, objetos soltados donde mueres (supervivencia). Reaparecer funciona también con muertes que el servidor no conoce.
- Pick block (clic central) como en Minecraft: selecciona el slot que ya lo tiene, lo saca del inventario en supervivencia y nunca borra el objeto que tenías.
- Errores de conexión explicados (otra build del juego, sesión, rechazada, tiempo agotado) y el menú principal muestra la build y el protocolo reales.
- El menú principal usa el fondo, logo y botones propios de OpenVoxel.

**Servidor**
- Sistema de permisos: operadores (`/op`, `/deop`, `ops.yml`), nodos por defecto en `permissions.yml`, cada comando protegido por un nodo, `/perms check|reload` y una API `Permissions` pública para plugins (el soporte de LuckPerms se está construyendo sobre ella).
- `/gamemode` lo decide el servidor para clientes ModLoader (por defecto solo ops).
- Tab list configurable en `tablist.yml` (cabecera, pie y formato de nombres con prefijos).
- `server.properties.yml` → `gameplay`: nombre del servidor, mensaje de entrada, modo por defecto, máximo de jugadores y whitelist.
- `/msg`, `/spawn`, `/setspawn`, `/warp`, `/setwarp`, `/delwarp`, `/warps`, `/whitelist`.

## 1.1.0-pre1 — 2026-10-18 (cliente, beta)

> Pre-release para pruebas. La 1.1.0 final añadirá la parte de servidor (operadores, `/gamemode` solo para ops, `tablist.yml`, spawn/warps).

Descarga: [ModLoader-Client-v1.1.0-pre1-vgame-0.0.8.zip](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.1.0-pre1/ModLoader-Client-v1.1.0-pre1-vgame-0.0.8.zip)

**Jugabilidad**
- Las antorchas funcionan como en Minecraft: se pegan a las paredes (modelo inclinado), necesitan un bloque sólido debajo o detrás, se caen (soltando el objeto en supervivencia) al romper ese bloque, y poner un bloque sobre una antorcha lo coloca al lado en vez de reemplazarla.
- Mobs en el cliente: los cerdos pasean por la hierba de día, los zombis aparecen en la oscuridad y persiguen/atacan al jugador en supervivencia. Golpéalos con clic izquierdo (las espadas hacen más daño); los cerdos sueltan chuletas y los zombis carne podrida. `/mobs <on|off|clear|count|spawn [pig|zombie]>`. Solo existen en tu cliente (no se sincronizan en servidores).
- Libro de recetas (botón del libro junto a la rejilla) en el inventario y la mesa de crafteo: primero las crafteables, clic para rellenar la rejilla, "Mostrar todo" para ver todas con los ingredientes que faltan.
- Inventario creativo con pestañas con icono estilo Minecraft: Bloques, Herramientas, Combate, Comida, Materiales y tu Inventario (almacén + armadura). En creativo también se ven las cantidades.
- El clic derecho en los slots coge la mitad / suelta uno, como en Minecraft.
- `/clear` vacía la hotbar y el inventario.

**Interfaz**
- Autocompletado con ventana de sugerencias: comandos, sus argumentos (modos de juego, objetos, idiomas, jugadores…) y nombres de jugadores; Arriba/Abajo eligen, Tab rota.
- Lista de jugadores manteniendo Tab (remapeable), con cabecera/pie de los servidores ModLoader.
- Fix: los botones de los menús no respondían con la ventana maximizada o en pantalla completa (el motor mantenía la cámara a 1280x720 hasta un evento de redimensionado).
- Pose del brazo en primera persona más parecida a Minecraft; el cofre ahora se dibuja con sus propias texturas (antes parecía un tronco).

**Servidores**
- Nuevo canal de control: al entrar en un servidor ModLoader el cliente se anuncia (`/mlhello`) y el servidor puede fijar el modo de juego, enviar su lista de comandos y la tab list. En esos servidores `/gamemode` lo decide el servidor (comprobación de operador) — la parte del servidor llega con la 1.1.0 final.

**API de mods**
- `ModContext.setHotbarSlot(int)`.

## 1.0.0 — 2026-10-12

- Primera versión pública: loader de cliente (agente Java), plugin núcleo de servidor, ejemplos, web de docs. Ver las [notas de la 1.0.0](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/tag/v1.0.0).
