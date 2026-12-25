
const I = {
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
  play: '<path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/>',
  prev: '<path d="M19 20 9 12l10-8v16Z"/><path d="M5 19V5"/>',
  next: '<path d="m5 4 10 8-10 8V4Z"/><path d="M19 5v14"/>',
  shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
  loop: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  loopOne: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/>',
  vol: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
  mute: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  load: '<path d="M21 12a9 9 0 1 1-6.2-8.56"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  playSm: '<path d="M8 5.5v13l11-6.5-11-6.5Z"/>',
  listAdd: '<path d="M4 6h11"/><path d="M4 12h11"/><path d="M4 18h7"/><path d="M18 14v6"/><path d="M15 17h6"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
  queueAdd: '<path d="M3 6h12"/><path d="M3 12h12"/><path d="M3 18h8"/><path d="M17 15l5 3-5 3Z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.9"/><path d="M12 17h.01"/>',
  note: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
};
const svg = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

const T = {
  de: {
    settings: 'Einstellungen', close: 'Schließen', shuffle: 'Mischen', previous: 'Zurück', next: 'Weiter',
    playPause: 'Abspielen / Pause', loop: 'Wiederholen', loopOff: 'Wiederholen: aus', loopTrack: 'Wiederholen: Titel',
    loopQueue: 'Wiederholen: Warteschlange', mute: 'Stumm', filter: 'Effekt', filterNone: 'Keiner',
    filterTip: 'Klangeffekt für die Wiedergabe', autoplay: 'Autoplay', autoplayTip: 'Spielt ähnliche Titel, wenn die Warteschlange leer ist',
    stop: 'Stopp', leave: 'Trennen', searchPh: 'Titel suchen oder Link einfügen', queue: 'Warteschlange',
    history: 'Verlauf', clear: 'Leeren', queueEmpty: 'Die Warteschlange ist leer', add: 'Hinzufügen', addNext: 'Als Nächstes',
    playNow: 'Jetzt abspielen', remove: 'Entfernen', results: 'Ergebnisse', addAll: 'Alle hinzufügen ({n})',
    nothing: 'Nichts läuft', nothingSub: 'Such oben nach einem Titel', notConnected: 'Nicht im Sprachkanal',
    language: 'Sprache', accent: 'Akzentfarbe', session: 'Sitzung', logout: 'Abmelden', validUntil: 'Gültig bis {t}',
    requestedBy: 'von {n}', added: '„{t}“ hinzugefügt', addedMany: '{n} Titel hinzugefügt', noResults: 'Keine Treffer',
    gateNoLink: 'Dashboard verbinden', gateNoLinkText: 'In drei Schritten verbunden:',
    cStep1: 'Geh in Discord in einen Sprachkanal.', cStep2: 'Schreib /web in einen Textkanal.', cStep3: 'Klick auf den Link. Oder füg ihn hier ein:',
    pastePh: '/web-Link hier einfügen', backendPh: 'https://… oder /web-Link', pasteGo: 'Verbinden', pasteBad: 'Das ist kein /web-Link',
    gateOffline: 'Bot nicht erreichbar', gateOfflineText: 'Der Bot ist offline oder wurde neu gestartet. Hol dir mit /web einen neuen Link.',
    gateExpired: 'Sitzung abgelaufen', retry: 'Erneut versuchen', reconnecting: 'Verbindung wird wiederhergestellt',
    autoplayTag: 'Autoplay', lenTotal: '{n} Titel · {d}',
    backend: 'Backend', addBackend: 'Hinzufügen', chooseBackend: 'Backend wählen', noToken: 'Kein Link, nutze /web',
    help: 'Anleitung', tutorial: 'Anleitung', copy: 'Kopieren', copied: 'Kopiert', back: 'Zurück', nextStep: 'Weiter', done: 'Fertig', stepOf: 'Schritt {a} von {b}',
    invalidUrl: 'Ungültige Adresse (https://…)', backendAdded: 'Backend hinzugefügt', gateNoBackend: 'Kein Backend gewählt',
    channel: 'Sprachkanal', channelTip: 'In welchen Sprachkanal der Bot geht', channelAuto: 'Automatisch: dein Sprachkanal',
    channelJoined: 'Bot ist jetzt in „{c}“', channelAutoSaved: 'Bot geht ab jetzt in deinen Sprachkanal', inChannel: 'Gerade in',
    playlists: 'Playlists', plCount: '{n} Titel', addPlaylist: 'Ganze Playlist hinzufügen', showPlaylist: 'Titel anzeigen',
    loadingPlaylist: 'Playlist wird geladen …', loadingTrack: 'Wird geladen …',
    shareLink: 'Link kopieren', shareCopied: 'Link kopiert. Wer ihn öffnet, kann mitsteuern (gilt {h} Stunden).',
    activity: 'Aktivität', activityEmpty: 'Noch nichts passiert',
    nameTitle: 'Wie heißt du?', nameText: 'Damit die anderen sehen, wer was gemacht hat.', nameOk: 'Los',
    a_add: 'hat „{d}“ hinzugefügt', a_addMany: 'hat {d} Titel hinzugefügt', a_addNext: 'spielt „{d}“ als Nächstes',
    a_skip: 'hat übersprungen', a_skipT: 'hat „{d}“ übersprungen', a_previous: 'ist zurückgesprungen', a_pause: 'hat pausiert', a_resume: 'spielt weiter',
    a_stop: 'hat gestoppt', a_leave: 'hat den Bot getrennt', a_volume: 'hat die Lautstärke auf {d} gestellt',
    a_filter: 'hat den Effekt „{d}“ gewählt', a_loop: 'hat Wiederholen auf „{d}“ gestellt', a_autoplay: 'hat Autoplay {d}',
    a_shuffle: 'hat gemischt', a_clear: 'hat die Warteschlange geleert', a_move: 'hat „{d}“ verschoben',
    a_jump: 'spielt jetzt „{d}“', a_remove: 'hat „{d}“ entfernt', a_seek: 'ist zu {d} gesprungen',
    a_channel: 'hat den Kanal auf „{d}“ gestellt', a_channelAuto: 'hat den Kanal auf Automatisch gestellt',
    on: 'an', off: 'aus', guest: 'Gast',
    serverSettings: 'Server', npPost: 'Laufenden Song posten', npChannel: 'Textkanal', webChannel: '/web erlaubt in',
    everywhere: 'Überall', npNoPerm: 'Der Bot darf in diesem Kanal nicht schreiben (Nachrichten senden, Links einbetten).', saved: 'Gespeichert',
    own: 'Nur für dich', ownHidden: 'Unsichtbar (nicht in der Aktivität)', ownServers: 'Server & Panels', ownOpen: 'Öffnen', ownHere: 'hier offen', ownPaused: 'pausiert', switchServer: 'Server wechseln', ownViewers: '{n} im Panel', ownPeople: 'Gerade im Panel', ownBlocked: 'Gesperrt', ownBlock: 'Sperren', ownUnblock: 'Entsperren', ownBlockPh: 'Discord-Name oder ID', ownNobody: 'Niemand', ownYou: 'du', ownGuest: 'Gast', ownBlockedOk: '{n} ist gesperrt', ownHiddenOn: 'Du bist jetzt unsichtbar', ownHiddenOff: 'Du bist wieder sichtbar', ownLogs: 'Logs', ownYtdlp: 'yt-dlp aktualisieren', ownRevoke: 'Geteilte Links zurückziehen', ownFeat: 'Funktionen', ownFeatN: '{n} gesperrt', ownOffline: 'nicht da', ownFeatHint: 'Antippen sperrt die Funktion, nochmal antippen gibt sie frei.', lockedMe: 'Das ist für dich gesperrt.',
    f_play: 'Abspielen & hinzufügen', f_pause: 'Pause', f_skip: 'Überspringen', f_queue: 'Warteschlange ändern', f_stop: 'Stop & trennen', f_volume: 'Lautstärke', f_filter: 'Effekte', f_seek: 'Spulen', f_loop: 'Wiederholen & Autoplay', f_channel: 'Sprachkanal', f_playlists: 'Playlists bearbeiten', f_share: 'Link teilen', f_settings: 'Server-Einstellungen',
    ownStop: 'Überall stoppen', ownRestart: 'Bot neu starten', ownRestartAsk: 'Bot wirklich neu starten? Die Musik stoppt kurz, der Tunnel bekommt eine neue Adresse (dann /web).',
    ownRevoked: 'Alle geteilten Links gelten nicht mehr', ownStopped: 'Auf allen Servern gestoppt', ownRestarting: 'Bot startet neu …',
    upFor: 'läuft seit {t}', servers: 'Server', mem: 'Speicher', none: 'nichts',
    myPlaylists: 'Playlists', plNewPh: 'Neue Playlist', plCreate: 'Anlegen', plSaveQueue: 'Warteschlange als Playlist speichern',
    plEmpty: 'Noch keine Playlists. Leg oben eine an.', plTracksEmpty: 'Noch leer. Füg Songs über das Listen-Symbol bei Suche oder Warteschlange hinzu.',
    suggTitle: 'Empfohlene Songs', suggSub: 'Passend zu den Titeln dieser Playlist', suggSubName: 'Passend zum Namen der Playlist', suggMore: 'Neu laden', suggLoading: 'Passende Songs werden gesucht …', suggNone: 'Gerade keine Vorschläge gefunden.', suggAdd: 'Hinzufügen',
    plPlay: 'Abspielen', plShuffle: 'Gemischt abspielen', plToQueue: 'An die Warteschlange hängen', plRename: 'Umbenennen', plDelete: 'Löschen',
    plDeleteAsk: 'Playlist „{n}“ wirklich löschen?', plRenameAsk: 'Neuer Name', plAddTo: 'Zu Playlist hinzufügen', plNew: '+ Neue Playlist',
    plAdded: 'Zu „{n}“ hinzugefügt', plCreated: 'Playlist „{n}“ angelegt', plSaved: 'Als „{n}“ gespeichert', plQueued: '{n} Titel angehängt',
    plCount: '{n} Titel', plBy: 'von {n}', playNowTip: 'Jetzt abspielen (Warteschlange bleibt)',
    a_playNow: 'spielt jetzt „{d}“', a_plCreate: 'hat die Playlist „{d}“ angelegt', a_plDelete: 'hat die Playlist „{d}“ gelöscht',
    a_plAdd: 'hat „{d}“ zu „{e}“ hinzugefügt', a_plAddMany: 'hat {d} Titel zu „{e}“ hinzugefügt', a_plPlay: 'spielt die Playlist „{d}“',
    searchSource: 'Suche über', searchSourceHint: 'Gespielt wird immer über YouTube, Spotify liefert nur Titel und Cover.',
    searchPhSpotify: 'Auf Spotify suchen oder Link einfügen',
  },
  en: {
    settings: 'Settings', close: 'Close', shuffle: 'Shuffle', previous: 'Previous', next: 'Next',
    playPause: 'Play / pause', loop: 'Repeat', loopOff: 'Repeat: off', loopTrack: 'Repeat: track', loopQueue: 'Repeat: queue',
    mute: 'Mute', filter: 'Effect', filterNone: 'None', filterTip: 'Sound effect for playback', autoplay: 'Autoplay',
    autoplayTip: 'Plays similar tracks when the queue is empty', stop: 'Stop', leave: 'Disconnect',
    searchPh: 'Search a track or paste a link', queue: 'Queue', history: 'History', clear: 'Clear',
    queueEmpty: 'The queue is empty', add: 'Add', addNext: 'Play next', playNow: 'Play now', remove: 'Remove',
    results: 'Results', addAll: 'Add all ({n})', nothing: 'Nothing playing', nothingSub: 'Search for a track above',
    notConnected: 'Not in a voice channel', language: 'Language', accent: 'Accent colour', session: 'Session',
    logout: 'Sign out', validUntil: 'Valid until {t}', requestedBy: 'by {n}', added: 'Added "{t}"', addedMany: 'Added {n} tracks',
    noResults: 'No results', gateNoLink: 'Connect the dashboard', gateNoLinkText: 'Connected in three steps:',
    cStep1: 'Join a voice channel in Discord.', cStep2: 'Type /web in a text channel.', cStep3: 'Click the link, or paste it here:',
    pastePh: 'Paste your /web link', backendPh: 'https://… or /web link', pasteGo: 'Connect', pasteBad: 'That is not a /web link',
    gateOffline: 'Bot unreachable', gateOfflineText: 'The bot is offline or was restarted. Get a new link with /web.',
    gateExpired: 'Session expired', retry: 'Try again', reconnecting: 'Reconnecting',
    autoplayTag: 'Autoplay', lenTotal: '{n} tracks · {d}',
    backend: 'Backend', addBackend: 'Add', chooseBackend: 'Choose backend', noToken: 'No link, use /web',
    help: 'Guide', tutorial: 'Guide', copy: 'Copy', copied: 'Copied', back: 'Back', nextStep: 'Next', done: 'Done', stepOf: 'Step {a} of {b}',
    invalidUrl: 'Invalid address (https://…)', backendAdded: 'Backend added', gateNoBackend: 'No backend selected',
    channel: 'Voice channel', channelTip: 'Which voice channel the bot joins', channelAuto: 'Automatic: your voice channel',
    channelJoined: 'Bot is now in "{c}"', channelAutoSaved: 'Bot now joins your voice channel', inChannel: 'Currently in',
    playlists: 'Playlists', plCount: '{n} tracks', addPlaylist: 'Add the whole playlist', showPlaylist: 'Show tracks',
    loadingPlaylist: 'Loading playlist …', loadingTrack: 'Loading …',
    shareLink: 'Copy link', shareCopied: 'Link copied. Anyone who opens it can control the bot (valid {h} hours).',
    activity: 'Activity', activityEmpty: 'Nothing has happened yet',
    nameTitle: 'What is your name?', nameText: 'So the others can see who did what.', nameOk: 'Go',
    a_add: 'added "{d}"', a_addMany: 'added {d} tracks', a_addNext: 'plays "{d}" next',
    a_skip: 'skipped', a_skipT: 'skipped "{d}"', a_previous: 'went back', a_pause: 'paused', a_resume: 'resumed',
    a_stop: 'stopped', a_leave: 'disconnected the bot', a_volume: 'set the volume to {d}',
    a_filter: 'chose the effect "{d}"', a_loop: 'set repeat to "{d}"', a_autoplay: 'turned autoplay {d}',
    a_shuffle: 'shuffled', a_clear: 'cleared the queue', a_move: 'moved "{d}"',
    a_jump: 'now plays "{d}"', a_remove: 'removed "{d}"', a_seek: 'jumped to {d}',
    a_channel: 'set the channel to "{d}"', a_channelAuto: 'set the channel to automatic',
    on: 'on', off: 'off', guest: 'guest',
    serverSettings: 'Server', npPost: 'Post the current song', npChannel: 'Text channel', webChannel: '/web allowed in',
    everywhere: 'Everywhere', npNoPerm: 'The bot may not write in this channel (Send Messages, Embed Links).', saved: 'Saved',
    own: 'Only you', ownHidden: 'Invisible (not in the activity)', ownServers: 'Servers & panels', ownOpen: 'Open', ownHere: 'open here', ownPaused: 'paused', switchServer: 'Switch server', ownViewers: '{n} watching', ownPeople: 'In the panel now', ownBlocked: 'Blocked', ownBlock: 'Block', ownUnblock: 'Unblock', ownBlockPh: 'Discord name or ID', ownNobody: 'Nobody', ownYou: 'you', ownGuest: 'guest', ownBlockedOk: '{n} is blocked', ownHiddenOn: 'You are invisible now', ownHiddenOff: 'You are visible again', ownLogs: 'Logs', ownYtdlp: 'Update yt-dlp', ownRevoke: 'Revoke shared links', ownFeat: 'Features', ownFeatN: '{n} locked', ownOffline: 'away', ownFeatHint: 'Tap to lock a feature, tap again to unlock it.', lockedMe: 'This is locked for you.',
    f_play: 'Play & add', f_pause: 'Pause', f_skip: 'Skip', f_queue: 'Edit queue', f_stop: 'Stop & disconnect', f_volume: 'Volume', f_filter: 'Effects', f_seek: 'Seek', f_loop: 'Repeat & autoplay', f_channel: 'Voice channel', f_playlists: 'Edit playlists', f_share: 'Share link', f_settings: 'Server settings',
    ownStop: 'Stop everywhere', ownRestart: 'Restart bot', ownRestartAsk: 'Really restart the bot? Music stops briefly and the tunnel gets a new address (then /web).',
    ownRevoked: 'All shared links are revoked', ownStopped: 'Stopped on all servers', ownRestarting: 'Bot is restarting …',
    upFor: 'up for {t}', servers: 'Servers', mem: 'Memory', none: 'nothing',
    myPlaylists: 'Playlists', plNewPh: 'New playlist', plCreate: 'Create', plSaveQueue: 'Save queue as playlist',
    plEmpty: 'No playlists yet. Create one above.', plTracksEmpty: 'Still empty. Add songs with the list icon in search or the queue.',
    suggTitle: 'Recommended songs', suggSub: 'Based on the tracks in this playlist', suggSubName: 'Based on the playlist name', suggMore: 'Refresh', suggLoading: 'Looking for matching songs …', suggNone: 'No suggestions right now.', suggAdd: 'Add',
    plPlay: 'Play', plShuffle: 'Play shuffled', plToQueue: 'Append to the queue', plRename: 'Rename', plDelete: 'Delete',
    plDeleteAsk: 'Really delete playlist "{n}"?', plRenameAsk: 'New name', plAddTo: 'Add to playlist', plNew: '+ New playlist',
    plAdded: 'Added to "{n}"', plCreated: 'Playlist "{n}" created', plSaved: 'Saved as "{n}"', plQueued: 'Appended {n} tracks',
    plCount: '{n} tracks', plBy: 'by {n}', playNowTip: 'Play now (queue stays)',
    a_playNow: 'now plays "{d}"', a_plCreate: 'created the playlist "{d}"', a_plDelete: 'deleted the playlist "{d}"',
    a_plAdd: 'added "{d}" to "{e}"', a_plAddMany: 'added {d} tracks to "{e}"', a_plPlay: 'plays the playlist "{d}"',
    searchSource: 'Search with', searchSourceHint: 'Playback always comes from YouTube, Spotify only supplies titles and covers.',
    searchPhSpotify: 'Search Spotify or paste a link',
  },
};

