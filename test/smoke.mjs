import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const code = fs.readFileSync(join(root, '..', 'client.js'), 'utf8');

function createHarness({ initialStorage = {}, appsReply = ['explorer'], openOk = true } = {}) {
  const storage = new Map(Object.entries(initialStorage));
  const fetchCalls = [];
  const effects = [];
  const keyListeners = [];
  const locales = {};
  const stateSlots = [];
  const refSlots = [];
  let stateIdx = 0;
  let refIdx = 0;
  let loaded = null;
  let registeredSlot = null;
  const Fragment = Symbol('Fragment');

  const React = {
    Fragment,
    createElement(type, props, ...children) {
      return { type, props: props || {}, children: children.flat(Infinity) };
    },
    useState(init) {
      const i = stateIdx++;
      if (!(i in stateSlots)) stateSlots[i] = typeof init === 'function' ? init() : init;
      return [stateSlots[i], (v) => { stateSlots[i] = typeof v === 'function' ? v(stateSlots[i]) : v; }];
    },
    useRef(init) {
      const i = refIdx++;
      if (!(i in refSlots)) refSlots[i] = { current: init };
      return refSlots[i];
    },
    useCallback(fn) { return fn; },
    useMemo(fn) { return fn(); },
    useEffect(fn) { effects.push(fn); },
  };

  vm.runInNewContext(code, {
    window: {
      __ModuleLoader__: { load(def) { loaded = def; } },
      localStorage: {
        getItem: (k) => (storage.has(k) ? storage.get(k) : null),
        setItem: (k, v) => { storage.set(k, String(v)); },
      },
      setInterval: () => 1,
      clearInterval: () => {},
      setTimeout: (fn, ms) => setTimeout(fn, Math.min(ms || 0, 1000)),
      clearTimeout,
      addEventListener: () => {},
      removeEventListener: () => {},
      innerWidth: 1200,
      innerHeight: 800,
      matchMedia: () => ({ matches: false }),
    },
    document: {
      createElement: () => ({ setAttribute() {}, remove() {}, textContent: '' }),
      head: { appendChild() {} },
      addEventListener(type, fn) { if (type === 'keydown') keyListeners.push(fn); },
      removeEventListener(type, fn) {
        if (type === 'keydown') {
          const idx = keyListeners.indexOf(fn);
          if (idx >= 0) keyListeners.splice(idx, 1);
        }
      },
      documentElement: { style: { colorScheme: 'dark' } },
      body: { style: { colorScheme: 'dark' } },
    },
    navigator: { clipboard: { writeText: async () => {} } },
    fetch: async (url, init) => {
      fetchCalls.push({ url, init });
      if (url === 'open-in-app/apps') return { ok: true, json: async () => ({ apps: appsReply }) };
      if (url === 'open-in-app/open') return { ok: openOk, status: openOk ? 200 : 502 };
      throw new Error(`unexpected fetch: ${url}`);
    },
    console, Date, Math, Map, Set, Array, Object, Promise, JSON, String, Number, Boolean, Error, AbortController,
  });

  assert.equal(loaded.id, 'dsh-easy-group', 'module loader id matches package name');
  const plugin = loaded.factory((id) => {
    if (id === 'react') return React;
    throw new Error(`unexpected require: ${id}`);
  });
  plugin.apply({
    locale: { register: (ns, dicts) => { locales[ns] = dicts; return () => {}; } },
    effect: (fn) => fn(),
    slots: {
      inject: (_name, fn) => fn(),
      register: (meta, comp) => { registeredSlot = { meta, comp }; },
    },
    workspaces: {},
    uiWorkspace: { openSession() {}, startSession() {} },
    sessions: {},
  });

  assert.equal(registeredSlot.meta.priority, -10);
  assert.equal(registeredSlot.meta.locale, 'dsh.easyGroup');
  const dict = locales['dsh.easyGroup'].zh;
  const enDict = locales['dsh.easyGroup'].en;
  assert.ok(dict && enDict);
  assert.equal(dict['ws.copyPath'], undefined);
  const t = (k, params) => {
    let s = dict[k] || k;
    if (params) for (const [pk, pv] of Object.entries(params)) s = s.replace(`{${pk}}`, pv);
    return s;
  };

  const render = (props) => {
    stateIdx = 0;
    refIdx = 0;
    effects.length = 0;
    return registeredSlot.comp({ ...props, t });
  };
  const flushEffects = async () => {
    for (const eff of effects) eff();
    await new Promise((r) => setTimeout(r, 10));
  };

  return { storage, fetchCalls, keyListeners, dict, enDict, render, flushEffects };
}

