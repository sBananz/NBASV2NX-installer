// Interface texts. Works in the page and in the worker (no DOM here). Static
// texts in index.html name their key with data-i18n (plain text) or
// data-i18n-html (our own text with markup). Adapted from
// the-simpsons-game-nx-installer.

export const LANGUAGES = [
  { code: 'en', name: 'English', short: 'EN' },
  { code: 'es', name: 'Español', short: 'ES' },
  { code: 'pt-BR', name: 'Português (Brasil)', short: 'PT' },
];

const A = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const README = 'https://github.com/R-drg/defjam-sw#installing-on-the-switch';
const NFSU2 = A('https://github.com/antoxa2584x/nfsu2-sw', 'nfsu2-sw');
const ANTOXA = A('https://github.com/antoxa2584x', 'Anton Artemov');
const XBOXRECOMP = A('https://github.com/sp00nznet/xboxrecomp', 'xboxrecomp');
const SPOON = A('https://github.com/sp00nznet', 'Ned Heller');
const XEMU = A('https://github.com/xemu-project/xemu', 'xemu');
const LIBNX = A('https://github.com/switchbrew/libnx', 'libnx');
const DKP = A('https://devkitpro.org', 'devkitPro');
const SDL = A('https://www.libsdl.org', 'SDL');
const MESA = A('https://www.mesa3d.org', 'Mesa');
const NFSMW = A('https://github.com/StevensND/nfsmw-nx-installer', 'nfsmw-nx-installer');
const SIMPSONS = A('https://github.com/R-drg/the-simpsons-game-nx-installer', 'the-simpsons-game-nx-installer');
const RODRIGO = A('https://github.com/R-drg', 'Rodrigo Ferreira');

