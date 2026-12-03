import fs from 'node:fs/promises'
import path from 'node:path'

// Verifies the seven BesoGo-inspired ports: variation overlay, hover ghosts,
// deterministic textures, CSS themes, responsive layout, position paths and
// the data-attribute embed viewer.
const port = process.argv[2] ?? '9444'
const outDir = process.argv[3] ?? 'preview'
const appUrl = process.argv[4] ?? `file:///${process.cwd().replaceAll('\\', '/')}/src/index.html`
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function findTarget() {
  for (let i = 0; i < 100; i += 1) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
      const page = list.find((item) => item.type === 'page' && item.webSocketDebuggerUrl)
      if (page) return page
    } catch {}
    await sleep(150)
  }
  throw new Error('No DevTools target')
}

const page = await findTarget()
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true })
  ws.addEventListener('error', reject, { once: true })
})
let seq = 1
const pending = new Map()
const errors = []
ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data)
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id)
    pending.delete(message.id)
    if (message.error) reject(new Error(message.error.message))
    else resolve(message.result)
    return
  }
  if (message.method === 'Runtime.exceptionThrown') {
    errors.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text)
  }
  if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') errors.push(message.params.entry.text)
})
function send(method, params = {}) {
  const id = seq++
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text)
  return result.result.value
}
async function shot(name) {
  const result = await send('Page.captureScreenshot', { format: 'png' })
  await fs.writeFile(path.join(outDir, name), Buffer.from(result.data, 'base64'))
}
async function waitFor(expression, label) {
  for (let i = 0; i < 120; i += 1) {
    if (await evaluate(expression).catch(() => false)) return
    await sleep(100)
  }
  throw new Error(`Timed out waiting for ${label}`)
}
async function load(url) {
  await send('Page.navigate', { url })
  await waitFor('Boolean(window.__figdesk || window.MultiGoEmbed?.instances?.length)', 'page scripts')
  await sleep(350)
}
async function action(name) {
  await evaluate(`document.querySelector('[data-action="${name}"]').click()`)
  await sleep(120)
}
async function menuSelect(id, value) {
  await evaluate(`(() => {
    const select = document.getElementById('${id}');
    select.value = '${value}';
    select.dispatchEvent(new Event('change', { bubbles: true }));
  })()`)
  await sleep(180)
}

await send('Page.enable')
await send('Runtime.enable')
await send('Log.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1024, deviceScaleFactor: 1, mobile: false })

await load(`${appUrl}?test=1`)
await evaluate('localStorage.clear()')
await load(`${appUrl}?test=1`)

const initial = await evaluate(`(() => ({
  theme: __figdesk.settings().theme,
  themeClass: document.documentElement.classList.contains('theme-classic'),
  boardSurface: getComputedStyle(document.documentElement).getPropertyValue('--board-surface').trim(),
  portrait: document.getElementById('workspace').classList.contains('is-portrait'),
  errors: 0,
}))()`)

// 1+2: branch, variation badges, last-move plus, hover ghost.
await evaluate(`(() => {
  __figdesk.applySgfText('(;FF[4]GM[1]SZ[9];B[dd](;W[ee])(;W[cc]))', 'test case');
  __figdesk.selectNode(__figdesk.tree.root.children[0].id);
  return true;
})()`)
await shot('preview-last-move.png')
await action('toggle-next-moves')
const overlay = await evaluate(`__figdesk.overlay()`)
const hoverPoint = await evaluate(`__figdesk.pointFor(5, 5)`)
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: hoverPoint.x, y: hoverPoint.y })
await sleep(180)
const hover = await evaluate(`__figdesk.hover()`)

// 2b: tool-specific hover ghost (triangle at an empty point in edit mode).
await evaluate(`__figdesk.selectTool('triangle')`)
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: hoverPoint.x, y: hoverPoint.y })
await sleep(180)
const hoverTool = await evaluate(`({ mode: __figdesk.mode, tool: __figdesk.snapshot().selectedTool, hover: __figdesk.hover() })`)
await shot('preview-hover-tool.png')
await evaluate(`__figdesk.toggleEditMode()`)
await sleep(120)

// 2c: setup tool toggles a same-colour stone (BesoGo +/× semantics).
await evaluate(`(() => {
  __figdesk.startGame({ width: 9, height: 9 });
  __figdesk.selectTool('stone_1');
  __figdesk.playAt(2, 2);
})()`)
const setupPlaced = await evaluate(`__figdesk.nodeData()`)
await evaluate(`__figdesk.playAt(2, 2)`)
const setupRemoved = await evaluate(`__figdesk.nodeData()`)
await evaluate(`(() => {
  __figdesk.toggleEditMode();
  __figdesk.applySgfText('(;FF[4]GM[1]SZ[9];B[dd](;W[ee])(;W[cc]))', 'test case');
  __figdesk.selectNode(__figdesk.tree.root.children[0].id);
})()`)

