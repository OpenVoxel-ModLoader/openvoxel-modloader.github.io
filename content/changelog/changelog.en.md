---
title: Changelog
summary: What changed in each ModLoader release.
order: 9
---

# Changelog

## 1.3.0 — 2026-12-16 (client + server, stable)

Downloads: [client ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.3.0/ModLoader-Client-v1.3.0-vgame-0.0.9.zip) · [server ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.3.0/ModLoader-Server-v1.3.0-vgame-0.0.9-Debug.zip). For game **0.0.9-Debug**; it does not work with 0.0.8-Debug (use 1.2.1 there).

- **Dropped items are visible** (vanilla and mod items), and server drops, chests and the cursor stack work on 0.0.9.
- **Mobs and the hand keep rendering** behind the pause menu and inventories; the empty hand is a normal arm.
- **New inventories in the game's style.** Survival: player preview, armor, hand crafting, storage and hotbar. Creative: 8 tabs, search and every item including mod items, plus armor slots. Hearts and hunger are hidden in Creative.
- **Full mouse handling** in every inventory: drag to spread, right-click split, shift-click quick move, double-click collect, number keys, Q / Ctrl+Q, click outside to drop. All server-authoritative.
- **Armor**, kept per world by the ModLoader server (the game has no armor slots).
- **New crafting screen with its own design**: recipe cards with have/need counts, categories, search, craft 1 / x5 / All, a short queue, and recipes discovered as you collect their ingredients. Mods register recipes with `CraftingRecipes` as before.
- **ModLoader protocol v2**: client and server negotiate a version and features at join, with a fallback to the game's own slot clicks on servers without ModLoader. See the `net` packages in the Javadoc.
- **Menus and Options in the game's style**, with categories.
- Uses the game's new SoundEngine; a missing item icon no longer crashes the game.

## 1.2.1 — 2026-12-14 (client + server, stable)

Downloads: [client ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.2.1/ModLoader-Client-v1.2.1-vgame-0.0.8.zip) · [server ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.2.1/ModLoader-Server-v1.2.1-vgame-0.0.8-Debug.zip). For the **0.0.8-Debug build published on 2026-12-14** (the one launchers download now). The game was updated under the same version name, and 1.2.0 only works with the October build.

- Terrain is visible again with the new game build (it stores chunks in a new packed format).
- ModLoader blocks (crafting table, chest, bed...) no longer show up black.
- The game moved its plugin API to `net.openvoxel.server.api`: ModLoader-Server and singleplayer server mods are updated. **Recompile your server plugins** against the new game jar.
- `-Dml.autojoin=<host>[:port]` joins a server at launch, for testing mods.

## 1.2.0 — 2026-12-14 (client + server, stable)

Downloads: [client ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.2.0/ModLoader-Client-v1.2.0-vgame-0.0.8.zip) · [server ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.2.0/ModLoader-Server-v1.2.0-vgame-0.0.8-Debug.zip). For game **0.0.8-Debug**. Everything in 1.2.0-pre1 (below), plus:

**Client**
- Options now include the game's own settings: **Game renderer** (OpenGL / Vulkan) and **Game settings...** (key binds, volume, render distance).
- No more crash when the game is set to Vulkan: with the ModLoader the game starts on OpenGL, and your Vulkan choice is kept for playing without mods.
- Mobs, dropped items and the item in your hand show in first person again (they only appeared with F5).
- `ModContext.giveItem` goes through the server's `/give` (the old client inventory no longer exists); `registerRecipe` is deprecated: add recipes on the server with `CraftingRecipes`.
- Full [client Javadoc](javadoc/client/index.html): every package, the mod API first.

**Server**
- `CraftingRecipes` for plugins: `shaped(...)`, `remove(id)`, `ids()`; online players get new recipes right away.
- Full [server Javadoc](javadoc/server/index.html): every package, the plugin API first.

**Both**
- The ZIPs unzip correctly on Linux (the `logs`, `mods` and `plugins` folders came out as files in 1.2.0-pre1).

## 1.2.0-pre1 — 2026-12-14 (client + server, beta)