const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem(`msik.${k}`); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(`msik.${k}`, JSON.stringify(v)); } catch { } },
  del(k) { try { localStorage.removeItem(`msik.${k}`); } catch { } },
};

let lang = store.get('lang', (navigator.language || 'de').startsWith('de') ? 'de' : 'en');
const t = (k, vars = {}) => (T[lang][k] || k).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');

const norm = (u) => String(u || '').trim().replace(/\/+$/, '');
let backends = store.get('backends', []);
const legacy = store.get('session', null);
if (legacy?.api) { backends.push({ api: norm(legacy.api), token: legacy.token }); store.del('session'); }
let activeApi = store.get('active', backends[0]?.api || null);

function saveBackends() { store.set('backends', backends); store.set('active', activeApi); }
function upsertBackend(api, data = {}) {
  api = norm(api);
  let b = backends.find((x) => x.api === api);
  if (!b) { b = { api }; backends.push(b); }
  Object.assign(b, data);
  saveBackends();
  return b;
}
function tokenInfo(token) {
  try {
    const d = JSON.parse(decodeURIComponent(escape(atob(String(token).split('.')[0].replace(/-/g, '+').replace(/_/g, '/')))));
    return { g: d.g ? String(d.g) : null, exp: Number(d.exp) || 0 };
  } catch { return { g: null, exp: 0 }; }
}
function rememberServer(b, token, extra = {}) {
  const { g, exp } = tokenInfo(token);
  if (!g) return;
  b.servers = Object.fromEntries(Object.entries(b.servers || {}).filter(([, v]) => v.exp > Date.now()));
  b.servers[g] = { ...(b.servers[g] || {}), ...extra, token, exp };
}
function readLink() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (!h.get('api') || !h.get('t')) return false;
  const b0 = upsertBackend(h.get('api'), { token: h.get('t') });
  rememberServer(b0, h.get('t'));
  activeApi = norm(h.get('api'));
  saveBackends();
  history.replaceState(null, '', location.pathname + location.search);
  return true;
}
readLink();
window.addEventListener('hashchange', () => { if (readLink()) { renderBackends(); restart(); } });
let session = null;
function pickSession() {
  const b = backends.find((x) => x.api === activeApi);
  session = b?.token ? { api: b.api, token: b.token } : null;
  return b || null;
}
pickSession();

async function loadPresetBackends() {
  try {
    const res = await fetch('backends.json', { cache: 'no-store' });
    if (!res.ok) return;
    const list = await res.json();
    for (const p of list) {
      if (!/^https:\/\//.test(p.api || '')) continue;
      const b = backends.find((x) => x.api === norm(p.api));
      if (!b) backends.push({ api: norm(p.api), name: p.name, preset: true });
      else if (!b.name) b.name = p.name;
    }
    if (!activeApi && backends[0]) activeApi = backends[0].api;
    saveBackends();
  } catch { }
}

const health = new Map();
async function checkHealth(b) {
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    const res = await fetch(`${b.api}/health`, { signal: ctl.signal });
    clearTimeout(timer);
    const d = await res.json();
    health.set(b.api, { ok: !!d.ok, name: d.backend || d.bot });
    if (d.backend && !b.preset) b.name = d.backend;
  } catch {
    health.set(b.api, { ok: false });
  }
  renderBackends();
}

function renderBackends() {
  const list = $('backendList');
  list.replaceChildren();
  for (const b of backends) {
    const li = el('li', b.api === activeApi ? 'active' : '');
    const h = health.get(b.api);
    const dot = el('span', `dot ${h ? (h.ok ? 'on' : 'off') : ''}`);
    const btn = el('button', 'bk');
    btn.type = 'button';
    let host = b.api;
    try { host = new URL(b.api).host; } catch { }
    btn.append(el('b', '', b.name || h?.name || host), el('span', '', b.token ? host : `${host} · ${t('noToken')}`));
    btn.title = b.api;
    btn.onclick = () => selectBackend(b.api);
    li.append(dot, btn, iconBtn('x', t('remove'), () => removeBackend(b.api)));
    list.append(li);
  }
}

function selectBackend(api) {
  activeApi = api;
  saveBackends();
  renderBackends();
  openDrawer(false);
  restart();
}
function removeBackend(api) {
  backends = backends.filter((b) => b.api !== api);
  if (activeApi === api) activeApi = backends[0]?.api || null;
  saveBackends();
  renderBackends();
  restart();
}
function restart() {
  es?.close();
  state = null;
  sessInfo = null;
  $('sessionInfo').textContent = '';
  start();
}