// 4: theme swap through the Options dropdown.
await menuSelect('options-theme', 'dark')
const darkTheme = await evaluate(`(() => ({
  theme: __figdesk.settings().theme,
  classOnHtml: document.documentElement.classList.contains('theme-dark'),
  surface: getComputedStyle(document.documentElement).getPropertyValue('--board-surface').trim(),
  line: getComputedStyle(document.documentElement).getPropertyValue('--board-line').trim(),
  selectValue: document.getElementById('options-theme').value,
}))()`)
await shot('preview-theme-dark.png')
await menuSelect('options-theme', 'classic')

await evaluate(`document.getElementById('menu-view').click()`)
await sleep(160)
const viewMenu = await evaluate(`(() => {
  const popup = document.getElementById('popup-view');
  const rect = popup.getBoundingClientRect();
  return {
    items: popup.querySelectorAll('.menu-item').length,
    top: Math.round(rect.top),
    bottom: Math.round(rect.bottom),
    viewport: window.innerHeight,
    fits: rect.bottom <= window.innerHeight && rect.top >= 0,
  };
})()`)
await shot('preview-view-menu.png')
await evaluate(`document.getElementById('menu-view').click()`)

await evaluate(`document.getElementById('menu-options').click()`)
await sleep(150)
await shot('preview-options-menu.png')
await evaluate(`document.getElementById('menu-options').click()`)