Downloads: [client ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.2.0-pre1/ModLoader-Client-v1.2.0-pre1-vgame-0.0.8.zip) · [server ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.2.0-pre1/ModLoader-Server-v1.2.0-pre1-vgame-0.0.8-Debug.zip). For game **0.0.8-Debug**. Update the client and the server together.

**Client**
- Works on 0.0.8-Debug and uses the game's **native inventory**: no more parallel ModLoader inventory, so items no longer vanish, duplicate or desync with the server.
- New inventory screen (**I**) on the native inventory: click, right click, shift click, **Q** to drop (Ctrl+Q the whole stack), number keys to swap with the hotbar. It replaces the game's inventory screen, which turns the window grey on 0.0.8-Debug.
- **Crafting** through the server: **C** opens 2x2 recipes anywhere, a crafting table shows all of them. Craftable recipes first; click crafts 1, right click 8, shift all.
- Crafting tables, chests (native container window, saved with the world) and beds are placed and used through the server.
- **Server mods run in singleplayer**: the integrated server loads the ModLoader server core from `instance/server` and the plugins in `instance/plugins`.
- Shows the server's titles, action bar and sidebar, and completes server commands with Tab.
- Mob loot is dropped by the server.
- **Allow cheats** per singleplayer world (pause menu), saved in the world folder.
- For developers: `-Dml.autostart=<world>` and `-Dml.autorun="/cmd1;/cmd2"`.

**Server**
- Built for 0.0.8-Debug: runs the game's own server with the unmodified game jar.
- Mod items are registered as **native items** (`ModItems`), synced to every client with their textures; `placesBlock(...)` makes an item place a ModLoader block.
- Block loot: ores need a pickaxe and drop their resource, grass drops dirt, leaves sometimes drop apples; nothing drops in creative.
- `/clear [player] [item]`, recipes and crafting validated by the server, the singleplayer host is OP.
## 1.1.0-pre3 — 2026-10-18 (client + server, beta)

Downloads: [client ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.1.0-pre3/ModLoader-Client-v1.1.0-pre3-vgame-0.0.8.zip) · [server ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.1.0-pre3/ModLoader-Server-v1.1.0-pre3-vgame-0.0.8.zip). Mods with native blocks must be installed on the server too (`mods/`, with the agent in `agent/`).

**Mods**
- **Native blocks**: `ctx.nativeBlock("mymod:ruby_block")...register()` adds real engine block types (Fabric/Forge-style registration): textures, light, translucency, gravity, hardness and tools; deterministic type ids shared by client and server.
- The ModLoader agent runs on dedicated servers (`ModLoader-Server/agent/`) so servers know mod blocks; `ctx.isServer()`.
- `registerRecipe` / `registerBlock` are safe in `onLoad` (applied when the game is ready).
- Complete Javadoc for the public API, published at [javadoc/client](javadoc/client/index.html) and [javadoc/server](javadoc/server/index.html).

- **/give** works like Minecraft: items go into the inventory (stacking), the rest drops at your feet, the held item is never replaced, counts up to 2304; on ModLoader servers it needs `openvoxel.command.give` (`.others` for other players).
- The mod template no longer spams the chat with the player position (it has a `/where` command instead).

