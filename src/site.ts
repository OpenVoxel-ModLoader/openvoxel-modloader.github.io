/** Release links in one place: "latest" always resolves to the newest stable release on GitHub. */
const ORG = 'https://github.com/OpenVoxel-ModLoader';
const GAME = '0.0.9';

function client(version: string, tag?: string) {
  const base = tag ? `${ORG}/ModLoader-Client/releases/download/${tag}` : `${ORG}/ModLoader-Client/releases/latest/download`;
  return { zip: `${base}/ModLoader-Client-v${version}-vgame-${GAME}.zip`, jar: `${base}/ModLoader-v${version}-vgame-${GAME}-client.jar` };
}
/** Since 1.2.0 the server bundle is built for one game build: `game` is e.g. `0.0.8-Debug`. */
function server(version: string, tag?: string, game: string = GAME) {
  const base = tag ? `${ORG}/ModLoader-Server/releases/download/${tag}` : `${ORG}/ModLoader-Server/releases/latest/download`;
  return { zip: `${base}/ModLoader-Server-v${version}-vgame-${game}.zip`, jar: `${base}/ModLoader-v${version}-vgame-${game}-server.jar` };
}

/** File name of a download link. */
export const fileName = (url: string) => url.substring(url.lastIndexOf('/') + 1);

/** Stable links go through GitHub's "latest release", so they keep working until the file names change. */
const stable = { version: '1.3.0', client: client('1.3.0'), server: server('1.3.0', undefined, '0.0.9-Debug'), notes: `${ORG}/ModLoader-Client/releases/tag/v1.3.0`, bootServer: true };
export type Release = typeof stable;

export const SITE = {
  org: ORG,
  game: GAME,
  launcherVersion: '0.0.9-Debug',
  stable,
  /** A pre-release to offer next to the stable one, or null (no beta tab or banner). */
  beta: null as Release | null,
  template: `${ORG}/ModLoader-ModsExamples/tree/master/mod-template`,
  examples: `${ORG}/ModLoader-ModsExamples`,
  serverExample: `${ORG}/ModLoader-Server-Example`
};