const nameHeader = () => (store.get('guestName', '') ? { 'X-Msik-Name': store.get('guestName', '') } : {});
let myLocks = new Set();
const CONTROL_FEATURE = {
  toggle: 'pause', pause: 'pause', resume: 'pause', skip: 'skip', previous: 'skip', jump: 'skip',
  stop: 'stop', leave: 'stop', seek: 'seek', volume: 'volume', loop: 'loop', autoplay: 'loop', filter: 'filter',
  shuffle: 'queue', clear: 'queue', move: 'queue', remove: 'queue', join: 'channel',
};
const isLocked = (f) => !!f && myLocks.has(f);
function featureOf(path, method, body) {
  if (method === 'GET') return null;
  if (path === '/api/queue' || /^\/api\/playlists\/[\w-]+\/play$/.test(path)) return 'play';
  if (path.startsWith('/api/playlists')) return 'playlists';
  if (/^\/api\/queue\/[\w-]+$/.test(path)) return 'queue';
  if (path === '/api/control') return CONTROL_FEATURE[body?.action];
  if (path === '/api/share') return 'share';
  if (path === '/api/settings') return body && 'channelId' in body ? 'channel' : 'settings';
  return null;
}
function applyLocks(list) {
  myLocks = new Set(list || []);
  document.querySelectorAll('[data-f]').forEach((n) => n.classList.toggle('locked', isLocked(n.dataset.f)));
}
async function api(path, { method = 'GET', body } = {}) {
  if (isLocked(featureOf(path, method, body))) throw new Error(t('lockedMe'));
  const res = await fetch(session.api + path, {
    method,
    headers: { Authorization: `Bearer ${session.token}`, ...nameHeader(), ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) { showGate('expired'); throw new Error(data.error || 'expired'); }
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}
function predict(action, value) {
  if (!state) return;
  const s = { ...state, queue: [...state.queue], history: [...state.history] };
  const take = (id) => { const i = s.queue.findIndex((x) => x.id === id); return i < 0 ? null : s.queue.splice(i, 1)[0]; };
  switch (action) {
    case 'toggle': if (!s.current) return; s.paused = !s.paused; break;
    case 'pause': s.paused = true; break;
    case 'resume': s.paused = false; break;
    case 'skip':
      if (s.current) s.history.unshift(s.current);
      s.current = s.queue.shift() || null; s.position = 0; s.loading = !!s.current; s.paused = false; break;
    case 'jump': { const tr = take(value); if (!tr) return; if (s.current) s.history.unshift(s.current); s.current = tr; s.position = 0; s.loading = true; break; }
    case 'remove': if (!take(value)) return; break;
    case 'move': { const tr = take(value?.id); if (!tr) return; s.queue.splice(Math.max(0, Math.min(value.to, s.queue.length)), 0, tr); break; }
    case 'clear': s.queue = []; break;
    case 'stop': if (s.current) s.history.unshift(s.current); s.current = null; s.queue = []; break;
    case 'volume': s.volume = value; break;
    case 'filter': s.filter = value; break;
    case 'autoplay': s.autoplay = !!value; break;
    case 'seek': s.position = value; break;
    default: return;
  }
  s.local = true;
  render(s, true);
}
const control = (action, value) => (isLocked(CONTROL_FEATURE[action]) ? (toast(t('lockedMe'), true), Promise.resolve()) : (predict(action, value), api('/api/control', { method: 'POST', body: { action, value } }))
  .then((s) => { render(s); return s; })
  .catch((e) => { toast(e.message, true); api('/api/state').then(render).catch(() => {}); }));

const fmt = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
};
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
const isYt43 = (src) => /i\.ytimg\.com\/vi\/[^/]+\/(?:hq|mq|sd)?default\.jpg/.test(src || '');
function thumb(src) {
  if (!src) { const d = el('div', 'thumb-ph'); return d; }
  const img = el('img');
  img.src = src; img.alt = ''; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
  if (!isYt43(src)) {
    img.onerror = () => img.replaceWith(el('div', 'thumb-ph'));
    return img;
  }
  img.className = 'yt43';
  const box = el('span', 'thumb-box');
  box.append(img);
  img.onerror = () => box.replaceWith(el('div', 'thumb-ph'));
  return box;
}
function iconBtn(icon, title, onClick, feat) {
  const b = el('button', 'icon-btn sm');
  if (feat) { b.dataset.f = feat; b.classList.toggle('locked', isLocked(feat)); }
  b.innerHTML = svg(icon); b.title = title; b.type = 'button';
  b.addEventListener('click', (e) => { e.stopPropagation(); onClick(b); });
  return b;
}

let state = null;
let tickBase = { pos: 0, at: 0 };
let seeking = false;
let lastVol = store.get('lastVol', 60);

let serverAt = 0;
let serverRev = 0;
let lastError = null;

const hinted = new Map();
function hintTrack(tr) {
  const key = tr.url || tr.query;
  if (!key || Date.now() - (hinted.get(key) || 0) < 10 * 60_000) return;
  hinted.set(key, Date.now());
  api('/api/prefetch', { method: 'POST', body: { track: tr } }).catch(() => {});
}

const LOADING_MAX = 2000;
let loadingKey = null;
let loadingSince = 0;
let loadingTimer = null;
function showLoading(s = state) {
  return !!(s?.current && s.loading) && performance.now() - loadingSince < LOADING_MAX;
}
function renderPlayButton(s = state) {
  if (!s) return;
  const c = s.current;
  const busy = showLoading(s);
  $('requester').textContent = c ? [busy ? t('loadingTrack') : '', c.requester ? t('requestedBy', { n: c.requester }) : '', c.autoplay ? t('autoplayTag') : ''].filter(Boolean).join(' · ') : '';
  $('btnPlay').innerHTML = svg(busy ? 'load' : (!c || s.paused ? 'play' : 'pause'));
  $('btnPlay').classList.toggle('loading', busy);
}
function trackLoading(s) {
  const key = s.current && s.loading ? `${s.current.id || s.current.url || s.current.title}` : null;
  if (key !== loadingKey) { loadingKey = key; loadingSince = performance.now(); }
  clearTimeout(loadingTimer);
  if (key) {
    loadingTimer = setTimeout(() => {
      renderPlayButton();
      if (!resyncing && !seeking) {
        resyncing = true;
        api('/api/state').then((st) => render(st)).catch(() => {}).finally(() => { resyncing = false; });
      }
    }, Math.max(0, LOADING_MAX - (performance.now() - loadingSince)) + 50);
  }
}

function render(s, local = false) {
  if (!local) {
    if (s.updatedAt && s.updatedAt < serverAt) return;
    serverAt = s.updatedAt || serverAt;
    if (s.rev != null) serverRev = Math.max(serverRev, s.rev);
  }
  if (!local && s.error && s.error !== lastError) toast(s.error, true);
  if (!local) lastError = s.error;
  state = s;
  tickBase = { pos: s.position || 0, at: performance.now() };
  const c = s.current;

  const cover = $('cover');
  if (c?.thumbnail) {
    if (cover.dataset.src !== c.thumbnail) {
      cover.dataset.src = c.thumbnail;
      cover.src = c.thumbnail;
      cover.classList.toggle('yt43', isYt43(c.thumbnail));
      $('coverBox').style.setProperty('--cv', `url("${c.thumbnail.replace(/"/g, '%22')}")`);
      $('ambient').style.backgroundImage = `url("${c.thumbnail.replace(/"/g, '%22')}")`;
      $('ambient').classList.add('on');
    }
    $('coverBox').hidden = false; $('coverPh').hidden = true;
  } else {
    $('coverBox').hidden = true; $('coverPh').hidden = false; cover.dataset.src = '';
    $('ambient').classList.remove('on');
  }
  $('title').textContent = c ? c.title : t('nothing');
  $('title').title = c ? c.title : '';
  $('title').classList.toggle('long', !!c && c.title.length > 46);
  $('artist').textContent = c ? (c.artist || '') : t('nothingSub');
  document.title = c ? `${c.title} · Msik` : 'Msik';

  trackLoading(s);
  renderPlayButton(s);
  for (const id of ['btnPlay', 'btnNext', 'btnStop']) $(id).disabled = !c;
  $('seek').disabled = !c || !c.duration;
  $('dur').textContent = c?.duration ? fmt(c.duration) : (c ? '--:--' : '0:00');

  const loopBtn = $('btnLoop');
  loopBtn.innerHTML = svg(s.loop === 'track' ? 'loopOne' : 'loop');
  loopBtn.classList.toggle('on', s.loop !== 'off');
  loopBtn.title = t({ off: 'loopOff', track: 'loopTrack', queue: 'loopQueue' }[s.loop]);

  if (document.activeElement !== $('volume')) setVolumeUI(s.volume);
  $('filter').value = s.filter;
  $('autoplay').checked = !!s.autoplay;

  $('voiceDot').className = `dot ${s.channel ? 'on' : ''}`;
  renderChannels();
  $('btnLeave').disabled = !s.channel;

  renderQueue(s);
  renderHistory(s);
  renderActivity(s);
  updateProgress();
}

function setVolumeUI(v) {
  $('volume').value = v;
  $('volume').style.setProperty('--p', `${(v / 150) * 100}%`);
  $('volVal').textContent = v;
  $('btnMute').innerHTML = svg(v === 0 ? 'mute' : 'vol');
}

function updateProgress() {
  if (!state) return;
  const c = state.current;
  let pos = tickBase.pos;
  if (c && !state.paused && !showLoading()) pos += (performance.now() - tickBase.at) / 1000;
  if (c?.duration) pos = Math.min(pos, c.duration);
  if (!seeking) {
    const pct = c?.duration ? (pos / c.duration) * 100 : 0;
    $('seek').value = pct;
    $('seek').style.setProperty('--p', `${pct}%`);
    $('pos').textContent = fmt(c ? pos : 0);
  }
}
(function loop() { updateProgress(); requestAnimationFrame(loop); }());

function renderQueue(s) {
  const list = $('queueList');
  list.replaceChildren();
  s.queue.forEach((tr, i) => {
    const li = el('li', 'item');
    li.draggable = true;
    li.dataset.id = tr.id;
    li.append(el('span', 'idx', String(i + 1)), thumb(tr.thumbnail));
    const tx = el('div', 't');
    tx.append(el('b', '', tr.title), el('span', '', [tr.artist, tr.requester ? t('requestedBy', { n: tr.requester }) : ''].filter(Boolean).join(' · ')));
    tx.title = tr.title;
    const acts = el('div', 'acts');
    acts.append(
      iconBtn('playSm', t('playNow'), () => control('jump', tr.id), 'skip'),
      ...(i > 0 ? [iconBtn('up', t('addNext'), () => control('move', { id: tr.id, to: 0 }), 'queue')] : []),
      iconBtn('listAdd', t('plAddTo'), (b) => openPlPicker(b, [tr]), 'playlists'),
      iconBtn('x', t('remove'), () => control('remove', tr.id), 'queue'),
    );
    li.append(tx, el('span', 'd', tr.duration ? fmt(tr.duration) : ''), acts);
    li.addEventListener('dblclick', () => control('jump', tr.id));
    dnd(li);
    list.append(li);
  });
  $('qCount').textContent = s.queue.length;
  const total = s.queue.reduce((a, b) => a + (b.duration || 0), 0);
  $('qTotal').textContent = total ? fmt(total) : '';
  $('btnClear').disabled = !s.queue.length;
  $('btnShuffle').disabled = s.queue.length < 2;
  updateEmpty();
}

function renderHistory(s) {
  const list = $('historyList');
  list.replaceChildren();
  s.history.forEach((tr, i) => {
    const li = el('li', 'item');
    li.append(el('span', 'idx', String(i + 1)), thumb(tr.thumbnail));
    const tx = el('div', 't');
    tx.append(el('b', '', tr.title), el('span', '', tr.artist || ''));
    const acts = el('div', 'acts');
    acts.append(iconBtn('plus', t('add'), () => addTracks([tr]), 'play'));
    li.append(tx, el('span', 'd', tr.duration ? fmt(tr.duration) : ''), acts);
    list.append(li);
  });
  updateEmpty();
}

const LOOP_NAMES = { off: 'loopOff', track: 'loopTrack', queue: 'loopQueue' };
function activityText(a) {
  let d = a.detail;
  let key = `a_${a.action}`;
  if (a.action === 'add' && /^\d+$/.test(String(d))) key = 'a_addMany';
  if (a.action === 'channel' && !d) key = 'a_channelAuto';
  if (a.action === 'skip' && d) key = 'a_skipT';
  let e = '';
  if (a.action === 'plAdd' && typeof d === 'string') {
    const i = d.lastIndexOf('|'); e = d.slice(i + 1); d = d.slice(0, i);
    if (/^\d+$/.test(d)) key = 'a_plAddMany';
  }
  if (a.action === 'autoplay') d = t(d ? 'on' : 'off');
  if (a.action === 'seek') d = fmt(d);
  if (a.action === 'loop') d = t(LOOP_NAMES[d] || 'loopOff').replace(/^.*: /, '');
  if (a.action === 'filter') d = d === 'none' ? t('filterNone') : (document.querySelector(`#filter option[value="${d}"]`)?.textContent || d);
  return t(key, { d: d ?? '', e });
}
function ago(ts) {
  const s = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (s < 60) return lang === 'de' ? 'gerade' : 'now';
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  return new Date(ts).toLocaleTimeString(lang === 'de' ? 'de-DE' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
}
function renderActivity(s) {
  const list = $('activityList');
  list.replaceChildren();
  for (const a of s.activity || []) {
    const li = el('li', 'act');
    const av = el('span', 'av');
    if (a.avatar) { const img = el('img'); img.src = a.avatar; img.alt = ''; img.referrerPolicy = 'no-referrer'; av.append(img); } else av.textContent = (a.name || '?').slice(0, 1).toUpperCase();
    const tx = el('span', 'tx');
    tx.append(el('b', '', a.name + (a.guest ? ` (${t('guest')})` : '')), document.createTextNode(` ${activityText(a)}`));
    tx.title = tx.textContent;
    li.append(av, tx, el('span', 'when', ago(a.at)));
    list.append(li);
  }
  $('activityEmpty').hidden = !!(s.activity || []).length;
}

let tab = 'queue';
function updateEmpty() {
  const n = tab === 'queue' ? (state?.queue.length || 0) : (state?.history.length || 0);
  $('queueEmpty').hidden = n > 0 || tab !== 'queue';
  if (tab === 'playlists') $('queueEmpty').hidden = true;
}

let dragId = null;
function dnd(li) {
  li.addEventListener('dragstart', (e) => { if (isLocked('queue')) { e.preventDefault(); return; } dragId = li.dataset.id; li.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
  li.addEventListener('dragend', () => { li.classList.remove('dragging'); dragId = null; clearDrop(); });
  li.addEventListener('dragover', (e) => {
    if (!dragId || dragId === li.dataset.id) return;
    e.preventDefault();
    const r = li.getBoundingClientRect();
    const after = e.clientY > r.top + r.height / 2;
    clearDrop();
    li.classList.add(after ? 'drop-after' : 'drop-before');
  });
  li.addEventListener('drop', (e) => {
    e.preventDefault();
    if (!dragId) return;
    const ids = state.queue.map((x) => x.id);
    const from = ids.indexOf(dragId);
    let to = ids.indexOf(li.dataset.id) + (li.classList.contains('drop-after') ? 1 : 0);
    if (from < to) to -= 1;
    clearDrop();
    if (from !== to) control('move', { id: dragId, to });
  });
}
const clearDrop = () => document.querySelectorAll('.drop-before,.drop-after').forEach((x) => x.classList.remove('drop-before', 'drop-after'));

let lastResults = [];
let searchSeq = 0;
let searchCtl = null;
let source = store.get('source', 'youtube');
let searchTimer = null;
const searchCache = new Map();
const isLink = (q) => /^https?:\/\//i.test(q);

function liveSearch() {
  clearTimeout(searchTimer);
  const q = $('searchInput').value.trim();
  if (q.length < 2) { searchCtl?.abort(); $('results').hidden = true; setBusy(false); return; }
  searchTimer = setTimeout(() => doSearch(q), isLink(q) ? 0 : 150);
}

function setBusy(on) {
  $('searchForm').classList.toggle('busy', on);
  $('searchIcon').innerHTML = svg(on ? 'load' : 'search');
}

async function doSearch(q) {
  clearTimeout(searchTimer);
  const src = isLink(q) ? 'link' : source;
  const key = `${activeApi}|${src}|${q.toLowerCase()}`;
  const hit = searchCache.get(key);
  if (hit) { searchCtl?.abort(); setBusy(false); showResults(hit, q); return; }
  const seq = ++searchSeq;
  searchCtl?.abort();
  searchCtl = new AbortController();
  setBusy(true);
  try {
    const res = await fetch(`${session.api}/api/search?q=${encodeURIComponent(q)}&source=${src === 'spotify' ? 'spotify' : 'youtube'}`, {
      headers: { Authorization: `Bearer ${session.token}`, ...nameHeader() }, signal: searchCtl.signal,
    });
    const r = await res.json().catch(() => ({}));
    if (res.status === 401) { showGate('expired'); return; }
    if (!res.ok) throw new Error(r.error || `HTTP ${res.status}`);
    if (seq !== searchSeq) return;
    searchCache.set(key, r);
    if (searchCache.size > 100) searchCache.delete(searchCache.keys().next().value);
    if ($('searchInput').value.trim() === q) showResults(r, q);
  } catch (e) {
    if (e.name !== 'AbortError' && seq === searchSeq) toast(e.message, true);
  } finally {
    if (seq === searchSeq) setBusy(false);
  }
}

function showResults(r, q) {
  lastResults = r.results || [];
  const list = $('resultList');
  list.replaceChildren();
  const pls = r.playlists || [];
  $('resultsTitle').textContent = lastResults.length || pls.length ? (r.playlist || t('results')) : t('noResults');
  const all = $('addAll');
  all.hidden = lastResults.length < 2 || !r.playlist;
  all.textContent = t('addAll', { n: r.total || lastResults.length });
  all.dataset.query = q;
  for (const tr of lastResults) {
    const li = el('li', 'item');
    li.append(thumb(tr.thumbnail));
    const tx = el('div', 't');
    tx.append(el('b', '', tr.title), el('span', '', tr.artist || ''));
    tx.title = tr.title;
    const acts = el('div', 'acts');
    acts.append(
      iconBtn('playSm', t('playNowTip'), () => addTracks([tr], false, true), 'play'),
      iconBtn('listAdd', t('plAddTo'), (b) => openPlPicker(b, [tr]), 'playlists'),
      iconBtn('plus', t('add'), () => addTracks([tr]), 'play'),
    );
    li.append(tx, el('span', 'd', tr.duration ? fmt(tr.duration) : ''), acts);
    li.addEventListener('dblclick', () => addTracks([tr]));
    let hintTimer = null;
    li.addEventListener('pointerenter', () => { hintTimer = setTimeout(() => hintTrack(tr), 350); });
    li.addEventListener('pointerleave', () => clearTimeout(hintTimer));
    li.addEventListener('pointerdown', () => hintTrack(tr));
    list.append(li);
  }
  const plList = $('playlistList');
  plList.replaceChildren();
  for (const pl of pls) {
    const li = el('li', 'item pl');
    const tw = el('div', 'thumb-wrap');
    tw.append(thumb(pl.thumbnail));
    li.append(tw);
    const tx = el('div', 't');
    tx.append(el('b', '', pl.title), el('span', '', [pl.count ? t('plCount', { n: pl.count }) : '', pl.artist].filter(Boolean).join(' · ')));
    tx.title = `${pl.title} · ${t('showPlaylist')}`;
    const acts = el('div', 'acts');
    acts.append(iconBtn('plus', t('addPlaylist'), () => addPlaylist(pl.url), 'play'));
    li.append(tx, el('span', 'd', ''), acts);
    li.addEventListener('click', () => { $('searchInput').value = pl.url; doSearch(pl.url); });
    plList.append(li);
  }
  $('plHead').hidden = !pls.length;
  plList.hidden = !pls.length;
  $('results').hidden = false;
  $('results').scrollTop = 0;
}

async function addPlaylist(url) {
  toast(t('loadingPlaylist'));
  try {
    const r = await api('/api/queue', { method: 'POST', body: { query: url } });
    if (r.state) render(r.state);
    toast(t('addedMany', { n: r.added }));
  } catch (e) { toast(e.message, true); }
}

async function addTracks(tracks, next = false, now = false) {
  if (isLocked('play')) return toast(t('lockedMe'), true);
  if (state) {
    const s = { ...state, queue: [...state.queue] };
    const list = tracks.map((tr) => ({ ...tr, id: `tmp-${Math.random().toString(16).slice(2)}`, requester: sessInfo?.name }));
    if (now && s.current) { s.history = [s.current, ...state.history]; s.current = null; }
    if (!s.current) { s.current = list.shift(); s.loading = true; s.position = 0; s.paused = false; }
    if (next || now) s.queue.unshift(...list); else s.queue.push(...list);
    s.local = true;
    render(s, true);
  }
  try {
    const r = await api('/api/queue', { method: 'POST', body: { tracks, next, now } });
    if (r.state) render(r.state);
    toast(r.added === 1 ? t('added', { t: tracks[0].title }) : t('addedMany', { n: r.added }));
  } catch (e) {
    toast(e.message, true);
    api('/api/state').then(render).catch(() => {});
  }
}

async function addAll() {
  const q = $('addAll').dataset.query || $('searchInput').value.trim();
  try {
    const r = await api('/api/queue', { method: 'POST', body: { query: q } });
    toast(t('addedMany', { n: r.added }));
    $('results').hidden = true;
  } catch (e) { toast(e.message, true); }
}

let channels = { channels: [], selected: null, mine: null };
async function loadChannels() {
  try { channels = await api('/api/channels'); renderChannels(); } catch { }
}
function renderChannels() {
  const sel = $('channelSel');
  if (!sel || document.activeElement === sel) return;
  const cur = state?.channel;
  sel.replaceChildren();
  const auto = el('option', '', t('channelAuto'));
  auto.value = '';
  sel.append(auto);
  let group = null; let groupName;
  const known = new Set();
  for (const c of channels.channels || []) {
    if (c.category !== groupName) {
      groupName = c.category;
      group = groupName ? el('optgroup') : null;
      if (group) { group.label = groupName; sel.append(group); }
    }
    const o = el('option', '', `${c.name}${c.users ? ` (${c.users})` : ''}`);
    o.value = c.id;
    known.add(c.id);
    (group || sel).append(o);
  }
  if (cur && !known.has(cur.id)) { const o = el('option', '', cur.name); o.value = cur.id; sel.append(o); }
  sel.value = cur?.id || channels.selected || '';
  sel.title = cur ? `${t('inChannel')}: ${cur.name}` : t('notConnected');
}
async function chooseChannel(id) {
  try {
    const r = await api('/api/settings', { method: 'POST', body: { channelId: id || null, join: !!id } });
    channels.selected = r.settings.channelId;
    render(r.state);
    if (id) {
      const c = (channels.channels || []).find((x) => x.id === id);
      toast(t('channelJoined', { c: c ? c.name : id }));
    } else toast(t('channelAutoSaved'));
  } catch (e) { toast(e.message, true); renderChannels(); }
}

let es = null;
let resyncing = false;
function connect() {
  es?.close();
  es = new EventSource(`${session.api}/api/events?token=${encodeURIComponent(session.token)}${store.get('guestName', '') ? `&name=${encodeURIComponent(store.get('guestName', ''))}` : ''}`);
  es.addEventListener('state', (e) => { setConn(true); render(JSON.parse(e.data)); });
  es.addEventListener('locks', (e) => { applyLocks(JSON.parse(e.data)); if (state) render(state); });
  es.addEventListener('tick', (e) => {
    const d = JSON.parse(e.data);
    if (state && !seeking) { state.paused = d.paused; tickBase = { pos: d.position, at: performance.now() }; }
    const missed = state && d.rev != null && d.rev > serverRev && !state.local;
    const stuckLoading = state && d.loading === false && state.loading && !state.local;
    if ((missed || stuckLoading) && !resyncing && !seeking) {
      resyncing = true;
      api('/api/state').then((st) => render(st)).catch(() => {}).finally(() => { resyncing = false; });
    }
  });
  es.onerror = () => {
    setConn(false);
    if (es.readyState === EventSource.CLOSED) setTimeout(probe, 3000);
  };
}
function setConn(on) {
  $('connDot').className = `dot ${on ? 'on' : 'off'}`;
  $('connDot').title = on ? '' : t('reconnecting');
}
async function probe() {
  try {
    await api('/api/state');
    connect();
  } catch (e) {
    if (e.message !== 'expired') showGate('offline');
  }
}

function showGate(kind) {
  es?.close();
  if (document.body.classList.contains('standalone')) { setConn(false); return; }
  $('app').hidden = true;
  $('mshell').hidden = true;
  $('server').hidden = true;
  $('userAvatar').hidden = true;
  $('gate').hidden = false;
  $('gateTitle').textContent = t({ none: 'gateNoLink', offline: 'gateOffline', expired: 'gateExpired', nobackend: 'gateNoLink' }[kind]);
  $('gateText').textContent = t(kind === 'offline' ? 'gateOfflineText' : 'gateNoLinkText');
  $('gateRetry').hidden = kind !== 'offline';
  $('gateSteps').hidden = kind === 'offline';
  $('ambient').classList.remove('on');
  $('gateRetry').textContent = t('retry');
  setConn(false);
}

async function start() {
  pickSession();
  if (!activeApi) return showGate('nobackend');
  if (!session) return showGate('none');
  const cacheKey = `sessCache:${session.api}`;
  const cached = store.get(cacheKey, null);
  if (cached?.token === session.token && cached.s) { try { showSession(cached.s); } catch { } }
  connect();
  try {
    const s = await api('/api/session');
    store.set(cacheKey, { token: session.token, s });
    showSession(s);
  } catch (e) {
    if (e.message !== 'expired') showGate('offline');
  }
}

function showSession(s) {
  {
    $('gate').hidden = true;
    document.body.classList.remove('standalone');
    $('app').hidden = view !== 'player' && view !== 'playlists';
    $('serverName').textContent = s.guild.name;
    if (s.guild.icon) { $('serverIcon').src = s.guild.icon; $('serverIcon').hidden = false; } else $('serverIcon').hidden = true;
    $('server').hidden = false;
    const bk = backends.find((x) => x.api === session.api);
    if (bk && bk.token === session.token) {
      rememberServer(bk, session.token, { name: s.guild.name, icon: s.guild.icon || null });
      saveBackends();
    }
    renderServerSwitch();
    if (s.user.avatar) { $('userAvatar').src = s.user.avatar; $('userAvatar').hidden = false; }
    $('userAvatar').title = s.user.name;
    applyLocks(s.locks);
    sessInfo = { name: s.user.name, exp: s.expires, guest: !!s.user.guest, ctl: !!s.user.ctl, prank: !!s.user.prank };
    $('mshell').hidden = false;
    renderNav();
    $('shareLink').hidden = false;
    if (s.user.guest && !store.get('guestName', '')) askName();
    renderSessionInfo();
    render(s.state);
    loadChannels();
  }
}

let pls = [];
let openPl = null;
async function loadPlaylists() {
  try { pls = (await api('/api/playlists')).playlists; renderPlIndex(); } catch (e) { toast(e.message, true); }
  if (openPl) showPl(openPl.id);
}
function plMeta(p) { return [t('plCount', { n: p.count ?? p.tracks.length }), p.by ? t('plBy', { n: p.by }) : ''].filter(Boolean).join(' · '); }
function renderPlIndex() {
  const list = $('plList');
  list.replaceChildren();
  for (const p of pls) {
    const li = el('li', 'item');
    li.append(thumb(p.thumbnail));
    const tx = el('div', 't');
    tx.append(el('b', '', p.name), el('span', '', plMeta(p)));
    const acts = el('div', 'acts');
    acts.append(
      iconBtn('playSm', t('plPlay'), () => playPl(p.id, { replace: true }), 'play'),
      iconBtn('queueAdd', t('plToQueue'), () => playPl(p.id, {}), 'play'),
      iconBtn('trash', t('plDelete'), () => deletePl(p), 'playlists'),
    );
    li.append(tx, el('span', 'd', p.duration ? fmt(p.duration) : ''), acts);
    li.addEventListener('click', () => showPl(p.id));
    list.append(li);
  }
  $('plEmpty').hidden = pls.length > 0;
}
async function showPl(id) {
  try { openPl = await api(`/api/playlists/${id}`); } catch (e) { openPl = null; $('plDetail').hidden = true; $('plIndex').hidden = false; return; }
  $('plIndex').hidden = true; $('plDetail').hidden = false;
  renderPlDetail();
  if (sugg.pid !== id || (!sugg.pool.length && !sugg.loading)) loadSugg();
  else { sugg.pool = suggFresh(sugg.pool); renderSugg(); }
}
function renderPlDetail() {
  const p = openPl;
  $('plName').textContent = p.name;
  const dur = p.tracks.reduce((a, x) => a + (x.duration || 0), 0);
  $('plMeta').textContent = [plMeta(p), dur ? fmt(dur) : ''].filter(Boolean).join(' · ');
  const list = $('plTracks');
  list.replaceChildren();
  p.tracks.forEach((tr, i) => {
    const li = el('li', 'item');
    li.append(el('span', 'idx', String(i + 1)), thumb(tr.thumbnail));
    const tx = el('div', 't');
    tx.append(el('b', '', tr.title), el('span', '', tr.artist || ''));
    const acts = el('div', 'acts');
    acts.append(
      iconBtn('playSm', t('playNowTip'), () => addTracks([tr], false, true), 'play'),
      iconBtn('plus', t('add'), () => addTracks([tr]), 'play'),
      iconBtn('x', t('remove'), async () => {
        try { const r = await api(`/api/playlists/${p.id}/tracks/${tr.id}`, { method: 'DELETE' }); openPl = r.playlist; pls = r.playlists; renderPlDetail(); } catch (e) { toast(e.message, true); }
      }),
    );
    li.append(tx, el('span', 'd', tr.duration ? fmt(tr.duration) : ''), acts);
    li.addEventListener('dblclick', () => addTracks([tr], false, true));
    list.append(li);
  });
  $('plTracksEmpty').hidden = p.tracks.length > 0;
  $('plPlay').disabled = !p.tracks.length;
}

const SUGG_SHOW = 8;
let sugg = { pid: null, round: 0, pool: [], loading: false, req: 0, based: 0 };
const vidKey = (u) => String(u || '').match(/[?&]v=([\w-]{11})/)?.[1] || u;
function suggFresh(list) {
  const have = new Set((openPl?.tracks || []).map((x) => vidKey(x.url)));
  return list.filter((x) => !have.has(vidKey(x.url)));
}
async function loadSugg({ more = false, silent = false } = {}) {
  if (!openPl) return;
  const pid = openPl.id;
  if (!more) { sugg = { pid, round: sugg.pid === pid ? sugg.round + 1 : 0, pool: silent ? sugg.pool : [], loading: true, req: sugg.req + 1, based: openPl.tracks.length }; }
  else { sugg.round += 1; sugg.req += 1; sugg.loading = !sugg.pool.length; }
  const req = sugg.req;
  renderSugg();
  try {
    const r = await api(`/api/playlists/${pid}/suggest?round=${sugg.round}`);
    if (req !== sugg.req || openPl?.id !== pid) return;
    const seen = new Set(sugg.pool.map((x) => vidKey(x.url)));
    const add = (r.suggestions || []).filter((x) => !seen.has(vidKey(x.url)));
    sugg.pool = suggFresh(more ? [...sugg.pool, ...add] : add);
  } catch (e) {
    if (req !== sugg.req) return;
  }
  sugg.loading = false;
  renderSugg();
}
function renderSugg() {
  const box = $('plSugg');
  if (!openPl || sugg.pid !== openPl.id) { box.hidden = true; return; }
  box.hidden = false;
  $('plSuggSub').textContent = t(sugg.based ? 'suggSub' : 'suggSubName');
  $('plSuggMore').disabled = sugg.loading;
  const list = $('plSuggList');
  const rows = sugg.pool.slice(0, SUGG_SHOW);
  const keep = new Set(rows.map((x) => vidKey(x.url)));
  for (const li of [...list.children]) if (!keep.has(li.dataset.k)) li.remove();
  rows.forEach((tr, i) => {
    const k = vidKey(tr.url);
    let li = list.querySelector(`li[data-k="${CSS.escape(k)}"]`);
    if (!li) {
      li = el('li', 'item');
      li.dataset.k = k;
      li.append(thumb(tr.thumbnail));
      const tx = el('div', 't');
      tx.append(el('b', '', tr.title), el('span', '', tr.artist || ''));
      const acts = el('div', 'acts');
      const addB = el('button', 'btn sm sugg-add', t('suggAdd'));
      addB.type = 'button'; addB.dataset.f = 'playlists'; addB.classList.toggle('locked', isLocked('playlists'));
      addB.addEventListener('click', (e) => { e.stopPropagation(); addSugg(tr, li); });
      acts.append(iconBtn('playSm', t('playNowTip'), () => addTracks([tr], false, true), 'play'), addB);
      li.append(tx, el('span', 'd', tr.duration ? fmt(tr.duration) : ''), acts);
      li.addEventListener('dblclick', () => addTracks([tr], false, true));
    }
    if (list.children[i] !== li) list.insertBefore(li, list.children[i] || null);
  });
  const empty = $('plSuggEmpty');
  empty.hidden = rows.length > 0;
  empty.textContent = t(sugg.loading ? 'suggLoading' : 'suggNone');
}
async function addSugg(tr, li) {
  if (isLocked('playlists')) return toast(t('lockedMe'), true);
  const pid = openPl?.id;
  if (!pid) return;
  const k = vidKey(tr.url);
  li.classList.add('sugg-out');
  try {
    const { id, ...track } = tr;
    const r = await api(`/api/playlists/${pid}/tracks`, { method: 'POST', body: { tracks: [track] } });
    pls = r.playlists;
    if (openPl?.id === pid) { openPl = r.playlist; renderPlDetail(); }
    sugg.pool = sugg.pool.filter((x) => vidKey(x.url) !== k);
    setTimeout(renderSugg, 160);
    if (sugg.pool.length < SUGG_SHOW / 2 && !sugg.loading) loadSugg({ more: true });
  } catch (e) {
    li.classList.remove('sugg-out');
    toast(e.message, true);
  }
}
async function playPl(id, opts) {
  try {
    const r = await api(`/api/playlists/${id}/play`, { method: 'POST', body: opts });
    if (r.state) render(r.state);
    toast(t('plQueued', { n: r.added }));
  } catch (e) { toast(e.message, true); }
}
async function deletePl(p) {
  if (!confirm(t('plDeleteAsk', { n: p.name }))) return;
  try { pls = (await api(`/api/playlists/${p.id}`, { method: 'DELETE' })).playlists; openPl = null; $('plDetail').hidden = true; $('plIndex').hidden = false; renderPlIndex(); } catch (e) { toast(e.message, true); }
}
async function createPl(name, tracks) {
  const r = await api('/api/playlists', { method: 'POST', body: { name, tracks } });
  pls = r.playlists; renderPlIndex();
  return r.playlist;
}
function closePop() { $('plPop').hidden = true; }
function otherServers() {
  const b = backends.find((x) => x.api === session?.api);
  const cur = tokenInfo(session?.token).g;
  return Object.entries(b?.servers || {}).filter(([g, v]) => g !== cur && v.exp > Date.now() && v.token);
}
function renderServerSwitch() {
  const many = otherServers().length > 0;
  $('server').classList.toggle('switch-on', many);
  $('server').setAttribute('role', many ? 'button' : 'presentation');
  $('server').title = many ? t('switchServer') : '';
}
function openServerPicker() {
  const list = otherServers();
  if (!list.length) return;
  const pop = $('plPop');
  pop.replaceChildren(el('div', 'pop-title', t('switchServer')));
  for (const [, v] of list) {
    const b = el('button', 'srv-pick'); b.type = 'button';
    if (v.icon) { const im = el('img'); im.src = v.icon; im.alt = ''; b.append(im); } else b.append(el('span', 'ava'));
    b.append(el('span', '', v.name || '?'));
    b.onclick = () => {
      closePop();
      const bk = backends.find((x) => x.api === session.api);
      bk.token = v.token; saveBackends(); restart();
    };
    pop.append(b);
  }
  pop.hidden = false;
  const r = $('server').getBoundingClientRect();
  const w = pop.offsetWidth;
  pop.style.left = `${Math.max(8, Math.min(r.right - w, innerWidth - w - 8))}px`;
  pop.style.top = `${r.bottom + 4}px`;
}
$('server').onclick = (e) => { e.stopPropagation(); if ($('plPop').hidden) openServerPicker(); else closePop(); };
async function openPlPicker(btn, tracks) {
  if (!pls.length) { try { pls = (await api('/api/playlists')).playlists; } catch { } }
  const pop = $('plPop');
  pop.replaceChildren(el('div', 'pop-title', t('plAddTo')));
  for (const p of pls) {
    const b = el('button', '', p.name); b.type = 'button';
    b.onclick = async () => {
      closePop();
      try {
        const r = await api(`/api/playlists/${p.id}/tracks`, { method: 'POST', body: { tracks } });
        pls = r.playlists; if (openPl?.id === p.id) { openPl = r.playlist; renderPlDetail(); } else renderPlIndex();
        toast(t('plAdded', { n: p.name }));
      } catch (e) { toast(e.message, true); }
    };
    pop.append(b);
  }
  const nb = el('button', 'pop-new', t('plNew')); nb.type = 'button';
  nb.onclick = async () => {
    closePop();
    const name = (prompt(t('plNewPh')) || '').trim();
    if (!name) return;
    try { const p = await createPl(name, tracks); toast(t('plAdded', { n: p.name })); } catch (e) { toast(e.message, true); }
  };
  pop.append(nb);
  pop.hidden = false;
  const r = btn.getBoundingClientRect();
  const w = pop.offsetWidth; const h = pop.offsetHeight;
  pop.style.left = `${Math.max(8, Math.min(r.right - w, innerWidth - w - 8))}px`;
  pop.style.top = `${r.bottom + 4 + h > innerHeight ? Math.max(8, r.top - h - 4) : r.bottom + 4}px`;
}
document.addEventListener('click', (e) => { if (!$('plPop').hidden && !$('plPop').contains(e.target)) closePop(); });
document.addEventListener('scroll', closePop, true);

function fillTextSelect(sel, list, value, firstLabel) {
  sel.replaceChildren();
  const first = el('option', '', firstLabel); first.value = ''; sel.append(first);
  for (const c of list) { const o = el('option', '', `# ${c.name}`); o.value = c.id; sel.append(o); }
  sel.value = value || '';
}
async function loadServerSettings() {
  if (!sessInfo || sessInfo.guest) { $('serverField').hidden = true; return; }
  try { channels = await api('/api/channels'); } catch { return; }
  $('serverField').hidden = false;
  const text = channels.text || [];
  fillTextSelect($('npChannel'), text, channels.npChannelId, '—');
  fillTextSelect($('webChannel'), text, channels.webChannelId, t('everywhere'));
  $('npEnabled').checked = !!channels.npEnabled;
  updateNpHint();
}
function updateNpHint() {
  const c = (channels.text || []).find((x) => x.id === $('npChannel').value);
  $('npHint').hidden = !(c && !c.canPost && $('npEnabled').checked);
}
async function saveServer(patch) {
  try { await api('/api/settings', { method: 'POST', body: patch }); Object.assign(channels, patch); updateNpHint(); toast(t('saved')); } catch (e) { toast(e.message, true); loadServerSettings(); }
}
const dur = (s) => { const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); return h ? `${h} h ${m} min` : `${m} min`; };
async function loadOwn() {
  if (!sessInfo?.ctl) { $('ownField').hidden = true; return; }
  $('ownField').hidden = false;
  loadPeople();
  try {
    const a = await api('/api/ctl/status');
    const box = $('ownStats');
    box.replaceChildren();
    const line = (k, v) => { const d = el('div'); d.append(document.createTextNode(`${k}: `), el('b', '', v)); box.append(d); };
    line('Bot', `${a.user || '?'} · ${t('upFor', { t: dur(a.uptime) })}`);
    line(t('mem'), `${a.memoryMb} MB · Node ${a.node} · ${a.platform}`);
    line('yt-dlp', `${a.ytdlp || '?'}${a.commit ? ` · Msik ${a.commit}` : ''} · Spotify ${a.spotify ? '✓' : '–'}`);
    line(t('servers'), String(a.guilds.length));
    const ul = el('ul');
    for (const g of a.guilds) ul.append(el('li', '', `${g.name} (${g.members}) · ${g.playing ? `▶ ${g.playing}${g.channel ? ` in ${g.channel}` : ''}` : t('none')}`));
    box.append(ul);
  } catch (e) { $('ownStats').textContent = e.message; }
}
async function openPanel(gid) {
  try {
    const r = await api('/api/ctl/open', { method: 'POST', body: { guildId: gid } });
    openDrawer(false);
    location.hash = `api=${encodeURIComponent(session.api)}&t=${encodeURIComponent(r.token)}`;
  } catch (e) { toast(e.message, true); }
}
async function loadPeople() {
  if (!sessInfo?.ctl) return;
  let r;
  try { r = await api('/api/ctl/people'); } catch { return; }
  $('ownHidden').checked = !!r.hidden;
  const sv = $('ownServers'); sv.replaceChildren();
  for (const g of (r.guilds || [])) {
    const li = el('li');
    const nm = el('span', 'nm', g.name || g.id);
    const bits = [
      g.here ? t('ownHere') : '',
      g.playing ? `${g.paused ? '⏸' : '▶'} ${g.playing}${g.channel ? ` · ${g.channel}` : ''}` : t('none'),
      g.playing && g.queue ? `+${g.queue}` : '',
      g.playing && g.volume != null ? `${g.volume}%` : '',
      g.filter || '',
      t('ownViewers', { n: g.viewers }),
    ].filter(Boolean).join(' · ');
    nm.append(el('small', '', bits));
    if (g.icon) { const im = el('img'); im.src = g.icon; im.alt = ''; li.append(im); } else li.append(el('span', 'ava'));
    li.append(nm);
    const b = el('button', 'btn ghost sm', t('ownOpen')); b.onclick = () => openPanel(g.id);
    li.append(b); sv.append(li);
  }
  if (!(r.guilds || []).length) sv.append(el('li', 'empty-row', t('ownNobody')));
  const ul = $('ownPeople'); ul.replaceChildren();
  for (const v of r.people) {
    const li = el('li');
    if (v.avatar) { const im = el('img'); im.src = v.avatar; im.alt = ''; li.append(im); } else li.append(el('span', 'ava'));
    const nm = el('span', 'nm', v.name);
    const extra = [v.self ? t('ownYou') : '', v.guest ? t('ownGuest') : '', v.id && !v.self ? v.id : '', v.guild || ''].filter(Boolean).join(' · ');
    if (extra) nm.append(el('small', '', extra));
    li.append(nm);
    if (v.offline) nm.querySelector('small')?.append(` · ${t('ownOffline')}`);
    if (!v.self && v.key) {
      const fb = el('button', `btn ghost sm feat-btn${v.locks?.length ? ' on' : ''}`, v.locks?.length ? t('ownFeatN', { n: v.locks.length }) : t('ownFeat'));
      fb.setAttribute('aria-expanded', String(openLocks.has(v.key)));
      fb.onclick = () => { if (openLocks.has(v.key)) openLocks.delete(v.key); else openLocks.add(v.key); loadPeople(); };
      li.append(fb);
    }
    if (!v.self && !v.offline) { const b = el('button', 'btn ghost sm danger', t('ownBlock')); b.onclick = () => block(v.id || v.name); li.append(b); }
    ul.append(li);
    if (!v.self && v.key && openLocks.has(v.key)) ul.append(lockRow(v, r.features || []));
  }
  if (!r.people.length) ul.append(el('li', 'empty-row', t('ownNobody')));
  renderBlocked(r.blocked);
}
const openLocks = new Set();
function lockRow(v, features) {
  const li = el('li', 'feat-row');
  const box = el('div', 'feat-chips');
  const cur = new Set(v.locks || []);
  for (const f of features) {
    const c = el('button', 'feat-chip', t(`f_${f}`));
    c.type = 'button';
    c.setAttribute('aria-pressed', String(cur.has(f)));
    c.onclick = async () => {
      const next = new Set(cur);
      if (next.has(f)) next.delete(f); else next.add(f);
      c.setAttribute('aria-pressed', String(next.has(f)));
      try {
        await api('/api/ctl/action', { method: 'POST', body: { action: 'locks', key: v.key, name: v.name, locks: [...next] } });
        if (!next.size) openLocks.add(v.key);
        loadPeople();
      } catch (e) { c.setAttribute('aria-pressed', String(cur.has(f))); toast(e.message, true); }
    };
    box.append(c);
  }
  li.append(box, el('small', 'muted', t('ownFeatHint')));
  return li;
}
function renderBlocked(list) {
  const ul = $('ownBlockedList'); ul.replaceChildren();
  for (const b of list) {
    const li = el('li'); li.append(el('span', 'nm', b));
    const btn = el('button', 'btn ghost sm', t('ownUnblock'));
    btn.onclick = async () => { try { renderBlocked((await api('/api/ctl/action', { method: 'POST', body: { action: 'unblock', value: b } })).blocked); } catch (e) { toast(e.message, true); } };
    li.append(btn); ul.append(li);
  }
  if (!list.length) ul.append(el('li', 'empty-row', t('ownNobody')));
}
async function block(value) {
  try {
    await api('/api/ctl/action', { method: 'POST', body: { action: 'block', value } });
    toast(t('ownBlockedOk', { n: value }));
    loadPeople();
  } catch (e) { toast(e.message, true); }
}
async function ownAction(action, okMsg) {
  try {
    const r = await api('/api/ctl/action', { method: 'POST', body: { action } });
    toast(r.output || okMsg || t('saved'));
    loadOwn();
  } catch (e) { toast(e.message, true); }
}

async function shareLink() {
  try {
    const r = await api('/api/share', { method: 'POST', body: {} });
    const link = `${location.origin}${location.pathname}#api=${encodeURIComponent(session.api)}&t=${encodeURIComponent(r.token)}`;
    try { await navigator.clipboard.writeText(link); } catch {
      const ta = el('textarea'); ta.value = link; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    toast(t('shareCopied', { h: Math.round((r.expires - Date.now()) / 3600000) }));
  } catch (e) { toast(e.message, true); }
}
function askName() {
  $('nameBox').hidden = false; $('nameBg').hidden = false;
  $('nameInput').value = '';
  setTimeout(() => $('nameInput').focus(), 50);
}

let sessInfo = null;
function renderSessionInfo() {
  if (!sessInfo) return;
  const when = new Date(sessInfo.exp).toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' });
  $('sessionInfo').textContent = `${sessInfo.name} · ${t('validUntil', { t: when })}`;
}
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-title]').forEach((n) => { n.title = t(n.dataset.i18nTitle); });
  document.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = t(n.dataset.i18nPh); });
  $('filter').options[0].textContent = t('filterNone');
  document.querySelectorAll('#langSeg button').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('#sourceSeg button').forEach((b) => b.classList.toggle('active', b.dataset.source === source));
  $('searchInput').placeholder = t(source === 'spotify' ? 'searchPhSpotify' : 'searchPh');
  renderSessionInfo();
  renderBackends();
  if (!$('help').hidden) renderHelp();
  if (state) render(state, true);
}
const ACCENTS = { titan: '#c9ab8c', alpine: '#7fa58a', rose: '#dca595', starlight: '#e6dac4', bordeaux: '#b5566a' };
function markSwatches() {
  const a = document.body.dataset.accent;
  document.querySelectorAll('.sw').forEach((b) => b.classList.toggle('active', b.dataset.accent === a));
}
function setAccent(a) {
  if (!ACCENTS[a]) return;
  store.set('accent', a);
  applyAccent(a);
}
function applyAccent(a) {
  if (!ACCENTS[a]) a = 'titan';
  document.body.dataset.accent = a;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', '#0e0d0c');
  markSwatches();
  const c = ACCENTS[a];
  document.querySelector('link[rel=icon]').href = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${c}"/><path d="M26 44a6 6 0 1 1-4-5.66V20l22-5v22a6 6 0 1 1-4-5.66V22.2l-14 3.2Z" fill="#15130f"/></svg>`)}`;
}
function openDrawer(open) {
  if (open) showView('settings');
  else if (view === 'settings') leavePage();
}
function leavePage() {
  if (document.body.classList.contains('standalone')) {
    document.body.classList.remove('standalone');
    $('drawer').hidden = true; $('help').hidden = true;
    view = 'player';
    $('mshell').hidden = true;
    start();
    return;
  }
  showView('player');
}