// 5: responsive portrait layout.
await send('Emulation.setDeviceMetricsOverride', { width: 980, height: 900, deviceScaleFactor: 1, mobile: false })
await sleep(500)
const portrait = await evaluate(`(() => {
  const workspace = document.getElementById('workspace');
  const board = document.getElementById('pane-board');
  return {
    portrait: workspace.classList.contains('is-portrait'),
    boardHeight: Math.round(board.getBoundingClientRect().height),
    splitterHidden: document.getElementById('splitter-v').hidden,
    boardWidth: Math.round(document.getElementById('board').getBoundingClientRect().width),
    infoHeight: Math.round(document.getElementById('pane-info').getBoundingClientRect().height),
    treeHeight: Math.round(document.getElementById('pane-moves').getBoundingClientRect().height),
    messageHeight: Math.round(document.getElementById('pane-message').getBoundingClientRect().height),
    infoFlex: getComputedStyle(document.getElementById('pane-info')).flex,
    bowlsShown: __figdesk.count().bowls.shown,
    toolbarRows: new Set([...document.querySelectorAll('.toolbar .tool')].map((item) => item.getBoundingClientRect().top)).size,
    toolbarHeight: Math.round(document.querySelector('.toolbar').getBoundingClientRect().height),
    menubarHeight: Math.round(document.querySelector('.menubar').getBoundingClientRect().height),
  };
})()`)
await shot('preview-portrait.png')
const accordion = {}
for (const [name, headId] of [['info', 'info-head'], ['message', 'message-head'], ['tree', 'tree-head']]) {
  await evaluate(`document.getElementById('${headId}').click()`)
  await sleep(120)
  accordion[name] = await evaluate(`(() => ({
    infoOpen: document.getElementById('pane-info').classList.contains('is-portrait-open'),
    treeOpen: document.getElementById('pane-moves').classList.contains('is-portrait-open'),
    messageOpen: document.getElementById('pane-message').classList.contains('is-portrait-open'),
    infoHeight: Math.round(document.getElementById('pane-info').getBoundingClientRect().height),
    treeHeight: Math.round(document.getElementById('pane-moves').getBoundingClientRect().height),
    messageHeight: Math.round(document.getElementById('pane-message').getBoundingClientRect().height),
  }))()`)
}
await evaluate(`document.getElementById('info-head').click()`)
await sleep(120)
await shot('preview-portrait-accordion.png')
await evaluate(`document.getElementById('tree-head').click()`)
await sleep(80)
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false })
await sleep(450)
const portraitMobile = await evaluate(`(() => {
  const board = document.getElementById('pane-board').getBoundingClientRect();
  return {
    boardHeight: Math.round(board.height),
    boardWidth: Math.round(document.getElementById('board').getBoundingClientRect().width),
    infoHeight: Math.round(document.getElementById('pane-info').getBoundingClientRect().height),
    treeHeight: Math.round(document.getElementById('pane-moves').getBoundingClientRect().height),
    messageHeight: Math.round(document.getElementById('pane-message').getBoundingClientRect().height),
    bowlsShown: __figdesk.count().bowls.shown,
    menuRows: new Set([...document.querySelectorAll('.menu-trigger')].map((item) => item.getBoundingClientRect().top)).size,
    menubarHeight: Math.round(document.querySelector('.menubar').getBoundingClientRect().height),
    toolbarRows: new Set([...document.querySelectorAll('.toolbar .tool')].map((item) => item.getBoundingClientRect().top)).size,
    toolbarHeight: Math.round(document.querySelector('.toolbar').getBoundingClientRect().height),
    scrollMode: document.querySelector('.app').classList.contains('bars-scroll'),
  };
})()`)
if (portraitMobile.menuRows !== 1 || portraitMobile.toolbarRows !== 1 || !portraitMobile.scrollMode) {
  errors.push(`Narrow bars are not single-row scrolling: ${JSON.stringify(portraitMobile)}`)
}
await shot('preview-portrait-mobile.png')
const portraitSplitterBefore = await evaluate(`(() => {
  const splitter = document.getElementById('splitter-p');
  const rect = splitter.getBoundingClientRect();
  return {
    visible: !splitter.hidden,
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    boardHeight: Math.round(document.getElementById('pane-board').getBoundingClientRect().height),
    pct: __figdesk.settings().portraitBoardPct,
  };
})()`)
if (portraitSplitterBefore.visible) {
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: portraitSplitterBefore.x, y: portraitSplitterBefore.y, button: 'left', clickCount: 1 })
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: portraitSplitterBefore.x, y: portraitSplitterBefore.y - 70, button: 'left', buttons: 1 })
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: portraitSplitterBefore.x, y: portraitSplitterBefore.y - 70, button: 'left', clickCount: 1 })
  await sleep(350)
}
const portraitSplitterAfter = await evaluate(`({
  boardHeight: Math.round(document.getElementById('pane-board').getBoundingClientRect().height),
  pct: __figdesk.settings().portraitBoardPct,
})`)
if (!portraitSplitterBefore.visible || portraitSplitterAfter.boardHeight >= portraitSplitterBefore.boardHeight) {
  errors.push(`Portrait splitter did not resize the board: ${JSON.stringify({ portraitSplitterBefore, portraitSplitterAfter })}`)
}
await shot('preview-portrait-splitter.png')
await evaluate(`document.querySelector('[data-action="toggle-bar-overflow"]').click()`)
await sleep(300)
const scrolling = await evaluate(`(() => {
  const menu = document.querySelector('.menubar');
  const toolbar = document.querySelector('.toolbar');
  return {
    scrollMode: document.querySelector('.app').classList.contains('bars-scroll'),
    menuRows: new Set([...document.querySelectorAll('.menu-trigger')].map((item) => item.getBoundingClientRect().top)).size,
    toolbarRows: new Set([...document.querySelectorAll('.toolbar .tool')].map((item) => item.getBoundingClientRect().top)).size,
    menubarHeight: Math.round(menu.getBoundingClientRect().height),
    toolbarHeight: Math.round(toolbar.getBoundingClientRect().height),
    menuScrollable: menu.scrollWidth > menu.clientWidth,
    toolbarScrollable: toolbar.scrollWidth > toolbar.clientWidth,
    boardHeight: Math.round(document.getElementById('pane-board').getBoundingClientRect().height),
  };
})()`)
await shot('preview-portrait-scrollbars.png')
scrolling.menuPopup = await evaluate(`(() => {
  document.getElementById('menu-help').click();
  const popup = document.getElementById('popup-help');
  const bar = document.querySelector('.menubar').getBoundingClientRect();
  const rect = popup.getBoundingClientRect();
  const result = {
    visible: !popup.hidden,
    fixed: getComputedStyle(popup).position === 'fixed',
    belowBar: rect.top >= bar.bottom - 1,
    withinViewport: rect.left >= 0 && rect.right <= window.innerWidth + 1,
  };
  document.getElementById('menu-help').click();
  return result;
})()`)
await evaluate(`document.querySelector('[data-action="toggle-bar-overflow"]').click()`)
await sleep(250)
const forcedLayout = await evaluate(`(async () => {
  const orient = () => ({
    portrait: document.getElementById('workspace').classList.contains('is-portrait'),
    splitterHidden: document.getElementById('splitter-v').hidden,
    orientation: __figdesk.settings().layoutOrientation,
    auto: __figdesk.settings().autoLayout,
    buttonPressed: document.getElementById('tool-toggle-layout').getAttribute('aria-pressed'),
  });
  const before = orient();
  document.getElementById('tool-toggle-layout').click();
  await new Promise((resolve) => setTimeout(resolve, 250));
  const horizontal = orient();
  document.getElementById('tool-toggle-layout').click();
  await new Promise((resolve) => setTimeout(resolve, 250));
  const vertical = orient();
  document.querySelector('[data-action="toggle-auto-layout"]').click();
  await new Promise((resolve) => setTimeout(resolve, 250));
  const automatic = orient();
  return { before, horizontal, vertical, automatic };
})()`)
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1024, deviceScaleFactor: 1, mobile: false })
await sleep(450)
const toolbarCustomize = await evaluate(`(() => {
  document.querySelector('[data-action="customize-view"]').click();
  const body = document.getElementById('toolbar-customize-body');
  const text = body.textContent;
  const input = [...body.querySelectorAll('input')].find((item) => item.closest('label')?.textContent.includes('Hor./Ver.'));
  const result = { hasToggleLayout: text.includes('Hor./Ver.'), checked: input?.checked ?? null };
  document.getElementById('toolbar-customize-close').click();
  return result;
})()`)
const restored = await evaluate(`(() => ({
  portrait: document.getElementById('workspace').classList.contains('is-portrait'),
  splitterHidden: document.getElementById('splitter-v').hidden,
}))()`)
const stoneToggle = await evaluate(`(async () => {
  const tool = () => __figdesk.snapshot().selectedTool;
  document.querySelector('[data-action="toggle-edit"]').click();
  await new Promise((resolve) => setTimeout(resolve, 200));
  const before = tool();
  document.getElementById('tool-toggle-stones').click();
  const afterButton = tool();
  document.getElementById('tool-toggle-stones').click();
  const afterButtonAgain = tool();
  document.dispatchEvent(new KeyboardEvent('keydown', { key: '1', ctrlKey: true, bubbles: true, cancelable: true }));
  const afterCtrl1 = tool();
  document.dispatchEvent(new KeyboardEvent('keydown', { key: '1', ctrlKey: true, bubbles: true, cancelable: true }));
  const afterCtrl1Again = tool();
  return { before, afterButton, afterButtonAgain, afterCtrl1, afterCtrl1Again };
})()`)
if (!(stoneToggle.before === 'stone_1'
  && stoneToggle.afterButton === 'stone_-1'
  && stoneToggle.afterButtonAgain === 'stone_1'
  && stoneToggle.afterCtrl1 === 'stone_-1'
  && stoneToggle.afterCtrl1Again === 'stone_1')) {
  errors.push(`Stone colour toggle: ${JSON.stringify(stoneToggle)}`)
}
await shot('preview-editbar-stones.png')