- Tab completion suggests the right values for every argument (it used to repeat the first argument's list).
- The server list shows each ModLoader server's **MOTD** (two colored lines) and its real max players.
- Code reorganized into packages (`core`, `ui`, `item`, `world`, `net`...); the mod API stays in `com.happyuky7.openvoxelmoding.loader`, so mods keep working.

**Server**
- `gameplay.motd` is now the server list text, like Minecraft; the join message moved to `gameplay.welcome-message` (old configs keep working).
- **Breaking for plugins**: `Permissions` moved to `com.happyuky7.openvoxelmoding.server.permissions.Permissions`. The code is split into packages (`command`, `listener`, `tablist`, `config`...).
- Tab list `header`/`footer` can be YAML lists or text with `\n`: several lines each.
- `/give [player] <item> [count]` with permissions.
- Start scripts load the agent from `agent/` and only deploy jars with `plugin.yml` from `mods/` to `plugins/`.

## 1.1.0-pre2 — 2026-10-18 (client + server, beta)

Downloads: [client ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.1.0-pre2/ModLoader-Client-v1.1.0-pre2-vgame-0.0.8.zip) · [server ZIP](https://github.com/OpenVoxel-ModLoader/ModLoader-Server/releases/download/v1.1.0-pre2/ModLoader-Server-v1.1.0-pre2-vgame-0.0.8.zip). Update the client and the server together: game modes, permissions and the tab list need both.

**Client**
- ModLoader blocks are **real blocks**: their id is stored in the block state, so the chunk renderer draws them with world lighting, the world save keeps them and other ModLoader players on a server see them. Blocks from 1.1.0-pre1 worlds are upgraded automatically.
- Block registry with namespaced ids (`modloader:chest`, `mymod:ruby_block`) and `ModContext.registerBlock` for mods.
- Death screen with *Respawn* / *Title screen*, real death causes, items dropped where you die (survival). Respawn also works for deaths the server does not know about.
- Pick block (middle click) works like Minecraft: selects the slot that already has the block, takes it from the inventory in survival, never deletes the held item.
- Clearer connection errors (different game build, session, refused, timeout) and the main menu shows the real launcher build and protocol.
- Main menu uses OpenVoxel's own backdrop, logo and buttons.

**Server**
- Permission system: operators (`/op`, `/deop`, `ops.yml`), default nodes in `permissions.yml`, every command protected by a node, `/perms check|reload`, and a public `Permissions` API for plugins (LuckPerms support is being built on it).
- `/gamemode` is decided by the server for ModLoader clients (ops only by default).
- Tab list configurable in `tablist.yml` (header, footer, name format with prefixes).
- `server.properties.yml` → `gameplay`: server name, join message, default game mode, max players, whitelist.
- `/msg`, `/spawn`, `/setspawn`, `/warp`, `/setwarp`, `/delwarp`, `/warps`, `/whitelist`.

## 1.1.0-pre1 — 2026-10-18 (client, beta)

> Pre-release for testing. The final 1.1.0 will add the server side (operators, `/gamemode` only for ops, `tablist.yml`, world spawn/warps).

Download: [ModLoader-Client-v1.1.0-pre1-vgame-0.0.8.zip](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/download/v1.1.0-pre1/ModLoader-Client-v1.1.0-pre1-vgame-0.0.8.zip)

**Gameplay**
- Torches behave like Minecraft: they attach to walls (tilted model), need a solid block below or behind them, pop off (dropping the item in survival) when that block is broken, and a block placed on a torch goes next to it instead of replacing it.
- Client-side mobs: pigs wander on grass by day, zombies spawn in the dark and chase/attack the player in survival. Hit them with the left button (swords deal more damage); pigs drop porkchops, zombies rotten flesh. `/mobs <on|off|clear|count|spawn [pig|zombie]>`. Mobs live only on your client (not synced on servers).
- Recipe book (book button next to the crafting grid) in the inventory and the crafting table: craftable recipes first, click to fill the grid, "Show all" to see every recipe with the missing ingredients.
- Creative inventory with Minecraft-style icon tabs: Blocks, Tools, Combat, Food, Materials and your Inventory (storage + armor). Stack counts are shown in creative too.
- Right click in slots now picks up half / drops one, like Minecraft.
- `/clear` empties the hotbar and inventory.

**Interface**
- Tab completion with a suggestion popup: commands, their arguments (game modes, items, languages, players…) and player names; Up/Down pick, Tab cycles.
- Player list while holding Tab (rebindable), with header/footer from ModLoader servers.
- Fix: menu buttons did not react when the window was maximized or fullscreen (the engine kept its 1280x720 camera until a resize event).
- First-person arm pose closer to Minecraft; chest tile is now drawn with its own textures (it used to look like a log).

**Servers**
- New control channel: when the client joins a ModLoader server it announces itself (`/mlhello`) and the server can set the game mode, send its command list and the tab list. `/gamemode` on such servers is decided by the server (operator check) — the server-side part ships with the final 1.1.0.

**Mod API**
- `ModContext.setHotbarSlot(int)`.

## 1.0.0 — 2026-10-12

- First public release: client loader (Java agent), server core plugin, examples, docs site. See the [1.0.0 release notes](https://github.com/OpenVoxel-ModLoader/ModLoader-Client/releases/tag/v1.0.0).