function closeHelpIfOpen() { if (view === 'help') closeHelp(); }

let toastTimer;
function toast(msg, err = false) {
  const n = $('toast');
  n.textContent = msg;
  n.className = `toast${err ? ' err' : ''}`;
  n.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { n.hidden = true; }, 3200);
}

const README = 'https://github.com/Labtoso/Bots/tree/Msik#readme';
const SW = '<div class="help-swatches"><button class="sw" data-accent="titan" style="--c:#c9ab8c" title="Wüstentitan"></button><button class="sw" data-accent="alpine" style="--c:#7fa58a" title="Alpengrün"></button><button class="sw" data-accent="rose" style="--c:#dca595" title="Roségold"></button><button class="sw" data-accent="starlight" style="--c:#e6dac4" title="Sternenlicht"></button><button class="sw" data-accent="bordeaux" style="--c:#b5566a" title="Bordeaux"></button></div>';
const CMD = (c) => `<div class="cmd"><code>${c}</code><button class="btn sm copy" type="button" data-copy="${c}"></button></div>`;
const GUIDE = {
  de: [
    ['Discord-Anwendung anlegen', `<ol>
      <li>Öffne das <a href="https://discord.com/developers/applications" target="_blank" rel="noopener">Discord Developer Portal</a> und melde dich mit deinem Discord-Konto an.</li>
      <li>Oben rechts auf <b>New Application</b>, Namen eingeben (z. B. <code>Msik</code>), Bedingungen abhaken, <b>Create</b>.</li>
      <li>Optional: Unter <b>General Information</b> ein Bild hochladen. So sieht der Bot in Discord aus.</li></ol>`],
    ['Token kopieren', `<ol>
      <li>Links auf <b>Bot</b> klicken.</li>
      <li>Bei <b>Token</b> auf <b>Reset Token</b>, bestätigen, dann <b>Copy</b>.</li>
      <li>Der Token ist das Passwort des Bots. Nie weitergeben. Taucht er irgendwo auf, einfach nochmal <b>Reset Token</b>.</li>
      <li>Die <b>Privileged Gateway Intents</b> brauchst du nicht, lass alle drei aus.</li></ol>`],
    ['Installieren', `<p><b>Windows</b> (keine extra Rechte nötig): PowerShell öffnen (Start → „PowerShell“) und einfügen, oder <a href="../Install.bat">Install.bat</a> laden und doppelklicken.</p>
      ${CMD('irm https://bot.labtoso.de/install.ps1 | iex')}
      <p>Token mit Rechtsklick einfügen. Danach läuft der Bot im Fenster „Msik“ und startet mit Windows.</p>
      <p><b>Linux / VPS</b> per SSH:</p>
      ${CMD('curl -fsSL https://bot.labtoso.de/install.sh | sudo bash')}
      <p>Fragt nach Token und Domain. <b>Mit Domain</b> (A-Record auf die Server-IP, Ports 80/443 offen) gibt es HTTPS und eine feste Adresse. <b>Ohne Domain</b> (Enter) nutzt er einen Tunnel, dessen Adresse sich bei jedem Neustart ändert.</p>`],
    ['Bot einladen', `<ol>
      <li><b>Windows:</b> Der Installer öffnet den Einladungslink selbst.</li>
      <li><b>Linux:</b> Der Link steht am Ende der Installation, sonst <code>journalctl -u msik | grep Einladen</code>.</li>
      <li><b>Von Hand:</b> Im Portal unter <b>OAuth2 → URL Generator</b> die Scopes <code>bot</code> und <code>applications.commands</code>, dazu die Rechte <b>View Channels</b>, <b>Connect</b>, <b>Speak</b>. Link unten kopieren und öffnen.</li>
      <li>Server auswählen und <b>Autorisieren</b>. Dafür brauchst du dort „Server verwalten“.</li></ol>`],
    ['Prüfen, ob er online ist', `<ol>
      <li>In Discord steht der Bot in der Mitgliederliste mit <b>grünem Punkt</b> und „<b>Spielt /web</b>“.</li>
      <li><b>Windows:</b> Im Fenster „Msik“ stehen <code>Eingeloggt als …</code> und <code>/web registriert</code>.</li>
      <li><b>Linux:</b> <code>systemctl status msik</code> zeigt <code>active (running)</code>, live mitlesen mit <code>journalctl -u msik -f</code>.</li></ol>`],
    ['Dashboard öffnen', `<ol>
      <li>Geh in Discord in einen Sprachkanal.</li>
      <li>Tipp <code>/web</code> und wähl den Befehl deines Bots. Beim ersten Mal kann es ein paar Minuten dauern, notfalls Discord mit <b>Strg+R</b> neu laden.</li>
      <li><b>Dashboard öffnen</b> klicken. Der Link gilt 12 Stunden, nur für dich.</li>
      <li>Ein <b>grüner Punkt</b> oben rechts heißt: verbunden. Jetzt oben einen Song suchen und <b>+</b> klicken, der Bot kommt in deinen Kanal.</li></ol>`],
    ['Backend verbinden', `<p><b>Das passiert automatisch.</b> Der Link von <code>/web</code> enthält die Adresse deines Backends und deinen Zugang. Das Dashboard verbindet sich damit von selbst und merkt sich das Backend. Du musst nichts eintragen.</p><ol>
      <li><b>Verbunden?</b> Oben rechts ist ein <b>grüner Punkt</b>, daneben dein Server. Rot heißt: keine Verbindung.</li>
      <li>Unter <b>Zahnrad → Backend</b> steht dein Backend mit grünem Punkt. Mit Klick wechselst du zwischen mehreren (z. B. PC und VPS).</li>
      <li><b>Von Hand hinzufügen</b> brauchst du nur für ein weiteres Backend. Die Adresse ist:
        <br>VPS mit Domain: <code>https://api.deinedomain.de</code>
        <br>Mit Tunnel (PC oder VPS ohne Domain): die <code>https://….trycloudflare.com</code>-Adresse, die der Bot als „Öffentliche API-Adresse“ anzeigt (Fenster „Msik“ bzw. <code>journalctl -u msik | grep API</code>).</li>
      <li>Danach einmal <code>/web</code> von diesem Bot ausführen, denn erst der Link gibt dir Zugriff.</li>
      <li><b>Kein grüner Punkt?</b> Bot offline oder neu gestartet (beim Tunnel ändert sich dann die Adresse). Einfach <code>/web</code> nochmal.</li></ol>`],
    ['Probleme lösen', `<ol>
      <li><b>Bot bleibt offline:</b> Läuft das Fenster bzw. der Dienst? Steht im Log „Token ungültig“, neuen Token holen und den Installer nochmal ausführen.</li>
      <li><b>/web fehlt:</b> Bot mit <code>applications.commands</code> neu einladen, Discord mit Strg+R neu laden.</li>
      <li><b>„Bot nicht erreichbar“:</b> Bot offline oder neu gestartet. Einfach <code>/web</code> nochmal.</li>
      <li><b>Kein Ton:</b> Der Bot braucht im Kanal <b>Verbinden</b> und <b>Sprechen</b>. Lautstärke prüfen.</li>
      <li><b>Domain geht nicht:</b> A-Record und Ports 80/443 prüfen, Fehler zeigt <code>journalctl -u caddy</code>.</li></ol>`],
    ['Updates und Entfernen', `<ol>
      <li><b>VPS / Linux:</b> Der Bot aktualisiert sich selbst. Alle 15 Minuten schaut er nach einer neuen Version, holt sie und startet neu. Läuft gerade Musik, wartet er damit, höchstens 6 Stunden.</li>
      <li>Updates ansehen: <code>journalctl -u msik-update</code>. Sofort prüfen: <code>sudo systemctl start msik-update</code>.</li>
      <li><b>Windows:</b> Zum Updaten den Installer einfach nochmal ausführen, Token und Einstellungen bleiben.</li>
      <li><b>Entfernen:</b> Unter Windows <code>Uninstall.bat</code> im Ordner <code>%LOCALAPPDATA%\\Msik</code> starten. Unter Linux:</li></ol>
      ${CMD('curl -fsSL https://bot.labtoso.de/uninstall.sh | sudo bash')}`],
    ['Musik steuern', `<ol>
      <li>Oben einfach lostippen: Die Treffer erscheinen beim Tippen, ohne Enter. Links (YouTube, Spotify, SoundCloud) einfügen geht genauso.</li>
      <li><b>Playlists:</b> Unter den Treffern stehen passende Playlists. <b>+</b> fügt die ganze Playlist hinzu, ein Klick zeigt erst die Titel. Einen Playlist-Link kannst du auch direkt einfügen.</li>
      <li><b>YouTube oder Spotify:</b> Unter Zahnrad → <b>Suche über</b> wählst du, wo gesucht wird. Gespielt wird immer über YouTube. Für die Spotify-Suche braucht der Bot einmal Spotify-Schlüssel (siehe README).</li>
      <li><b>Sprachkanal:</b> Unten im Player wählst du, wohin der Bot geht. „Automatisch“ heißt: in deinen Kanal. Wählst du einen Kanal, geht er sofort dorthin und merkt ihn sich für den Server.</li>
      <li><b>+</b> hängt den Titel hinten an, der <b>Pfeil nach oben</b> spielt ihn als Nächstes. Bei Playlists gibt es <b>Alle hinzufügen</b>.</li>
      <li>Die Warteschlange sortierst du per Ziehen. Doppelklick spielt sofort.</li>
      <li>Auf dem Fortschrittsbalken spulst du, die <b>Leertaste</b> pausiert. Effekte und Autoplay findest du unter dem Lautstärkeregler.</li></ol>`],
    ['Farbe und Sprache ändern', `<ol>
      <li>Klick oben links aufs <b>Zahnrad</b>.</li>
      <li>Unter <b>Akzentfarbe</b> einen der drei Kreise antippen. Du kannst es auch gleich hier ausprobieren:</li></ol>${SW}
      <p>Die Farbe ändert sofort Logo, Play-Knopf, Regler, Schalter und Fortschritt und bleibt in diesem Browser gespeichert.</p>
      <p>Bei <b>Sprache</b> wechselst du zwischen Deutsch und Englisch.</p>`],
  ],
  en: [
    ['Create a Discord application', `<ol>
      <li>Open the <a href="https://discord.com/developers/applications" target="_blank" rel="noopener">Discord Developer Portal</a> and sign in with your Discord account.</li>
      <li>Click <b>New Application</b> at the top right, enter a name (e.g. <code>Msik</code>), accept the terms, <b>Create</b>.</li>
      <li>Optional: upload a picture under <b>General Information</b>. That is how the bot looks in Discord.</li></ol>`],
    ['Copy the token', `<ol>
      <li>Click <b>Bot</b> on the left.</li>
      <li>Under <b>Token</b> click <b>Reset Token</b>, confirm, then <b>Copy</b>.</li>
      <li>The token is the bot's password. Never share it. If it leaks, just <b>Reset Token</b> again.</li>
      <li>You do not need the <b>Privileged Gateway Intents</b>, leave all three off.</li></ol>`],
    ['Install', `<p><b>Windows</b> (no extra rights needed): open PowerShell (Start → "PowerShell") and paste this, or download <a href="../Install.bat">Install.bat</a> and double-click it.</p>
      ${CMD('irm https://bot.labtoso.de/install.ps1 | iex')}
      <p>Paste the token with a right click. The bot then runs in the "Msik" window and starts with Windows.</p>
      <p><b>Linux / VPS</b> over SSH:</p>
      ${CMD('curl -fsSL https://bot.labtoso.de/install.sh | sudo bash')}
      <p>Asks for the token and a domain. <b>With a domain</b> (A record to the server IP, ports 80/443 open) you get HTTPS and a fixed address. <b>Without</b> (Enter) it uses a tunnel whose address changes on every restart.</p>`],
    ['Invite the bot', `<ol>
      <li><b>Windows:</b> the installer opens the invite link for you.</li>
      <li><b>Linux:</b> the link is shown at the end of the install, or <code>journalctl -u msik | grep Einladen</code>.</li>
      <li><b>By hand:</b> in the portal under <b>OAuth2 → URL Generator</b> pick the scopes <code>bot</code> and <code>applications.commands</code> and the permissions <b>View Channels</b>, <b>Connect</b>, <b>Speak</b>. Copy the link at the bottom and open it.</li>
      <li>Pick your server and click <b>Authorize</b>. You need "Manage Server" there.</li></ol>`],
    ['Check that it is online', `<ol>
      <li>In Discord the bot shows in the member list with a <b>green dot</b> and "<b>Playing /web</b>".</li>
      <li><b>Windows:</b> the "Msik" window shows <code>Eingeloggt als …</code> and <code>/web registriert</code>.</li>
      <li><b>Linux:</b> <code>systemctl status msik</code> shows <code>active (running)</code>, follow the log with <code>journalctl -u msik -f</code>.</li></ol>`],
    ['Open the dashboard', `<ol>
      <li>Join a voice channel in Discord.</li>
      <li>Type <code>/web</code> and pick your bot's command. The first time it can take a few minutes, reload Discord with <b>Ctrl+R</b> if needed.</li>
      <li>Click <b>Open dashboard</b>. The link is valid for 12 hours, only for you.</li>
      <li>A <b>green dot</b> at the top right means connected. Search a song at the top and click <b>+</b>, the bot joins your channel.</li></ol>`],
    ['Connect the backend', `<p><b>This happens automatically.</b> The <code>/web</code> link contains your backend's address and your access. The dashboard connects on its own and remembers the backend. You do not need to enter anything.</p><ol>
      <li><b>Connected?</b> There is a <b>green dot</b> at the top right next to your server. Red means no connection.</li>
      <li>Under <b>gear → Backend</b> your backend is listed with a green dot. Click to switch between several (e.g. PC and VPS).</li>
      <li><b>Adding by hand</b> is only needed for another backend. The address is:
        <br>VPS with a domain: <code>https://api.yourdomain.com</code>
        <br>With the tunnel (PC or VPS without a domain): the <code>https://….trycloudflare.com</code> address the bot shows as "Öffentliche API-Adresse" (the "Msik" window or <code>journalctl -u msik | grep API</code>).</li>
      <li>Then run <code>/web</code> from that bot once, because the link is what gives you access.</li>
      <li><b>No green dot?</b> The bot is offline or restarted (with the tunnel the address changes). Just run <code>/web</code> again.</li></ol>`],
    ['Troubleshooting', `<ol>
      <li><b>Bot stays offline:</b> is the window or service running? If the log says "Token ungültig", get a new token and run the installer again.</li>
      <li><b>/web missing:</b> invite the bot again with <code>applications.commands</code>, reload Discord with Ctrl+R.</li>
      <li><b>"Bot unreachable":</b> the bot is offline or restarted. Just run <code>/web</code> again.</li>
      <li><b>No sound:</b> the bot needs <b>Connect</b> and <b>Speak</b> in that channel. Check the volume.</li>
      <li><b>Domain not working:</b> check the A record and ports 80/443, errors are in <code>journalctl -u caddy</code>.</li></ol>`],
    ['Updates and removal', `<ol>
      <li><b>VPS / Linux:</b> the bot updates itself. Every 15 minutes it checks for a new version, pulls it and restarts. If music is playing it waits, at most 6 hours.</li>
      <li>See updates: <code>journalctl -u msik-update</code>. Check right now: <code>sudo systemctl start msik-update</code>.</li>
      <li><b>Windows:</b> to update, just run the installer again. Token and settings are kept.</li>
      <li><b>Remove:</b> on Windows run <code>Uninstall.bat</code> in <code>%LOCALAPPDATA%\\Msik</code>. On Linux:</li></ol>
      ${CMD('curl -fsSL https://bot.labtoso.de/uninstall.sh | sudo bash')}`],
    ['Control the music', `<ol>
      <li>Just start typing at the top: results appear as you type, no Enter needed. Pasting links (YouTube, Spotify, SoundCloud) works the same way.</li>
      <li><b>Playlists:</b> matching playlists appear below the results. <b>+</b> adds the whole playlist, a click shows its tracks first. You can also paste a playlist link.</li>
      <li><b>YouTube or Spotify:</b> under gear → <b>Search with</b> you pick where to search. Playback always comes from YouTube. Spotify search needs Spotify keys on the bot once (see README).</li>
      <li><b>Voice channel:</b> at the bottom of the player you pick where the bot goes. "Automatic" means your channel. Pick a channel and it moves there at once and remembers it for the server.</li>
      <li><b>+</b> adds it to the end, the <b>up arrow</b> plays it next. Playlists get <b>Add all</b>.</li>
      <li>Drag to reorder the queue. Double-click plays right away.</li>
      <li>Click the progress bar to seek, <b>Space</b> pauses. Effects and autoplay are below the volume slider.</li></ol>`],
    ['Change colour and language', `<ol>
      <li>Click the <b>gear</b> at the top left.</li>
      <li>Under <b>Accent colour</b>, tap one of the three circles. You can try it right here:</li></ol>${SW}
      <p>The colour changes the logo, play button, sliders, switches and progress at once and is saved in this browser.</p>
      <p>Under <b>Language</b> you switch between German and English.</p>`],
  ],
};
let helpIdx = 0;
function renderHelp() {
  const steps = GUIDE[lang];
  const [title, html] = steps[helpIdx];
  $('helpTitle').textContent = title;
  $('helpBody').innerHTML = html;
  $('helpStep').textContent = t('stepOf', { a: helpIdx + 1, b: steps.length });
  $('helpDots').replaceChildren(...steps.map((_, i) => el('span', i === helpIdx ? 'on' : '')));
  $('helpPrev').disabled = helpIdx === 0;
  $('helpNext').textContent = helpIdx === steps.length - 1 ? t('done') : t('nextStep');
  $('helpBody').querySelectorAll('.copy').forEach((b) => {
    b.textContent = t('copy');
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = t('copied'); } catch { }
      setTimeout(() => { b.textContent = t('copy'); }, 1500);
    });
  });
  $('helpBody').querySelectorAll('.sw').forEach((b) => {
    b.title = b.dataset.accent;
    b.addEventListener('click', () => setAccent(b.dataset.accent));
  });
  markSwatches();
}
function openHelp(step = 0) {
  helpIdx = step;
  renderHelp();
  showView('help');
}
function closeHelp() { store.set('helpSeen', true); leavePage(); }