// 6: position-path deeplink via ?sgf=...&path=...
const sgf = '(;FF[4]GM[1]SZ[9];B[dd](;W[ee])(;W[cc]))'
const link = `${appUrl}?test=1&sgf=${encodeURIComponent(sgf)}&path=${encodeURIComponent('B1B2')}`
await load(link)
const deeplink = await evaluate(`(() => ({
  node: __figdesk.nodeData(),
  moveNumber: __figdesk.snapshot().moveNumber,
  spec: __figdesk.positionLink().split('path=')[1],
}))()`)

// 7: zero-JS embed page.
await send('Emulation.setDeviceMetricsOverride', { width: 1100, height: 1700, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: `file:///${process.cwd().replaceAll('\\', '/')}/src/embed.html` })
await waitFor('window.MultiGoEmbed?.instances?.length === 3', 'three embed widgets')
await sleep(500)
const embed = await evaluate(`(() => ({
  count: MultiGoEmbed.instances.length,
  snapshots: MultiGoEmbed.instances.map((widget) => widget.snapshot()),
  themes: [...document.querySelectorAll('[data-multigo]')].map((element) => element.className),
  canvases: [...document.querySelectorAll('[data-multigo] canvas')].map((canvas) => ({
    width: Math.round(canvas.getBoundingClientRect().width),
    height: Math.round(canvas.getBoundingClientRect().height),
  })),
  dataCoords: document.querySelectorAll('[data-multigo][data-coords]').length,
}))()`)
await shot('preview-embed.png')

console.log(JSON.stringify({
  initial,
  overlay,
  hover,
  hoverTool,
  setupPlaced,
  setupRemoved,
  darkTheme,
  viewMenu,
  portrait,
  accordion,
  portraitMobile,
  portraitSplitterBefore,
  portraitSplitterAfter,
  scrolling,
  forcedLayout,
  toolbarCustomize,
  restored,
  stoneToggle,
  deeplink,
  embed,
  errors,
}, null, 2))

ws.close()