const TEXTS = {
  en: {
    lead:
      'Builds the <strong>Nintendo Switch</strong> package of <strong>Def Jam: Fight for NY</strong> from your own ' +
      '<strong>original Xbox</strong> copy. Everything runs in <strong>this browser</strong>: your game files are never uploaded.',
    languageBar: 'Language',
    step1: '1. Choose your game',
    formatIso: 'Disc image (.iso)',
    formatFolder: 'Game folder',
    formatHint:
      'A full disc dump or an xiso both work. For the <strong>game folder</strong>, select the folder that contains ' +
      '<code>default.xbe</code> and the disc\'s folders (<code>assets</code>, <code>audio</code>, <code>movies</code>…).',
    nothingChosen: 'Nothing chosen yet.',
    chosenFile: '{name} ({size})',
    chosenFolder: '{name}: {count} files ({size})',
    chosenFolderOne: '{name}: 1 file ({size})',
    step2: '2. Create the package',
    step2First: 'Installing for the first time:',
    create: 'Create defjam-sw.zip',
    step2Update: 'Already installed, and you only want the new version (<code>defjamx.nro</code> and the licences):',
    createUpdate: 'Create defjam-sw-update.zip',
    step3: '3. Copy it to the Switch',
    step3Extract: 'Extract the downloaded <code>.zip</code> into <code>sdmc:/switch/</code>: you get <code>sdmc:/switch/defjamx/</code>.',
    step3Start:
      'Hold <strong>R</strong> while starting any installed game to open the <strong>Homebrew Menu</strong> (title takeover: ' +
      'the Album does not have enough memory), then start <strong>Def Jam: Fight for NY</strong>. Settings are in ' +
      `<code>defjamx_env.txt</code>. More in the ${A(README, 'README')}.`,
    checking: 'Checking your game…',
    supported: 'Supported: the USA release',
    executableOnly:
      'Supported, but the disc\'s data folders are missing: choose the whole game to create the full package. The ' +
      'update package only needs default.xbe.',
    wrongRelease:
      'This is Def Jam: Fight for NY, but not the release this port is made for, so it cannot run it. Only the USA ' +
      'Xbox release is supported. If you think yours is that disc, it may be damaged or modified; include this code ' +
      'in a report:',
    notGame: 'This does not look like Def Jam: Fight for NY for the original Xbox.',
    gameName: 'Def Jam: Fight for NY',
    notIso: 'Not an Xbox disc image',
    notComplete: 'Not a complete game',
    noExecutable: 'default.xbe was not found: choose the disc image, or the folder that contains default.xbe and the disc\'s folders.',
    incomplete: 'The disc\'s data folders (assets, audio, movies, screens) were not found: choose the whole game (the disc image, or the folder with default.xbe and the disc\'s folders).',
    notSupported: 'this copy of the game is not the supported release (code {hash}).',
    downloadingBuild: 'Downloading defjam-sw…',
    downloadFailed: 'could not download {url} (HTTP {status}). Check your connection and try again.',
    buildMismatch: 'the downloaded program is not the expected one. Reload the page and try again.',
    logRelease: 'Your copy: Def Jam: Fight for NY, {edition}.',
    logUpdate: 'Update package: the game files and your settings are not touched.',
    readingFiles: 'Reading your game…',
    copied: 'Copied {path}',
    done: 'Package complete.',
    noStreaming: 'this browser window cannot save large downloads. Use a normal (not private) window of Chrome, Edge or Firefox.',
    downloadStarted: 'Download started ({size}). Keep this page open until it finishes.',
    finished: 'Finished in {seconds} s.',
    error: 'Error: {message}',
    cancelled: 'the download was cancelled',
    sourceCode: 'Source code',
    installerSource: 'Installer source',
    credits:
      `Port by ${RODRIGO}. Built on ${NFSU2} by ${ANTOXA}, the Need for Speed: Underground 2 port this one is made ` +
      `from, and the ${XBOXRECOMP} toolkit by ${SPOON} and its contributors, with code from ${XEMU}. Runs on ` +
      `${LIBNX} and ${DKP}, ${SDL} and ${MESA}. This page is adapted from ${SIMPSONS}, itself from ${NFSMW} by StevensND.`,
    legal:
      'Def Jam: Fight for NY © 2004 Electronic Arts Inc., developed by AKI Corporation. Def Jam and its marks belong to their respective owners. defjam-sw is an unofficial fan project and is not affiliated with, endorsed or sponsored by Electronic Arts, AKI Corporation, Def Jam Recordings, Nintendo or Microsoft. Nintendo Switch is a trademark of Nintendo; Xbox is a trademark of Microsoft. This site does not host or distribute disc images, game data or the original game executable: your disc image or game folder is read only inside your browser, is never uploaded, and its files are copied straight into the zip saved on your computer. You need your own legally obtained copy of the game. The cover art belongs to its respective owners. Title font: Permanent Marker by Font Diner (Apache License 2.0).',
  },
  es: {
    lead:
      'Crea el paquete de <strong>Nintendo Switch</strong> de <strong>Def Jam: Fight for NY</strong> a partir de tu ' +
      'propia copia de <strong>Xbox original</strong>. Todo se ejecuta en <strong>este navegador</strong>: tus archivos del juego nunca se suben.',
    languageBar: 'Idioma',
    step1: '1. Elige tu juego',
    formatIso: 'Imagen de disco (.iso)',
    formatFolder: 'Carpeta del juego',
    formatHint:
      'Sirven tanto un volcado completo del disco como un xiso. Para la <strong>carpeta del juego</strong>, selecciona la ' +
      'carpeta que contiene <code>default.xbe</code> y las carpetas del disco (<code>assets</code>, <code>audio</code>, <code>movies</code>…).',
    nothingChosen: 'Todavía no has elegido nada.',
    chosenFile: '{name} ({size})',
    chosenFolder: '{name}: {count} archivos ({size})',
    chosenFolderOne: '{name}: 1 archivo ({size})',
    step2: '2. Crea el paquete',
    step2First: 'Si lo instalas por primera vez:',
    create: 'Crear defjam-sw.zip',
    step2Update: 'Si ya está instalado y solo quieres la versión nueva (<code>defjamx.nro</code> y las licencias):',
    createUpdate: 'Crear defjam-sw-update.zip',
    step3: '3. Cópialo a la Switch',
    step3Extract: 'Extrae el <code>.zip</code> descargado en <code>sdmc:/switch/</code>: obtendrás <code>sdmc:/switch/defjamx/</code>.',
    step3Start:
      'Mantén <strong>R</strong> pulsado al abrir cualquier juego instalado para abrir el <strong>Homebrew Menu</strong> ' +
      '(title takeover: el Álbum no tiene memoria suficiente) y abre <strong>Def Jam: Fight for NY</strong>. Los ajustes ' +
      `están en <code>defjamx_env.txt</code>. Más en el ${A(README, 'README')}.`,
    checking: 'Comprobando tu juego…',
    supported: 'Compatible: la versión de EE. UU.',
    executableOnly:
      'Compatible, pero faltan las carpetas de datos del disco: elige el juego completo para crear el paquete completo. ' +
      'El paquete de actualización solo necesita default.xbe.',
    wrongRelease:
      'Es Def Jam: Fight for NY, pero no la versión para la que está hecho este port, así que no puede ejecutarla. Solo ' +
      'es compatible la versión de EE. UU. de Xbox. Si crees que el tuyo es ese disco, puede estar dañado o modificado; ' +
      'incluye este código en un informe:',
    notGame: 'Esto no parece Def Jam: Fight for NY de la Xbox original.',
    gameName: 'Def Jam: Fight for NY',
    notIso: 'No es una imagen de disco de Xbox',
    notComplete: 'No es un juego completo',
    noExecutable: 'No se encontró default.xbe: elige la imagen de disco o la carpeta que contiene default.xbe y las carpetas del disco.',
    incomplete: 'No se encontraron las carpetas de datos del disco (assets, audio, movies, screens): elige el juego completo (la imagen de disco o la carpeta con default.xbe y las carpetas del disco).',
    notSupported: 'esta copia del juego no es la versión compatible (código {hash}).',
    downloadingBuild: 'Descargando defjam-sw…',
    downloadFailed: 'no se pudo descargar {url} (HTTP {status}). Comprueba tu conexión e inténtalo de nuevo.',
    buildMismatch: 'el programa descargado no es el esperado. Recarga la página e inténtalo de nuevo.',
    logRelease: 'Tu copia: Def Jam: Fight for NY, {edition}.',
    logUpdate: 'Paquete de actualización: no se tocan los archivos del juego ni tus ajustes.',
    readingFiles: 'Leyendo tu juego…',
    copied: 'Copiado {path}',
    done: 'Paquete completo.',
    noStreaming: 'esta ventana del navegador no puede guardar descargas grandes. Usa una ventana normal (no privada) de Chrome, Edge o Firefox.',
    downloadStarted: 'Descarga iniciada ({size}). Mantén esta página abierta hasta que termine.',
    finished: 'Terminado en {seconds} s.',
    error: 'Error: {message}',
    cancelled: 'la descarga se canceló',
    sourceCode: 'Código fuente',
    installerSource: 'Código del instalador',
    credits:
      `Port de ${RODRIGO}. Hecho sobre ${NFSU2} de ${ANTOXA}, el port de Need for Speed: Underground 2 del que parte ` +
      `este, y el kit ${XBOXRECOMP} de ${SPOON} y sus colaboradores, con código de ${XEMU}. Funciona con ${LIBNX} y ` +
      `${DKP}, ${SDL} y ${MESA}. Esta página está adaptada de ${SIMPSONS}, a su vez de ${NFSMW} de StevensND.`,
    legal:
      'Def Jam: Fight for NY © 2004 Electronic Arts Inc., desarrollado por AKI Corporation. Def Jam y sus marcas pertenecen a sus respectivos dueños. defjam-sw es un proyecto no oficial hecho por fans y no está afiliado, respaldado ni patrocinado por Electronic Arts, AKI Corporation, Def Jam Recordings, Nintendo ni Microsoft. Nintendo Switch es una marca de Nintendo; Xbox es una marca de Microsoft. Este sitio no aloja ni distribuye imágenes de disco, datos del juego ni el ejecutable original: tu imagen de disco o carpeta del juego se lee solo dentro de tu navegador, nunca se sube, y sus archivos se copian directamente al zip guardado en tu ordenador. Necesitas tu propia copia del juego obtenida legalmente. La portada pertenece a sus respectivos dueños. Fuente del título: Permanent Marker de Font Diner (Apache License 2.0).',
  },
  'pt-BR': {
    lead:
      'Cria o pacote de <strong>Nintendo Switch</strong> do <strong>Def Jam: Fight for NY</strong> a partir da sua ' +
      'própria cópia do <strong>Xbox original</strong>. Tudo roda <strong>neste navegador</strong>: os arquivos do seu jogo nunca são enviados.',
    languageBar: 'Idioma',
    step1: '1. Escolha o seu jogo',
    formatIso: 'Imagem de disco (.iso)',
    formatFolder: 'Pasta do jogo',
    formatHint:
      'Servem tanto um dump completo do disco quanto um xiso. Para a <strong>pasta do jogo</strong>, selecione a pasta ' +
      'que contém o <code>default.xbe</code> e as pastas do disco (<code>assets</code>, <code>audio</code>, <code>movies</code>…).',
    nothingChosen: 'Nada escolhido ainda.',
    chosenFile: '{name} ({size})',
    chosenFolder: '{name}: {count} arquivos ({size})',
    chosenFolderOne: '{name}: 1 arquivo ({size})',
    step2: '2. Crie o pacote',
    step2First: 'Instalando pela primeira vez:',
    create: 'Criar defjam-sw.zip',
    step2Update: 'Já instalado, e você só quer a versão nova (<code>defjamx.nro</code> e as licenças):',
    createUpdate: 'Criar defjam-sw-update.zip',
    step3: '3. Copie para o Switch',
    step3Extract: 'Extraia o <code>.zip</code> baixado em <code>sdmc:/switch/</code>: você fica com <code>sdmc:/switch/defjamx/</code>.',
    step3Start:
      'Segure <strong>R</strong> ao abrir qualquer jogo instalado para abrir o <strong>Homebrew Menu</strong> (title ' +
      'takeover: o Álbum não tem memória suficiente) e abra o <strong>Def Jam: Fight for NY</strong>. As configurações ' +
      `ficam em <code>defjamx_env.txt</code>. Mais no ${A(README, 'README')}.`,
    checking: 'Verificando o seu jogo…',
    supported: 'Compatível: a versão americana (USA)',
    executableOnly:
      'Compatível, mas faltam as pastas de dados do disco: escolha o jogo inteiro para criar o pacote completo. O ' +
      'pacote de atualização só precisa do default.xbe.',
    wrongRelease:
      'Este é o Def Jam: Fight for NY, mas não a versão para a qual este port foi feito, então ele não consegue rodá-la. ' +
      'Só a versão americana (USA) do Xbox é compatível. Se você acha que o seu é esse disco, ele pode estar danificado ' +
      'ou modificado; inclua este código num relato:',
    notGame: 'Isto não parece o Def Jam: Fight for NY do Xbox original.',
    gameName: 'Def Jam: Fight for NY',
    notIso: 'Não é uma imagem de disco de Xbox',
    notComplete: 'Não é um jogo completo',
    noExecutable: 'O default.xbe não foi encontrado: escolha a imagem de disco, ou a pasta que contém o default.xbe e as pastas do disco.',
    incomplete: 'As pastas de dados do disco (assets, audio, movies, screens) não foram encontradas: escolha o jogo inteiro (a imagem de disco, ou a pasta com o default.xbe e as pastas do disco).',
    notSupported: 'esta cópia do jogo não é a versão compatível (código {hash}).',
    downloadingBuild: 'Baixando o defjam-sw…',
    downloadFailed: 'não foi possível baixar {url} (HTTP {status}). Verifique a sua conexão e tente de novo.',
    buildMismatch: 'o programa baixado não é o esperado. Recarregue a página e tente de novo.',
    logRelease: 'A sua cópia: Def Jam: Fight for NY, {edition}.',
    logUpdate: 'Pacote de atualização: os arquivos do jogo e as suas configurações não são mexidos.',
    readingFiles: 'Lendo o seu jogo…',
    copied: 'Copiado {path}',
    done: 'Pacote completo.',
    noStreaming: 'esta janela do navegador não consegue salvar downloads grandes. Use uma janela normal (não anônima) do Chrome, Edge ou Firefox.',
    downloadStarted: 'Download iniciado ({size}). Mantenha esta página aberta até terminar.',
    finished: 'Concluído em {seconds} s.',
    error: 'Erro: {message}',
    cancelled: 'o download foi cancelado',
    sourceCode: 'Código-fonte',
    installerSource: 'Código do instalador',
    credits:
      `Port de ${RODRIGO}. Feito sobre o ${NFSU2} de ${ANTOXA}, o port de Need for Speed: Underground 2 do qual este ` +
      `parte, e o kit ${XBOXRECOMP} de ${SPOON} e seus colaboradores, com código do ${XEMU}. Roda com ${LIBNX} e ` +
      `${DKP}, ${SDL} e ${MESA}. Esta página é adaptada do ${SIMPSONS}, que por sua vez vem do ${NFSMW} de StevensND.`,
    legal:
      'Def Jam: Fight for NY © 2004 Electronic Arts Inc., desenvolvido pela AKI Corporation. Def Jam e suas marcas pertencem aos seus respectivos donos. O defjam-sw é um projeto não oficial feito por fãs e não é afiliado, endossado nem patrocinado pela Electronic Arts, AKI Corporation, Def Jam Recordings, Nintendo ou Microsoft. Nintendo Switch é uma marca da Nintendo; Xbox é uma marca da Microsoft. Este site não hospeda nem distribui imagens de disco, dados do jogo ou o executável original: a sua imagem de disco ou pasta do jogo é lida só dentro do seu navegador, nunca é enviada, e os seus arquivos são copiados direto para o zip salvo no seu computador. Você precisa da sua própria cópia do jogo, obtida legalmente. A arte da capa pertence aos seus respectivos donos. Fonte do título: Permanent Marker, de Font Diner (Apache License 2.0).',
  },
};

let current = 'en';

export function setLanguage(code) {
  current = TEXTS[code] ? code : 'en';
}

export function getLanguage() {
  return current;
}

// The saved choice, else the first browser language we have, else English.
export function preferredLanguage(saved) {
  if (saved && TEXTS[saved]) {
    return saved;
  }
  const wanted = (typeof navigator !== 'undefined' && navigator.languages) || [];
  for (const tag of wanted) {
    if (TEXTS[tag]) {
      return tag;
    }
    const base = tag.split('-')[0];
    if (base === 'pt') {
      return 'pt-BR';
    }
    if (TEXTS[base]) {
      return base;
    }
  }
  return 'en';
}

export function t(key, vars = {}) {
  const text = (TEXTS[current] && TEXTS[current][key]) ?? TEXTS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

export function formatSize(bytes) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(unit ? 1 : 0)} ${units[unit]}`;
}

export const KEYS = Object.keys(TEXTS.en);
export const ALL_TEXTS = TEXTS;