$('openSettings').innerHTML = svg('gear');
$('closeSettings').innerHTML = svg('x');
$('closeResults').innerHTML = svg('x');
$('btnPrev').innerHTML = svg('prev');
$('btnNext').innerHTML = svg('next');
$('btnShuffle').innerHTML = svg('shuffle');
$('searchIcon').innerHTML = svg('search');
$('coverPh').innerHTML = svg('note');

$('openSettings').onclick = () => { renderBackends(); backends.forEach(checkHealth); openDrawer(true); if (session) { loadServerSettings(); loadOwn(); } };
$('closeSettings').onclick = () => openDrawer(false);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (view === 'settings') leavePage(); closeHelpIfOpen(); $('results').hidden = true; }
  const typing = ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName);
  if (e.code === 'Space' && !typing && state?.current) { e.preventDefault(); control('toggle'); }
});
document.querySelectorAll('#sourceSeg button').forEach((b) => b.addEventListener('click', () => {
  source = b.dataset.source; store.set('source', source); applyLang();
  const q = $('searchInput').value.trim();
  if (q.length >= 2 && !isLink(q)) doSearch(q);
}));
document.querySelectorAll('#langSeg button').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.lang; store.set('lang', lang); applyLang();
}));
document.querySelectorAll('#swatches .sw').forEach((b) => {
  b.type = 'button';
  b.addEventListener('click', () => setAccent(b.dataset.accent));
});
$('openHelp').innerHTML = svg('help');
$('closeHelp').innerHTML = svg('x');
$('openHelp').onclick = () => openHelp(0);
$('gateHelp').onclick = () => openHelp(0);
$('drawerHelp').onclick = () => openHelp(0);
$('closeHelp').onclick = closeHelp;
$('helpPrev').onclick = () => { if (helpIdx > 0) { helpIdx--; renderHelp(); } };
$('helpNext').onclick = () => { if (helpIdx < GUIDE[lang].length - 1) { helpIdx++; renderHelp(); } else closeHelp(); };
$('logout').onclick = () => {
  const b = backends.find((x) => x.api === activeApi);
  if (b) { delete b.token; saveBackends(); }
  session = null; openDrawer(false); renderBackends(); showGate('none');
};
function useLink(text) {
  const m = String(text || '').match(/[#&?]?(api=[^\s&#]+&t=[^\s&#]+)/);
  if (!m) return false;
  location.hash = m[1];
  return true;
}
$('pasteForm').onsubmit = (e) => {
  e.preventDefault();
  if (!useLink($('pasteInput').value)) toast(t('pasteBad'));
  else $('pasteInput').value = '';
};
$('gateBackend').onclick = () => { renderBackends(); backends.forEach(checkHealth); openDrawer(true); };
$('addBackend').addEventListener('submit', (e) => {
  e.preventDefault();
  if (useLink($('backendInput').value)) { $('backendInput').value = ''; openDrawer(false); return; }
  const v = norm($('backendInput').value);
  if (!/^https:\/\/[^\s/]+/.test(v) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?/.test(v)) return toast(t('invalidUrl'), true);
  const b = upsertBackend(v);
  $('backendInput').value = '';
  toast(t('backendAdded'));
  checkHealth(b);
  selectBackend(v);
});
$('gateRetry').onclick = () => start();
$('shareIcon').innerHTML = svg('link');
$('closeLog').innerHTML = svg('x');
$('npEnabled').onchange = (e) => saveServer({ npEnabled: e.target.checked, npChannelId: $('npChannel').value || null });
$('npChannel').onchange = (e) => saveServer({ npChannelId: e.target.value || null });
$('webChannel').onchange = (e) => saveServer({ webChannelId: e.target.value || null });
$('ownHidden').onchange = async (e) => {
  try { await api('/api/ctl/action', { method: 'POST', body: { action: 'hidden', on: e.target.checked } }); toast(t(e.target.checked ? 'ownHiddenOn' : 'ownHiddenOff')); } catch (er) { toast(er.message, true); e.target.checked = !e.target.checked; }
};
$('ownBlockForm').onsubmit = (e) => {
  e.preventDefault();
  const v = $('ownBlockInput').value.trim();
  if (v) { block(v); $('ownBlockInput').value = ''; }
};
$('ownRevoke').onclick = () => ownAction('revokeGuests', t('ownRevoked'));
$('ownStop').onclick = () => ownAction('stopAll', t('ownStopped'));
$('ownYtdlp').onclick = (e) => { e.target.disabled = true; ownAction('ytdlp').finally(() => { e.target.disabled = false; }); };
$('ownRestart').onclick = () => { if (confirm(t('ownRestartAsk'))) ownAction('restart', t('ownRestarting')); };
const closeLog = () => { $('logBox').hidden = true; $('logBg').hidden = true; };
$('closeLog').onclick = closeLog; $('logBg').onclick = closeLog;
$('ownLogs').onclick = async () => {
  try {
    const r = await api('/api/ctl/logs');
    $('logPre').textContent = r.lines.join('\n') || '—';
    $('logBox').hidden = false; $('logBg').hidden = false;
    $('logPre').scrollTop = $('logPre').scrollHeight;
  } catch (e) { toast(e.message, true); }
};
$('plBack').innerHTML = svg('back');
$('plShuffle').innerHTML = svg('shuffle');
$('plQueue').innerHTML = svg('queueAdd');
$('plRename').innerHTML = svg('edit');
$('plDelete').innerHTML = svg('trash');
$('plBack').onclick = () => { openPl = null; $('plDetail').hidden = true; $('plIndex').hidden = false; renderPlIndex(); };
$('plPlay').onclick = () => openPl && playPl(openPl.id, { replace: true });
$('plSuggMore').onclick = () => loadSugg();
$('plShuffle').onclick = () => openPl && playPl(openPl.id, { replace: true, shuffle: true });
$('plQueue').onclick = () => openPl && playPl(openPl.id, {});
$('plDelete').onclick = () => openPl && deletePl({ id: openPl.id, name: openPl.name });
$('plRename').onclick = async () => {
  if (!openPl) return;
  const name = (prompt(t('plRenameAsk'), openPl.name) || '').trim();
  if (!name) return;
  try { const r = await api(`/api/playlists/${openPl.id}`, { method: 'PATCH', body: { name } }); openPl = r.playlist; pls = r.playlists; renderPlDetail(); } catch (e) { toast(e.message, true); }
};
$('plNewForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('plNewName').value.trim();
  if (!name) return;
  try { const p = await createPl(name); $('plNewName').value = ''; toast(t('plCreated', { n: p.name })); showPl(p.id); } catch (err) { toast(err.message, true); }
});
$('plSaveQueue').onclick = async () => {
  const tracks = [state?.current, ...(state?.queue || [])].filter(Boolean);
  if (!tracks.length) return toast(t('queueEmpty'), true);
  const name = (prompt(t('plNewPh'), `${t('queue')} ${new Date().toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB')}`) || '').trim();
  if (!name) return;
  try { const p = await createPl(name, tracks); toast(t('plSaved', { n: p.name })); } catch (err) { toast(err.message, true); }
};
$('shareLink').onclick = shareLink;
$('nameForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const n = $('nameInput').value.trim().slice(0, 32);
  if (!n) return;
  store.set('guestName', n);
  $('nameBox').hidden = true; $('nameBg').hidden = true;
});