const findAll = (n, p, out = []) => {
  if (!n || typeof n !== 'object') return out;
  if (p(n)) out.push(n);
  for (const c of n.children || []) findAll(c, p, out);
  return out;
};
const textOf = (n) => (n == null || typeof n === 'boolean') ? '' : (typeof n === 'object' ? (n.children || []).map(textOf).join('') : String(n));
const isMainPopover = (n) => n.props?.className === 'wsg-popover';
const isSubPopover = (n) => {
  const c = n.props?.className || '';
  return c.includes('wsg-submenu') && !c.includes('wsg-submenu-scroll') && !c.includes('wsg-submenu-open');
};
const isMenuItem = (n) => n.type === 'button' && (n.props?.className || '').split(' ').includes('wsg-menu-item');

async function testRevealAndFailure({ appsReply, openOk, expectedKey, expectedApp }) {
  const h = createHarness({ appsReply, openOk });
  const props = {
    wide: true,
    expandSidebar() {},
    useWorkspaces: (f) => f({ items: [{ workspaceId: 'ws1', title: 'Demo', path: 'D:\\demo', sessionIds: [] }], archivedSessionIds: [], pinnedSessionIds: [] }),
    useSessions: (f) => f({ ids: [], byId: {} }),
    useSessionStatus: (f) => f(new Map()),
    usePanelInfo: (f) => f({ activePanelId: null }),
    useTheme: (f) => f({ active: { colorScheme: 'dark' } }),
  };
  let tree = h.render(props);
  await h.flushEffects();
  findAll(tree, (n) => (n.props?.className || '').includes('wsg-ws-row'))[0].props.onContextMenu({
    preventDefault() {}, stopPropagation() {}, clientX: 20, clientY: 120,
  });
  tree = h.render(props);
  const items = findAll(tree, isMenuItem);
  assert.equal(items.length, 6, 'workspace menu has exactly 6 items');
  const revealBtn = items.find((b) => textOf(b).includes(h.dict[expectedKey]));
  assert.ok(revealBtn, `missing ${expectedKey}`);
  assert.equal(Boolean(revealBtn.props.disabled), !expectedApp);
  if (expectedApp) {
    revealBtn.props.onClick();
    await new Promise((r) => setTimeout(r, 10));
    const openCall = h.fetchCalls.find((c) => c.url === 'open-in-app/open');
    assert.ok(openCall);
    assert.equal(openCall.init.method, 'POST');
    assert.deepEqual(JSON.parse(openCall.init.body), { app: expectedApp, path: 'D:\\demo' });
    if (!openOk) {
      tree = h.render(props);
      const toast = findAll(tree, (n) => n.props?.className === 'wsg-toast')[0];
      assert.ok(toast);
      assert.equal(textOf(toast), h.dict['toast.revealFailed']);
    }
  }
  assert.equal(h.fetchCalls.filter((c) => c.url === 'open-in-app/apps').length, 1);
}