$('btnPlay').onclick = () => control('toggle');
$('btnNext').onclick = () => control('skip');
$('btnPrev').onclick = () => control('previous');
$('btnShuffle').onclick = () => control('shuffle');
$('btnLoop').onclick = () => control('loop');
$('btnStop').onclick = () => control('stop');
$('btnLeave').onclick = () => control('leave');
$('btnClear').onclick = () => control('clear');
$('filter').onchange = (e) => control('filter', e.target.value);
$('autoplay').onchange = (e) => control('autoplay', e.target.checked);

let volTimer; let volSent = 0;
$('volume').addEventListener('input', (e) => {
  const v = Number(e.target.value);
  setVolumeUI(v);
  clearTimeout(volTimer);
  const now = performance.now();
  if (now - volSent > 70) { volSent = now; control('volume', v); } else volTimer = setTimeout(() => { volSent = performance.now(); control('volume', v); }, 70);
});
$('btnMute').onclick = () => {
  const v = Number($('volume').value);
  if (v > 0) { lastVol = v; store.set('lastVol', v); control('volume', 0); } else control('volume', lastVol || 60);
};

const seek = $('seek');
seek.addEventListener('input', () => {
  seeking = true;
  const d = state?.current?.duration || 0;
  seek.style.setProperty('--p', `${seek.value}%`);
  $('pos').textContent = fmt((seek.value / 100) * d);
});
seek.addEventListener('change', async () => {
  const d = state?.current?.duration || 0;
  const to = (seek.value / 100) * d;
  tickBase = { pos: to, at: performance.now() };
  await control('seek', to);
  seeking = false;
});