async function testMigrationColorsAndCascade() {
  const legacyPayload = JSON.stringify({
    groups: [
      { id: 'g1', name: 'Core', collapsed: false, color: 'amber' },
      { id: 'g2', name: 'Tools', collapsed: false, color: 'sky' },
    ],
    assignments: { ws1: 'g1', ws2: 'g1' },
    workspaceColors: { ws2: 'rose' },
    groupOrders: {},
    expandedWorkspaces: { ws1: true, ws2: true },
    ungroupedGroupCollapsed: false,
    archivedFilter: 'default',
  });
  const h = createHarness({ initialStorage: { 'dsh-workspace-groups:v1': legacyPayload } });
  const props = {
    wide: true,
    expandSidebar() {},
    useWorkspaces: (f) => f({
      items: [
        { workspaceId: 'ws1', title: 'One', path: 'D:\\one', sessionIds: ['s1'] },
        { workspaceId: 'ws2', title: 'Two', path: 'D:\\two', sessionIds: [] },
      ],
      archivedSessionIds: [],
      pinnedSessionIds: [],
    }),
    useSessions: (f) => f({
      ids: ['s1'],
      byId: { s1: { id: 's1', title: 'Hello', updatedAt: Date.now(), cwd: 'D:\\one', retainedBy: { mainView: 1 } } },
    }),
    useSessionStatus: (f) => f(new Map()),
    usePanelInfo: (f) => f({ activePanelId: null }),
    useTheme: (f) => f({ active: { colorScheme: 'dark' } }),
  };

  let tree = h.render(props);
  await h.flushEffects();

  // Migrated seamlessly without deleting legacy key.
  assert.ok(h.storage.has('dsh-easy-group:v1'), 'migrated to dsh-easy-group:v1');
  assert.ok(h.storage.has('dsh-workspace-groups:v1'), 'legacy key preserved');

  // Group accent + inheriting ws1 + overridden ws2.
  const groupBlocks = findAll(tree, (n) => (n.props?.className || '').includes('wsg-group-block'));
  assert.equal(groupBlocks[0].props.style['--wsg-accent'], '#f5b971');
  const wsBlocks = findAll(tree, (n) => (n.props?.className || '').includes('wsg-ws-block'));
  assert.equal(wsBlocks[0].props.style, undefined, 'ws1 inherits group accent');
  assert.equal(wsBlocks[1].props.style['--wsg-ws-accent'], '#fb7185', 'ws2 keeps rose override');

  // Open ws1 menu and hover right-side cascading submenus.
  findAll(tree, (n) => (n.props?.className || '').includes('wsg-ws-row'))[0].props.onContextMenu({
    preventDefault() {}, stopPropagation() {}, clientX: 20, clientY: 120,
  });
  h.keyListeners.length = 0;
  tree = h.render(props);
  await h.flushEffects();

  const moveRect = { left: 20, right: 248, top: 125, bottom: 155 };
  findAll(tree, (n) => isMenuItem(n) && textOf(n).includes(h.dict['group.moveTo']))[0]
    .props.onMouseEnter({ currentTarget: { getBoundingClientRect: () => moveRect } });
  tree = h.render(props);
  assert.equal(findAll(tree, isMainPopover).length, 1);
  const moveSub = findAll(tree, isSubPopover)[0];
  assert.equal(moveSub.props.style.left, '252px');
  assert.equal(findAll(moveSub, isMenuItem).length, 3);

  // Switch to color submenu and pick violet -> live update, both menus stay open.
  const colorRect = { left: 20, right: 248, top: 156, bottom: 186 };
  findAll(tree, (n) => isMenuItem(n) && textOf(n).includes(h.dict['ws.color']))[0]
    .props.onMouseEnter({ currentTarget: { getBoundingClientRect: () => colorRect } });
  tree = h.render(props);
  const colorSub = findAll(tree, isSubPopover)[0];
  findAll(colorSub, (n) => n.props?.role === 'radio')[3].props.onClick({ stopPropagation() {} });
  tree = h.render(props);
  assert.equal(JSON.parse(h.storage.get('dsh-easy-group:v1')).workspaceColors.ws1, 'violet');
  assert.equal(findAll(tree, isMainPopover).length, 1);
  assert.equal(findAll(tree, isSubPopover).length, 1);

  // Auto-flip left when viewport right edge is tight.
  const tightRect = { left: 950, right: 1178, top: 125, bottom: 155 };
  findAll(tree, (n) => isMenuItem(n) && textOf(n).includes(h.dict['group.moveTo']))[0]
    .props.onClick({ currentTarget: { getBoundingClientRect: () => tightRect } });
  tree = h.render(props);
  const flipped = findAll(tree, isSubPopover)[0];
  assert.ok((flipped.props.className || '').includes('wsg-submenu-left'));
  assert.equal(flipped.props.style.left, '736px');

  // Escape closes submenu first, then main menu.
  h.keyListeners[0]({ key: 'Escape' });
  tree = h.render(props);
  assert.equal(findAll(tree, isMainPopover).length, 1);
  assert.equal(findAll(tree, isSubPopover).length, 0);
  h.keyListeners[0]({ key: 'Escape' });
  tree = h.render(props);
  assert.equal(findAll(tree, isMainPopover).length, 0);

  // Row + button still creates new sessions.
  assert.equal(findAll(tree, (n) => n.type === 'button' && n.props?.title === h.dict['ws.newSession']).length, 2);

  // CSS cascades --wsg-item-accent cleanly.
  assert.ok(code.includes('--wsg-item-accent: var(--wsg-ws-accent, var(--wsg-accent, var(--dsw-alias-state-business-primary)));'));
}

await testRevealAndFailure({ appsReply: ['vscode', 'explorer'], openOk: true, expectedKey: 'ws.reveal', expectedApp: 'explorer' });
await testRevealAndFailure({ appsReply: ['finder', 'vscode'], openOk: true, expectedKey: 'ws.revealFinder', expectedApp: 'finder' });
await testRevealAndFailure({ appsReply: ['explorer'], openOk: false, expectedKey: 'ws.reveal', expectedApp: 'explorer' });
await testRevealAndFailure({ appsReply: ['vscode'], openOk: true, expectedKey: 'ws.reveal', expectedApp: null });
await testMigrationColorsAndCascade();

console.log('ALL_EASY_GROUP_TESTS_PASSED');
process.exit(0);