$('searchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('searchInput').value.trim();
  if (q) doSearch(q);
});
$('searchInput').addEventListener('input', liveSearch);
$('searchInput').addEventListener('focus', () => { if ($('searchInput').value.trim().length >= 2 && $('resultList').childElementCount) $('results').hidden = false; });
$('channelSel').addEventListener('change', (e) => { chooseChannel(e.target.value); e.target.blur(); });
$('channelSel').addEventListener('pointerdown', loadChannels);
$('channelSel').addEventListener('focus', loadChannels);
$('closeResults').onclick = () => { $('results').hidden = true; };
$('addAll').onclick = addAll;

document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => {
  tab = b.dataset.tab;
  document.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x === b));
  $('queueList').hidden = tab !== 'queue';
  $('historyList').hidden = tab !== 'history';
  $('plView').hidden = tab !== 'playlists';
  if (tab === 'playlists') loadPlaylists();
  if (view === 'player' || view === 'playlists') { const v = tab === 'playlists' ? 'playlists' : 'player'; if (v !== view) { view = v; renderNav(); } }
  $('btnClear').hidden = tab !== 'queue';
  $('qTotal').hidden = tab !== 'queue';
  updateEmpty();
}));

applyAccent(store.get('accent', 'titan'));
applyLang();
loadPresetBackends().then(() => {
  renderBackends();
  start();
  if (location.hash === '#guide') {
    history.replaceState(null, '', location.pathname + location.search);
    openHelp(0);
  }
});
setInterval(() => { if (state) renderActivity(state); }, 30000);

const NAV_ICONS = {
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
  prank: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
};
const navSvg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${NAV_ICONS[k] || I[k] || ''}</svg>`;
const L = (de, en) => (lang === 'de' ? de : en);
let view = 'player';
let stopPrank = null;
function renderNav() {
  const items = [
    ['player', 'music', L('Player', 'Player')],
    ['playlists', 'list', L('Playlists', 'Playlists')],
    ['settings', 'gear', L('Einstellungen', 'Settings')],
    ['help', 'help', L('Anleitung', 'Guide')],
  ];
  const own = [];
  if (sessInfo?.ctl) own.push(['bot', 'bot', L('Bot-Profil', 'Bot profile')], ['own', 'key', L('Sperren & Debug', 'Block & debug')]);
  if (sessInfo?.prank) own.push(['prank', 'prank', 'Prank']);
  const btn = ([id, ic, label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = view === id ? 'on' : '';
    b.innerHTML = `${navSvg(ic)}<span></span>`;
    b.querySelector('span').textContent = label;
    b.onclick = () => navGo(id);
    return b;
  };
  const nav = $('snav');
  nav.replaceChildren(...items.map(btn));
  if (own.length) {
    const h4 = document.createElement('h4'); h4.textContent = L('Nur für dich', 'Only for you');
    nav.append(h4, ...own.map(btn));
  }
  nav.append(legalLink('nav-legal'));
}
function legalLink(cls) {
  const a = document.createElement('a');
  a.className = `legal-link ${cls}`;
  a.href = 'https://labtoso.de/impressum';
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = 'Impressum';
  return a;
}
function showView(id) {
  view = id;
  if ((id === 'settings' || id === 'help') && $('mshell').hidden) {
    document.body.classList.add('standalone');
    $('gate').hidden = true;
    $('mshell').hidden = false;
  }
  $('drawer').hidden = id !== 'settings';
  $('help').hidden = id !== 'help';
  $('app').hidden = id !== 'player' && id !== 'playlists';
  $('viewBot').hidden = id !== 'bot';
  $('viewPrank').hidden = id !== 'prank';
  if (id !== 'prank' && stopPrank) { stopPrank(); stopPrank = null; $('viewPrank').replaceChildren(); }
  renderNav();
  window.scrollTo(0, 0);
}
function navGo(id) {
  document.body.classList.remove('nav-open');
  if (id === 'settings' || id === 'own') {
    $('openSettings').click();
    if (id === 'own') setTimeout(() => $('ownField').scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    return;
  }
  if (id === 'help') { openHelp(0); return; }
  if (id === 'playlists') {
    showView('playlists');
    document.querySelector('.tab[data-tab="playlists"]')?.click();
    $('plView').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }
  if (id === 'bot' && sessInfo?.ctl) { showView('bot'); renderBotView(); return; }
  if (id === 'prank' && sessInfo?.prank) {
    showView('prank');
    const v = $('viewPrank');
    v.replaceChildren();
    const h1 = document.createElement('h1'); h1.textContent = 'Prank';
    const p = document.createElement('p'); p.className = 'muted'; p.textContent = L('Harmlose Scherze für diesen Server. Nur du siehst diesen Bereich, alles lässt sich jederzeit stoppen.', 'Harmless jokes for this server. Only you see this, everything can be stopped at any time.');
    const box = document.createElement('div');
    v.append(h1, p, box);
    stopPrank = window.PrankUI.mount(box, { api, toast });
    return;
  }
  showView('player');
}
async function renderBotView() {
  const v = $('viewBot');
  v.innerHTML = `<h1>${L('Bot-Profil', 'Bot profile')}</h1><p class="muted">${L('Alles hier gilt auf allen Servern, nur der Spitzname nicht. Discord erlaubt 2 Namensänderungen pro Stunde.', 'Everything here applies on every server except the nickname. Discord allows 2 name changes per hour.')}</p>`;
  let pr;
  try { pr = await api('/api/ctl/profile'); } catch (e) { v.append(Object.assign(document.createElement('p'), { textContent: e.message })); return; }
  const pres = { status: 'online', type: 'playing', text: '', song: false, ...(pr.presence || {}) };
  const STATUS = [['online', L('Online', 'Online')], ['idle', L('Abwesend', 'Idle')], ['dnd', L('Bitte nicht stören', 'Do not disturb')], ['invisible', L('Unsichtbar', 'Invisible')]];
  const TYPES = [['playing', L('Spielt', 'Playing')], ['listening', L('Hört', 'Listening to')], ['watching', L('Schaut', 'Watching')], ['competing', L('Tritt an bei', 'Competing in')], ['custom', L('Eigener Status', 'Custom status')]];
  const wrap = document.createElement('div');
  wrap.className = 'prof-wrap';
  wrap.innerHTML = `
    <div class="prof-card" aria-hidden="true">
      <div class="pc-banner"></div>
      <div class="pc-head"><span class="pc-av"><img alt=""><i class="pc-dot"></i></span></div>
      <div class="pc-body"><b class="pc-name"></b><span class="pc-act"></span><p class="pc-bio"></p></div>
    </div>
    <div class="panel prof">
      <h3>${L('Aussehen', 'Look')}</h3>
      <div class="row2">
        <button class="btn sm" type="button" data-pick="avatar">${L('Bild wählen', 'Choose picture')}</button>
        <button class="btn sm" type="button" data-pick="banner">${L('Banner wählen', 'Choose banner')}</button>
        <input type="file" accept="image/png,image/jpeg,image/gif,image/webp" hidden>
      </div>
      <label>${L('Name des Bots', 'Bot name')}<input data-name maxlength="32"></label>
      <label>${L('Spitzname auf diesem Server (leer = Name)', 'Nickname on this server (empty = name)')}<input data-nick maxlength="32"></label>
      <label><span class="lbl-row">${L('Über mich', 'About me')}<small data-count></small></span><textarea data-bio maxlength="400" rows="4"></textarea></label>
      <h3>${L('Status', 'Status')}</h3>
      <div class="seg prof-seg" data-status>${STATUS.map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>
      <h3>${L('Aktivität', 'Activity')}</h3>
      <div class="act-row">
        <label class="select"><select data-type>${TYPES.map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
        <input data-text maxlength="128" placeholder="${L('leer = keine Aktivität', 'empty = no activity')}">
      </div>
      <label class="switch"><input type="checkbox" data-song><span class="track"></span><span>${L('Beim Abspielen „Hört …“ mit dem aktuellen Song zeigen', 'While playing, show “Listening to …” with the current song')}</span></label>
      <div><button class="btn primary" type="button" data-save>${L('Speichern', 'Save')}</button></div>
    </div>`;
  v.append(wrap);
  const q = (sel) => wrap.querySelector(sel);
  const pick = { avatar: '', banner: '' };
  let target = 'avatar';
  q('[data-name]').value = pr.name || '';
  q('[data-nick]').value = pr.nick || '';
  q('[data-bio]').value = pr.bio || '';
  q('[data-type]').value = pres.type;
  q('[data-text]').value = pres.text || '';
  q('[data-song]').checked = !!pres.song;
  const preview = () => {
    q('.pc-av img').src = pick.avatar || pr.avatar || 'icon.svg';
    const bn = pick.banner || pr.banner;
    q('.pc-banner').style.backgroundImage = bn ? `url("${bn}")` : '';
    q('.pc-name').textContent = q('[data-nick]').value.trim() || q('[data-name]').value.trim() || 'Bot';
    q('.pc-dot').dataset.s = pres.status;
    const type = q('[data-type]').value; const text = q('[data-text]').value.trim();
    const lead = TYPES.find(([k]) => k === type)?.[1];
    q('.pc-act').textContent = !text ? '' : type === 'custom' ? text : `${lead} ${text}`;
    const bio = q('[data-bio]').value;
    q('.pc-bio').textContent = bio;
    q('[data-count]').textContent = `${bio.length}/400`;
    wrap.querySelectorAll('[data-status] button').forEach((b) => b.classList.toggle('active', b.dataset.k === pres.status));
  };
  wrap.querySelectorAll('[data-status] button').forEach((b) => { b.onclick = () => { pres.status = b.dataset.k; preview(); }; });
  ['[data-name]', '[data-nick]', '[data-bio]', '[data-text]'].forEach((sel) => q(sel).addEventListener('input', preview));
  q('[data-type]').onchange = preview;
  const file = q('input[type=file]');
  wrap.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => { target = b.dataset.pick; file.value = ''; file.click(); }; });
  file.onchange = () => {
    const x = file.files[0]; if (!x) return;
    if (x.size > 8e6) { toast(L('Bild ist zu groß (max. 8 MB).', 'Picture too big (max 8 MB).'), true); return; }
    const r = new FileReader(); r.onload = () => { pick[target] = r.result; preview(); }; r.readAsDataURL(x);
  };
  preview();
  q('[data-save]').onclick = async (e) => {
    e.target.disabled = true;
    try {
      pr = await api('/api/ctl/profile', {
        method: 'POST',
        body: {
          name: q('[data-name]').value.trim(), nick: q('[data-nick]').value, bio: q('[data-bio]').value,
          avatar: pick.avatar || undefined, banner: pick.banner || undefined,
          presence: { status: pres.status, type: q('[data-type]').value, text: q('[data-text]').value, song: q('[data-song]').checked },
        },
      });
      pick.avatar = ''; pick.banner = '';
      preview();
      toast(L('Bot-Profil gespeichert', 'Bot profile saved'));
    } catch (er) { toast(er.message, true); }
    e.target.disabled = false;
  };
}
$('menuBtn').onclick = (e) => { e.stopPropagation(); document.body.classList.toggle('nav-open'); };
document.addEventListener('click', (e) => { if (document.body.classList.contains('nav-open') && !e.target.closest('#snav') && !e.target.closest('#menuBtn')) document.body.classList.remove('nav-open'); });
