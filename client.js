window.__ModuleLoader__.load({
  id: 'dsh-easy-group',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useCallback, useEffect, useMemo, useRef, useState } = React;

    const NS = 'dsh.easyGroup';
    const STORAGE_KEY = 'dsh-easy-group:v1';
    const LEGACY_STORAGE_KEY = 'dsh-workspace-groups:v1';
    const DRAG_WS_TYPE = 'application/x-dsh-wsg-workspace';
    const SESSION_WATERMARK_BASE = 5;
    const SESSION_WATERMARK_AUTO_MAX = 50;
    const SEARCH_DEBOUNCE_MS = 250;
    const SEARCH_SESSION_LIMIT = 20;
    const SEARCH_WS_LIMIT = 12;

    const zh = {
      'section.workspaces': '工作区',
      'group.ungrouped': '未分组',
      'group.new': '新建分组',
      'group.new.placeholder': '分组名称…',
      'group.rename': '重命名分组',
      'group.delete': '删除分组',
      'group.delete.title': '删除分组？',
      'group.delete.desc': '确定删除分组“{name}”吗？其中的工作区和会话都不会被删除，会自动移回“未分组”。',
      'group.moveUp': '上移分组',
      'group.moveDown': '下移分组',
      'group.empty': '拖入工作区，或在菜单中移入',
      'group.expandAll': '展开全部分组',
      'group.collapseAll': '折叠全部分组',
      'group.moveTo': '移动到分组',
      'group.removeFrom': '移出分组（未分组）',
      'group.noOther': '暂无分组，先点上方新建分组',
      'group.color': '分组配色',
      'color.default': '冰银',
      'color.sky': '极光蓝',
      'color.indigo': '星夜靛',
      'color.violet': '雾紫',
      'color.teal': '海青',
      'color.emerald': '松石',
      'color.amber': '香槟金',
      'color.rose': '烟粉',
      'ws.add': '添加工作区',
      'ws.newSession': '新建会话',
      'ws.rename': '重命名工作区',
      'ws.reveal': '在文件夹显示',
      'ws.revealFinder': '在 Finder 中显示',
      'ws.color': '项目配色',
      'ws.colorFollowGroup': '跟随分组',
      'ws.colorDefault': '默认',
      'ws.archiveAll': '归档所有会话',
      'ws.delete': '删除工作区',
      'ws.delete.title': '删除工作区？',
      'ws.delete.desc': '将把“{name}”从工作区列表中移除。文件夹与会话记录都会保留。',
      'ws.empty': '暂无会话',
      'ws.emptyArchived': '暂无已归档会话',
      'ws.noWorkspaces': '暂无工作区，点击右上角添加',
      'ws.moreSessions': '展开其余 {n} 个会话',
      'ws.lessSessions': '收起',
      'session.new': '新会话',
      'session.untitled': '未命名',
      'session.pin': '置顶会话',
      'session.unpin': '取消置顶',
      'session.fork': '分叉会话',
      'session.copyId': '复制 Session ID',
      'session.archive': '归档会话',
      'session.unarchive': '取消归档',
      'session.archived': '已归档',
      'session.pinned': '已置顶',
      'session.pending.approval': '审批',
      'session.pending.plan': '审阅',
      'session.pending.question': '问答',
      'session.stopArchive.title': '停止并归档此会话？',
      'session.stopArchive.desc': '“{title}”仍有正在运行的工作，确认后将先停止这些工作再归档（会话可随时取消归档恢复，但已停止的工作不会自动继续）。',
      'session.stopArchive.action': '停止并归档',
      'search.open': '搜索工作区、文件夹或会话',
      'search.placeholder': '搜索工作区、路径或会话',
      'search.clear': '清除搜索',
      'search.section.workspaces': '工作区 / 文件夹',
      'search.section.sessions': '会话',
      'search.pending': '正在搜索历史内容…',
      'search.error': '历史内容搜索失败，仅显示本地匹配',
      'search.none': '无匹配结果',
      'search.hasMore': '仅显示前 {n} 条会话结果，请缩小关键词',
      'view.options': '视图选项',
      'view.filter': '筛选会话',
      'view.hideArchived': '隐藏已归档',
      'view.showArchived': '全部对话（显示已归档）',
      'view.onlyArchived': '仅显示已归档',
      'view.viewOthers': '查看其他会话',
      'view.revertHint': '在「插件」页停用本插件可恢复原版',
      'action.create': '创建',
      'action.save': '保存',
      'action.cancel': '取消',
      'action.confirm': '确认',
      'action.delete': '删除',
      'action.undo': '撤销',
      'toast.idCopied': 'Session ID 已复制',
      'toast.copyFailed': '复制失败，请重试',
      'toast.revealFailed': '无法打开目录，请重试',
      'toast.archived': '会话已归档',
      'toast.stoppedArchived': '已停止并归档',
      'toast.archiveFailed': '归档失败：{msg}',
      'toast.unarchiveFailed': '取消归档失败',
      'toast.archivedNotOpenable': '已归档会话无法直接打开，请先取消归档',
      'toast.wsArchivedAll': '已归档 {n} 个会话',
      'toast.wsActiveRefused': '有 {n} 个会话正在执行任务，请先停止后再归档',
      'toast.wsAddFailed': '添加工作区失败：{msg}',
      'toast.wsRenameFailed': '重命名失败：{msg}',
      'toast.wsDeleteFailed': '删除工作区失败：{msg}',
      'toast.forkFailed': '分叉失败：{msg}',
      'toast.pinFailed': '置顶操作失败',
      'toast.groupCreated': '已创建分组“{name}”',
      'toast.groupMoved': '已移动到“{name}”',
      'toast.groupRemovedWs': '已移回“未分组”',
      'time.now': '刚刚',
      'lamp.pending': '有 {n} 个会话等待处理',
      'lamp.running': '有 {n} 个会话正在运行',
      'lamp.failed': '有 {n} 个会话执行失败（未读）',
      'lamp.unread': '有 {n} 个会话已完成（未读）',
      'session.running.subagents': '{n} 个子代理运行中',
    };

    const en = {
      'section.workspaces': 'Workspaces',
      'group.ungrouped': 'Ungrouped',
      'group.new': 'New group',
      'group.new.placeholder': 'Group name…',
      'group.rename': 'Rename group',
      'group.delete': 'Delete group',
      'group.delete.title': 'Delete group?',
      'group.delete.desc': 'Delete group "{name}"? Its workspaces and sessions will be kept and moved back to Ungrouped.',
      'group.moveUp': 'Move group up',
      'group.moveDown': 'Move group down',
      'group.empty': 'Drag a workspace here or use its menu',
      'group.expandAll': 'Expand all groups',
      'group.collapseAll': 'Collapse all groups',
      'group.moveTo': 'Move to group',
      'group.removeFrom': 'Remove from group (Ungrouped)',
      'group.noOther': 'No groups yet — click + above to create one',
      'group.color': 'Group accent',
      'color.default': 'Slate',
      'color.sky': 'Sky',
      'color.indigo': 'Indigo',
      'color.violet': 'Violet',
      'color.teal': 'Teal',
      'color.emerald': 'Emerald',
      'color.amber': 'Amber',
      'color.rose': 'Rose',
      'ws.add': 'Add workspace',
      'ws.newSession': 'New session',
      'ws.rename': 'Rename workspace',
      'ws.reveal': 'Show in folder',
      'ws.revealFinder': 'Show in Finder',
      'ws.color': 'Project accent',
      'ws.colorFollowGroup': 'Follow group',
      'ws.colorDefault': 'Default',
      'ws.archiveAll': 'Archive all sessions',
      'ws.delete': 'Delete workspace',
      'ws.delete.title': 'Delete workspace?',
      'ws.delete.desc': 'Remove "{name}" from the workspace list? Files and session logs are kept.',
      'ws.empty': 'No sessions',
      'ws.emptyArchived': 'No archived sessions',
      'ws.noWorkspaces': 'No workspaces yet',
      'ws.moreSessions': 'Show {n} more',
      'ws.lessSessions': 'Show less',
      'session.new': 'New session',
      'session.untitled': 'Untitled',
      'session.pin': 'Pin session',
      'session.unpin': 'Unpin session',
      'session.fork': 'Fork session',
      'session.copyId': 'Copy Session ID',
      'session.archive': 'Archive session',
      'session.unarchive': 'Unarchive',
      'session.archived': 'Archived',
      'session.pinned': 'Pinned',
      'session.pending.approval': 'Approval',
      'session.pending.plan': 'Review',
      'session.pending.question': 'Answer',
      'session.stopArchive.title': 'Stop and archive session?',
      'session.stopArchive.desc': '"{title}" still has running work. Confirm to stop it and archive (you can restore the session later, though stopped work will not resume).',
      'session.stopArchive.action': 'Stop & archive',
      'search.open': 'Search workspaces, folders, or sessions',
      'search.placeholder': 'Search workspace, path, or session',
      'search.clear': 'Clear search',
      'search.section.workspaces': 'Workspaces / folders',
      'search.section.sessions': 'Sessions',
      'search.pending': 'Searching history…',
      'search.error': 'History search failed — showing local matches only',
      'search.none': 'No matches',
      'search.hasMore': 'Showing first {n} session results',
      'view.options': 'View options',
      'view.filter': 'Filter sessions',
      'view.hideArchived': 'Hide archived',
      'view.showArchived': 'All conversations (show archived)',
      'view.onlyArchived': 'Archived only',
      'view.viewOthers': 'View other sessions',
      'view.revertHint': 'Disable this plugin in Plugins to restore default',
      'action.create': 'Create',
      'action.save': 'Save',
      'action.cancel': 'Cancel',
      'action.confirm': 'Confirm',
      'action.delete': 'Delete',
      'action.undo': 'Undo',
      'toast.idCopied': 'Session ID copied',
      'toast.copyFailed': 'Copy failed',
      'toast.revealFailed': 'Could not open folder. Try again.',
      'toast.archived': 'Session archived',
      'toast.stoppedArchived': 'Stopped and archived',
      'toast.archiveFailed': 'Archive failed: {msg}',
      'toast.unarchiveFailed': 'Unarchive failed',
      'toast.archivedNotOpenable': 'Archived sessions cannot be opened; unarchive first',
      'toast.wsArchivedAll': 'Archived {n} session(s)',
      'toast.wsActiveRefused': '{n} session(s) are still running; stop them first',
      'toast.wsAddFailed': 'Add workspace failed: {msg}',
      'toast.wsRenameFailed': 'Rename failed: {msg}',
      'toast.wsDeleteFailed': 'Delete workspace failed: {msg}',
      'toast.forkFailed': 'Fork failed: {msg}',
      'toast.pinFailed': 'Pin action failed',
      'toast.groupCreated': 'Created group "{name}"',
      'toast.groupMoved': 'Moved to "{name}"',
      'toast.groupRemovedWs': 'Moved to Ungrouped',
      'time.now': 'now',
      'lamp.pending': '{n} session(s) awaiting attention',
      'lamp.running': '{n} session(s) running',
      'lamp.failed': '{n} session(s) failed (unread)',
      'lamp.unread': '{n} session(s) completed (unread)',
      'session.running.subagents': '{n} subagent(s) running',
    };

    const CSS = `
@keyframes wsg-spin {
  to { transform: rotate(360deg); }
}
@keyframes wsg-lamp-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}
@keyframes wsg-popover-in {
  from { opacity: 0; transform: translateY(-2px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ── Root tokens: 100% derived from DSH theme tokens ── */
.wsg-root {
  --wsg-toolbar-h: 38px;
  --wsg-gap: 7px;
  --wsg-outer-pad: 8px;
  --wsg-radius-box: var(--dsw-radius-md, 8px);
  --wsg-radius-item: var(--dsw-radius-sm, 6px);
  --wsg-radius-ctrl: 5px;
  --wsg-radius-overlay: var(--dsw-radius-lg, 10px);

  --wsg-group-bg: color-mix(in srgb, var(--dsw-specific-sidebar-fill, #080c14) 72%, #000000);
  --wsg-group-body-bg: color-mix(in srgb, var(--dsw-specific-sidebar-fill, #080c14) 72%, #000000);
  --wsg-group-hdr-bg: var(--dsw-alias-button-elevated-fill, var(--dsw-alias-bg-layer-1));
  --wsg-group-hdr-hover: var(--dsw-alias-button-floating-hover, var(--dsw-alias-bg-layer-2));
  --wsg-ungrouped-bg: color-mix(in srgb, var(--dsw-specific-sidebar-fill, #080c14) 85%, #000000);
  --wsg-ungrouped-hdr-bg: color-mix(in srgb, var(--dsw-alias-button-elevated-fill, var(--dsw-alias-bg-layer-1)) 65%, transparent);

  --wsg-ws-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 42%, transparent);
  --wsg-ws-hdr-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 34%, transparent);
  --wsg-ws-hdr-expanded: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 56%, transparent);
  --wsg-ws-hover-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 88%, var(--dsw-alias-label-primary) 4%);

  --wsg-sess-hover-bg: var(--dsw-alias-interactive-bg-hover);
  --wsg-sess-active-bg: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, transparent);
  --wsg-sess-active-solid: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, var(--dsw-alias-bg-base));
  --wsg-sess-hover-solid: color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, var(--dsw-alias-bg-base));

  --wsg-border-group: var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  --wsg-border-group-hover: var(--dsw-alias-border-l4, var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)));
  --wsg-border-subtle: var(--dsw-alias-border-l1);
  --wsg-tree-line: var(--dsw-alias-border-l2);
  --wsg-tree-line-active: color-mix(in srgb, var(--dsw-alias-state-business-primary) 48%, var(--dsw-alias-border-l2));

  --wsg-accent-default: var(--dsw-alias-state-business-primary);
  --wsg-pill-bg: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  --wsg-pill-fg: var(--dsw-alias-label-secondary);
  --wsg-warn-fg: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary));
  --wsg-warn-bg: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
  --wsg-primary-bg: var(--dsw-alias-brand-primary);
  --wsg-primary-fg: var(--dsw-alias-label-primary-inverted, #080c14);

  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: none;
  max-height: 100cqh;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  user-select: none;
  -webkit-user-select: none;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.wsg-root[data-wsg-theme="light"] {
  --wsg-group-bg: color-mix(in srgb, var(--dsw-specific-sidebar-fill) 65%, var(--dsw-alias-bg-base));
  --wsg-group-body-bg: color-mix(in srgb, var(--dsw-specific-sidebar-fill) 65%, var(--dsw-alias-bg-base));
  --wsg-ungrouped-bg: color-mix(in srgb, var(--dsw-specific-sidebar-fill) 45%, transparent);
  --wsg-ws-bg: var(--dsw-alias-bg-layer-1);
  --wsg-ws-hdr-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 52%, transparent);
  --wsg-ws-hdr-expanded: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 85%, transparent);
  --wsg-ws-hover-bg: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, var(--dsw-alias-bg-layer-2));
  --wsg-sess-hover-solid: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, var(--dsw-alias-bg-layer-1));
  --wsg-sess-active-solid: color-mix(in srgb, var(--dsw-alias-state-business-primary) 11%, var(--dsw-alias-bg-layer-1));
  --wsg-primary-fg: #ffffff;
}
.wsg-root[data-wsg-theme="light"] .wsg-row.wsg-sess-row .wsg-actions {
  background: var(--wsg-sess-hover-solid);
}
.wsg-root[data-wsg-theme="light"] .wsg-row.wsg-sess-row.wsg-active .wsg-actions {
  background: color-mix(in srgb, var(--wsg-item-accent) 11%, var(--dsw-alias-bg-layer-1));
}

.wsg-root.wsg-rail {
  flex: 1;
  align-items: center;
  gap: 4px;
  padding-top: 6px;
}
.wsg-root.wsg-searching {
  height: 100cqh;
}

/* ── Top toolbar ── */
.wsg-header {
  flex: none;
  display: flex;
  align-items: center;
  gap: 4px;
  height: var(--wsg-toolbar-h);
  padding: 0 var(--wsg-outer-pad) 0 12px;
  margin: 0;
  border-bottom: 1px solid var(--wsg-border-subtle);
  box-sizing: border-box;
  color: var(--dsw-alias-label-secondary);
}
.wsg-header.wsg-header-search {
  padding: 0 var(--wsg-outer-pad);
  gap: 0;
}
.wsg-section-head {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  margin-right: auto;
}
.wsg-section-title {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.wsg-section-count {
  flex: none;
  font-size: 11px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  line-height: 16px;
  padding: 0 5px;
  border-radius: 999px;
  color: var(--wsg-pill-fg);
  background: var(--wsg-pill-bg);
}
.wsg-header-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
.wsg-icon-btn {
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--wsg-radius-ctrl);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  box-sizing: border-box;
  transition: background-color 110ms ease, color 110ms ease, border-color 110ms ease;
}
.wsg-icon-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.wsg-icon-btn.wsg-btn-active {
  color: var(--dsw-alias-state-business-primary);
  background: var(--wsg-sess-active-bg);
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 28%, transparent);
}
.wsg-icon-btn-dot {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-state-business-primary);
}
.wsg-icon-btn:focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}
.wsg-rail-btn {
  width: 32px;
  height: 32px;
  border-radius: var(--wsg-radius-item);
}

/* ── Search field ── */
.wsg-search-wrap {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 4px 0 9px;
  border: 1px solid var(--wsg-border-group);
  border-radius: var(--wsg-radius-ctrl);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  box-sizing: border-box;
  transition: border-color 120ms ease;
}
.wsg-search-wrap:focus-within {
  border-color: var(--dsw-alias-state-business-primary);
}
.wsg-search-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  line-height: 18px;
  padding: 0;
}
.wsg-search-input::placeholder {
  color: var(--dsw-alias-label-tertiary);
}

/* ── Inline new-group panel ── */
.wsg-new-group-bar {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin: 8px var(--wsg-outer-pad) 0;
  padding: 8px;
  border-radius: var(--wsg-radius-box);
  border: 1px solid var(--wsg-border-group);
  background: var(--dsw-alias-bg-layer-1);
  box-sizing: border-box;
}
.wsg-new-group-row {
  display: flex;
  align-items: center;
  gap: 5px;
}
.wsg-inline-input {
  flex: 1;
  min-width: 0;
  height: 26px;
  padding: 0 7px;
  border-radius: var(--wsg-radius-ctrl);
  border: 1px solid var(--wsg-border-group);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  outline: none;
  box-sizing: border-box;
}
.wsg-inline-input:focus {
  border-color: var(--dsw-alias-state-business-primary);
}
.wsg-mini-btn {
  flex: none;
  height: 26px;
  padding: 0 9px;
  border-radius: var(--wsg-radius-ctrl);
  border: 1px solid var(--wsg-border-group);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
}
.wsg-mini-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.wsg-mini-btn.wsg-primary {
  border-color: transparent;
  background: var(--wsg-primary-bg);
  color: var(--wsg-primary-fg);
  font-weight: 600;
}
.wsg-mini-btn.wsg-primary:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, var(--wsg-primary-bg));
}
.wsg-mini-btn:disabled {
  opacity: 0.4;
  cursor: default;
}

/* ── Color swatches (flat, theme-adapted) ── */
.wsg-swatch-row {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-wrap: wrap;
}
.wsg-swatch-bar {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px 6px 5px;
}
.wsg-swatch {
  position: relative;
  flex: none;
  width: 20px;
  height: 20px;
  padding: 0;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.wsg-swatch:hover {
  background: color-mix(in srgb, var(--wsg-swatch-color) 15%, transparent);
}
.wsg-swatch:focus-visible {
  outline: 2px solid var(--wsg-swatch-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}
.wsg-swatch.wsg-swatch-selected::after {
  content: '';
  position: absolute;
  inset: 2px;
  border-radius: 50%;
  border: 1.5px solid var(--wsg-swatch-color);
  pointer-events: none;
}
.wsg-swatch-fill {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--wsg-swatch-color, var(--dsw-alias-label-tertiary));
}
.wsg-swatch.wsg-swatch-selected .wsg-swatch-fill {
  transform: scale(0.8);
}

/* ── Scrollable list area ── */
.wsg-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 8px var(--wsg-outer-pad) 14px;
  box-sizing: border-box;
}
.wsg-list::-webkit-scrollbar {
  width: 5px;
}
.wsg-list::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l1);
  border-radius: 999px;
}
.wsg-list::-webkit-scrollbar-thumb:hover {
  background: var(--dsw-alias-scrollbar-hover-l1);
}

/* ── Level 1: Group card (flat, theme-native, NO left bar) ── */
.wsg-group-block {
  position: relative;
  flex: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--wsg-border-group);
  border-radius: var(--wsg-radius-box);
  background: var(--wsg-group-bg);
  box-sizing: border-box;
  overflow: hidden;
  transition: border-color 120ms ease;
}
.wsg-group-block.wsg-has-accent {
  border-color: color-mix(in srgb, var(--wsg-accent) 28%, var(--wsg-border-group));
}
.wsg-group-block:hover {
  border-color: var(--wsg-border-group-hover);
}
.wsg-group-block.wsg-has-accent:hover {
  border-color: color-mix(in srgb, var(--wsg-accent) 44%, var(--wsg-border-group));
}
.wsg-group-block.wsg-group-ungrouped {
  border-color: var(--wsg-border-subtle);
  background: var(--wsg-ungrouped-bg);
}
.wsg-group-block.wsg-group-ungrouped:hover {
  border-color: var(--wsg-border-group);
}
.wsg-group-block.wsg-drop-zone {
  border-color: var(--wsg-accent, var(--dsw-alias-state-business-primary));
  background: color-mix(in srgb, var(--wsg-accent, var(--dsw-alias-state-business-primary)) 6%, var(--wsg-group-bg));
}
.wsg-group-children {
  position: relative;
  margin: 0;
  padding: 7px 7px 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-top: 1px solid var(--wsg-border-subtle);
  background: var(--wsg-group-body-bg);
}
.wsg-group-block.wsg-has-accent > .wsg-group-children {
  border-top-color: color-mix(in srgb, var(--wsg-accent) 18%, var(--wsg-border-subtle));
}

/* Flat list when no custom groups exist */
.wsg-flat-ws-list {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* ── Level 2: Project (Workspace) — distinct bordered micro-card ── */
.wsg-ws-block {
  --wsg-item-accent: var(--wsg-ws-accent, var(--wsg-accent, var(--dsw-alias-state-business-primary)));
  display: flex;
  flex-direction: column;
  border: 1px solid var(--wsg-border-subtle);
  border-radius: var(--wsg-radius-item);
  background: var(--wsg-ws-bg);
  overflow: hidden;
  transition: border-color 110ms ease;
}
.wsg-ws-block.wsg-has-ws-accent {
  border-color: color-mix(in srgb, var(--wsg-ws-accent) 30%, var(--wsg-border-subtle));
}
.wsg-ws-block:hover {
  border-color: var(--wsg-border-group);
}
.wsg-ws-block.wsg-has-ws-accent:hover {
  border-color: color-mix(in srgb, var(--wsg-ws-accent) 46%, var(--wsg-border-subtle));
}
.wsg-ws-block.wsg-ws-has-active {
  border-color: color-mix(in srgb, var(--wsg-item-accent) 42%, var(--wsg-border-subtle));
}

/* Sessions container inside a project (generous breathing room) */
.wsg-ws-children {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 5px 6px 7px 17px;
  padding: 2px 0 3px 10px;
  border-left: 1px solid var(--wsg-tree-line);
}
.wsg-ws-block.wsg-ws-has-active > .wsg-ws-children {
  border-left-color: color-mix(in srgb, var(--wsg-item-accent) 52%, var(--wsg-tree-line));
}

/* ── Shared row base ── */
.wsg-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--wsg-gap);
  height: 30px;
  padding: 0 8px;
  box-sizing: border-box;
  cursor: pointer;
  color: var(--dsw-alias-label-primary);
  transition: background-color 100ms ease, color 100ms ease;
}
.wsg-row:focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}
.wsg-row.wsg-dragging {
  opacity: 0.35;
}
.wsg-row.wsg-drop-before::before,
.wsg-row.wsg-drop-after::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--dsw-alias-state-business-primary);
  pointer-events: none;
  z-index: 3;
}
.wsg-row.wsg-drop-before::before {
  top: -3px;
}
.wsg-row.wsg-drop-after::after {
  bottom: -3px;
}

/* ── Group Header (matched to native New Session button: 14px / 400 / elevated fill) ── */
.wsg-row.wsg-group-row {
  height: 36px;
  padding: 0 10px 0 12px;
  gap: 8px;
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
  background: var(--wsg-group-hdr-bg);
}
.wsg-group-block.wsg-has-accent > .wsg-row.wsg-group-row {
  background: color-mix(in srgb, var(--wsg-accent) 10%, var(--wsg-group-hdr-bg));
}
.wsg-row.wsg-group-row:hover {
  background: var(--wsg-group-hdr-hover);
}
.wsg-group-block.wsg-has-accent > .wsg-row.wsg-group-row:hover {
  background: color-mix(in srgb, var(--wsg-accent) 15%, var(--wsg-group-hdr-bg));
}
.wsg-group-block.wsg-group-ungrouped > .wsg-row.wsg-group-row {
  height: 34px;
  font-size: 13.5px;
  font-weight: 400;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
  background: var(--wsg-ungrouped-hdr-bg);
}
.wsg-group-block.wsg-group-ungrouped > .wsg-row.wsg-group-row:hover {
  background: var(--wsg-group-hdr-hover);
  color: var(--dsw-alias-label-primary);
}
.wsg-row.wsg-group-row.wsg-drop-target {
  background: color-mix(in srgb, var(--wsg-accent, var(--dsw-alias-state-business-primary)) 18%, var(--wsg-group-hdr-bg));
  color: var(--dsw-alias-label-primary);
}

/* Group icon replacing the old vertical bar */
.wsg-group-icon {
  flex: none;
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--wsg-accent, var(--wsg-accent-default));
}
.wsg-group-block.wsg-group-ungrouped .wsg-group-icon {
  color: var(--dsw-alias-label-tertiary);
}

/* Stable right slot on group header */
.wsg-group-right {
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
}
.wsg-group-chev {
  flex: none;
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-row.wsg-group-row:hover .wsg-group-chev,
.wsg-row.wsg-group-row:focus-visible .wsg-group-chev,
.wsg-row.wsg-group-row.wsg-menu-open .wsg-group-chev {
  color: var(--dsw-alias-label-secondary);
}

/* ── Project (Workspace) Row (12.5px / 600 / 31px) ── */
.wsg-row.wsg-ws-row {
  height: 33px;
  padding: 0 10px;
  font-size: 13px;
  font-weight: 500;
  line-height: 19px;
  color: var(--dsw-alias-label-primary);
  background: var(--wsg-ws-hdr-bg);
}
.wsg-row.wsg-ws-row.wsg-ws-expanded {
  background: var(--wsg-ws-hdr-expanded);
  border-bottom: 1px solid var(--wsg-border-subtle);
}
.wsg-row.wsg-ws-row:hover {
  background: var(--wsg-ws-hover-bg);
}
.wsg-row.wsg-ws-row.wsg-ws-contains-active {
  background: color-mix(in srgb, var(--wsg-item-accent) 9%, var(--wsg-ws-hdr-expanded));
}
.wsg-row.wsg-ws-row.wsg-ws-contains-active:hover {
  background: color-mix(in srgb, var(--wsg-item-accent) 13%, var(--wsg-ws-hover-bg));
}
.wsg-row.wsg-ws-row .wsg-lead {
  color: var(--dsw-alias-label-secondary);
}
.wsg-ws-block.wsg-has-ws-accent > .wsg-row.wsg-ws-row .wsg-lead {
  color: var(--wsg-ws-accent);
}
.wsg-row.wsg-ws-row.wsg-ws-contains-active .wsg-lead {
  color: var(--wsg-item-accent);
}
.wsg-ws-count {
  font-size: 11.5px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
  opacity: 0.78;
}

/* ── Session Row (12px / 400 / 28px, borderless lightweight line) ── */
.wsg-row.wsg-sess-row {
  height: 30px;
  padding: 0 8px 0 7px;
  gap: 6px;
  border-radius: var(--wsg-radius-ctrl);
  font-size: 12.5px;
  font-weight: 400;
  line-height: 19px;
  color: var(--dsw-alias-label-secondary);
  background: transparent;
}
.wsg-row.wsg-sess-row:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--wsg-sess-hover-bg);
}
.wsg-row.wsg-sess-row.wsg-active {
  background: color-mix(in srgb, var(--wsg-item-accent) 14%, transparent);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}
.wsg-row.wsg-sess-row.wsg-active:hover {
  background: color-mix(in srgb, var(--wsg-item-accent) 18%, transparent);
}
.wsg-row.wsg-sess-row.wsg-active::before {
  content: '';
  position: absolute;
  left: -12px;
  top: 6px;
  bottom: 6px;
  width: 3px;
  border-radius: 999px;
  background: var(--wsg-item-accent);
}
.wsg-row.wsg-sess-row .wsg-lead {
  width: 10px;
}
.wsg-row.wsg-sess-row.wsg-archived .wsg-label {
  color: var(--dsw-alias-label-tertiary);
}

/* ── Icons & hover swap (CSS-only) ── */
.wsg-lead {
  flex: none;
  width: 16px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-chevron {
  transition: transform 140ms ease;
}
.wsg-chevron.wsg-open {
  transform: rotate(90deg);
}
.wsg-row-icon-stack {
  position: relative;
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.wsg-row-icon-stack .wsg-folder-idle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.wsg-row-icon-stack .wsg-chev-hover {
  display: none;
  align-items: center;
  justify-content: center;
}
.wsg-row:hover .wsg-row-icon-stack .wsg-folder-idle,
.wsg-row:focus-visible .wsg-row-icon-stack .wsg-folder-idle {
  display: none;
}
.wsg-row:hover .wsg-row-icon-stack .wsg-chev-hover,
.wsg-row:focus-visible .wsg-row-icon-stack .wsg-chev-hover {
  display: inline-flex;
}

.wsg-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Group count badge */
.wsg-count {
  flex: none;
  min-width: 21px;
  text-align: center;
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  color: var(--wsg-pill-fg);
  background: var(--wsg-pill-bg);
  box-sizing: border-box;
  transition: opacity 100ms ease;
}
.wsg-group-block.wsg-has-accent .wsg-count {
  color: var(--wsg-accent);
  background: color-mix(in srgb, var(--wsg-accent) 14%, transparent);
}
.wsg-group-block.wsg-group-ungrouped .wsg-count {
  color: var(--dsw-alias-label-tertiary);
  background: transparent;
}

/* Meta & status tags */
.wsg-meta {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary);
  opacity: 0.78;
  transition: opacity 100ms ease;
}
.wsg-row.wsg-active .wsg-meta {
  color: var(--dsw-alias-label-secondary);
  opacity: 0.92;
}
.wsg-pending-tag {
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  padding: 0 5px;
  border-radius: 999px;
  color: var(--wsg-warn-fg);
  background: var(--wsg-warn-bg);
}
.wsg-pin-mark {
  display: inline-flex;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-row.wsg-active .wsg-pin-mark {
  color: var(--dsw-alias-label-secondary);
}

/* Hover actions overlay (theme-matched solid fill, zero jitter) */
.wsg-actions {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding-left: 8px;
  background: var(--wsg-ws-hover-bg);
  opacity: 0;
  pointer-events: none;
  transition: opacity 100ms ease;
}
.wsg-row.wsg-sess-row .wsg-actions {
  right: 4px;
  background: color-mix(in srgb, var(--wsg-item-accent) 8%, var(--dsw-alias-bg-base));
}
.wsg-row.wsg-sess-row.wsg-active .wsg-actions {
  background: color-mix(in srgb, var(--wsg-item-accent) 14%, var(--dsw-alias-bg-base));
}
.wsg-row.wsg-ws-row.wsg-ws-contains-active .wsg-actions {
  background: color-mix(in srgb, var(--wsg-item-accent) 13%, var(--wsg-ws-hover-bg));
}
.wsg-actions.wsg-group-actions {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  padding-left: 0;
  background: transparent;
  width: 22px;
  justify-content: center;
}
.wsg-row:hover .wsg-actions,
.wsg-row:focus-within .wsg-actions,
.wsg-row.wsg-menu-open .wsg-actions {
  opacity: 1;
  pointer-events: auto;
}
.wsg-row:hover .wsg-meta-hide-on-hover,
.wsg-row:focus-within .wsg-meta-hide-on-hover,
.wsg-row.wsg-menu-open .wsg-meta-hide-on-hover,
.wsg-row:hover .wsg-count-hide-on-hover,
.wsg-row:focus-within .wsg-count-hide-on-hover,
.wsg-row.wsg-menu-open .wsg-count-hide-on-hover {
  opacity: 0;
}
.wsg-row-btn {
  flex: none;
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: var(--wsg-radius-ctrl);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.wsg-row-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.wsg-row-btn:focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

/* ── Flat status dots & spinner ── */
.wsg-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
}
.wsg-dot-warn { background: var(--dsw-alias-state-warn-primary); }
.wsg-dot-success { background: var(--dsw-alias-state-success-primary); }
.wsg-dot-error { background: var(--dsw-alias-state-error-primary); }
.wsg-lamp-wrap {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex: none;
}
.wsg-lamp {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
}
.wsg-lamp-success {
  background: var(--dsw-alias-state-success-primary);
  animation: wsg-lamp-pulse 2s ease-in-out infinite;
}
.wsg-lamp-error {
  background: var(--dsw-alias-state-error-primary);
  animation: wsg-lamp-pulse 1.8s ease-in-out infinite;
}
.wsg-lamp-warn {
  background: var(--dsw-alias-state-warn-primary);
  animation: wsg-lamp-pulse 1.8s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .wsg-lamp-success,
  .wsg-lamp-error,
  .wsg-lamp-warn {
    animation: none;
  }
}
.wsg-spinner {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.5px solid var(--dsw-alias-border-l2);
  border-top-color: var(--dsw-alias-state-business-primary);
  animation: wsg-spin 0.8s linear infinite;
  box-sizing: border-box;
  flex: none;
}

/* ── Empty states & pagination (aligned with session text at 49px) ── */
.wsg-empty-group {
  margin: 0;
  padding: 10px 12px;
  border-top: 1px solid var(--wsg-border-subtle);
  background: var(--wsg-group-body-bg);
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-empty-group.wsg-drop-target {
  background: color-mix(in srgb, var(--wsg-accent, var(--dsw-alias-state-business-primary)) 10%, transparent);
  color: var(--dsw-alias-label-primary);
}
.wsg-empty-sessions {
  padding: 5px 8px 5px 23px;
  font-size: 11.5px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-empty-state {
  flex: none;
  padding: 24px 12px;
  text-align: center;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.wsg-link-btn {
  border: none;
  background: transparent;
  padding: 2px 6px;
  font-size: 12px;
  color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
  border-radius: var(--wsg-radius-ctrl);
}
.wsg-link-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.wsg-more-row {
  display: flex;
  align-items: center;
  height: 28px;
  padding: 0 8px 0 23px;
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  border-radius: var(--wsg-radius-ctrl);
}
.wsg-more-row:hover {
  color: var(--wsg-item-accent);
  background: var(--dsw-alias-interactive-bg-hover);
}
.wsg-more-row:focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

/* ── Search results ── */
.wsg-search-section-label {
  flex: none;
  padding: 4px 4px 2px;
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-search-row {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  width: 100%;
  min-height: 44px;
  box-sizing: border-box;
  border-radius: var(--wsg-radius-item);
  border: 1px solid transparent;
  padding: 5px 8px;
  cursor: pointer;
  color: var(--dsw-alias-label-primary);
}
.wsg-search-row:hover {
  background-color: var(--dsw-alias-bg-layer-1);
  border-color: var(--wsg-border-subtle);
}
.wsg-search-row:focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}
.wsg-search-row-top {
  display: flex;
  align-items: center;
  gap: var(--wsg-gap);
  min-width: 0;
}
.wsg-search-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 18px;
}
.wsg-search-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  margin: 2px 0 0 calc(16px + var(--wsg-gap));
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-search-meta-ws {
  flex: none;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 5px;
  border-radius: 4px;
  background: var(--wsg-pill-bg);
  color: var(--wsg-pill-fg);
  font-size: 10.5px;
  line-height: 15px;
}
.wsg-search-meta-ws:only-child {
  max-width: 100%;
}
.wsg-search-meta-snip {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary);
}
.wsg-search-hint {
  flex: none;
  padding: 4px 6px;
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-search-error {
  color: var(--dsw-alias-state-error-primary);
}

/* ── Overlays: DSH theme-native surfaces ── */
.wsg-popover {
  position: fixed;
  z-index: 1200;
  min-width: 210px;
  max-width: 264px;
  max-height: 70vh;
  overflow-y: auto;
  padding: 5px;
  border-radius: var(--wsg-radius-overlay);
  background: var(--dsw-specific-menu, var(--dsw-alias-bg-overlay));
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
  box-sizing: border-box;
  font-size: 12.5px;
  color: var(--dsw-alias-label-primary);
  animation: wsg-popover-in 90ms ease-out;
}
.wsg-popover[data-wsg-theme="light"] {
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
}
.wsg-menu-heading {
  padding: 4px 8px 2px;
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-menu-sep {
  height: 1px;
  margin: 3px 4px;
  background: var(--dsw-alias-border-l1);
}
.wsg-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 9px;
  border: none;
  border-radius: var(--wsg-radius-ctrl);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  line-height: 18px;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}
.wsg-menu-item:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}
.wsg-menu-item.wsg-submenu-open {
  background: var(--dsw-alias-interactive-bg-hover);
}
.wsg-menu-item:disabled {
  opacity: 0.38;
  cursor: default;
}
.wsg-menu-item.wsg-danger {
  color: var(--dsw-alias-state-error-primary);
}
.wsg-menu-item.wsg-danger:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover-danger, rgba(239, 68, 68, 0.12));
}
.wsg-menu-item-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.wsg-menu-dot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--wsg-dot-c, var(--dsw-alias-label-tertiary));
}
.wsg-menu-note {
  padding: 4px 8px 5px;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  line-height: 1.4;
}
.wsg-menu-hint {
  flex: none;
  max-width: 88px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-menu-chev {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
}
.wsg-submenu {
  z-index: 1201;
  min-width: 206px;
  overflow: visible;
}
.wsg-submenu-scroll {
  max-height: 70vh;
  overflow-y: auto;
}
.wsg-submenu::before {
  content: '';
  position: absolute;
  left: -8px;
  top: -4px;
  bottom: -4px;
  width: 10px;
}
.wsg-submenu.wsg-submenu-left::before {
  left: auto;
  right: -8px;
}

.wsg-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1300;
  background: rgba(0, 0, 0, 0.44);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.wsg-modal-backdrop[data-wsg-theme="light"] {
  background: rgba(15, 23, 42, 0.28);
}
.wsg-modal {
  width: min(372px, 100%);
  padding: 18px;
  border-radius: var(--wsg-radius-overlay);
  background: var(--dsw-alias-bg-overlay);
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.30);
  color: var(--dsw-alias-label-primary);
  box-sizing: border-box;
  animation: wsg-popover-in 100ms ease-out;
}
.wsg-modal-backdrop[data-wsg-theme="light"] .wsg-modal {
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14);
}
.wsg-modal-title {
  font-size: 14.5px;
  font-weight: 600;
  margin-bottom: 6px;
}
.wsg-modal-desc {
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary);
  margin-bottom: 16px;
}
.wsg-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.wsg-modal-btn {
  height: 30px;
  padding: 0 12px;
  border-radius: var(--wsg-radius-ctrl);
  border: 1px solid var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
}
.wsg-modal-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.wsg-modal-btn.wsg-danger {
  border-color: transparent;
  background: #dc2626;
  color: #ffffff;
  font-weight: 600;
}
.wsg-modal-btn.wsg-danger:hover {
  background: #b91c1c;
}
.wsg-modal-btn.wsg-primary {
  border-color: transparent;
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary-inverted, #080c14);
  font-weight: 600;
}
.wsg-modal-btn.wsg-primary:hover {
  background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
}
.wsg-modal-backdrop[data-wsg-theme="light"] .wsg-modal-btn.wsg-primary {
  color: #ffffff;
}

.wsg-toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 1400;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 12px;
  border-radius: var(--wsg-radius-overlay);
  background: var(--dsw-alias-toast-bg);
  color: var(--dsw-alias-toast-label);
  border: 1px solid var(--dsw-alias-border-l2);
  font-size: 12.5px;
  max-width: min(460px, 90vw);
}
.wsg-toast-action {
  border: none;
  background: transparent;
  color: var(--dsw-alias-state-business-primary);
  font-weight: 600;
  font-size: 12.5px;
  cursor: pointer;
  padding: 0 2px;
  white-space: nowrap;
}
`;

    const GROUP_COLORS = [
      { id: 'default', labelKey: 'color.default', dark: '#94a3b8', light: '#64748b' },
      { id: 'sky',     labelKey: 'color.sky',     dark: '#38bdf8', light: '#0369a1' },
      { id: 'indigo',  labelKey: 'color.indigo',  dark: '#818cf8', light: '#4338ca' },
      { id: 'violet',  labelKey: 'color.violet',  dark: '#c084fc', light: '#7e22ce' },
      { id: 'teal',    labelKey: 'color.teal',    dark: '#2dd4bf', light: '#0f766e' },
      { id: 'emerald', labelKey: 'color.emerald', dark: '#34d399', light: '#047857' },
      { id: 'amber',   labelKey: 'color.amber',   dark: '#f5b971', light: '#b45309' },
      { id: 'rose',    labelKey: 'color.rose',    dark: '#fb7185', light: '#be123c' },
    ];
    const GROUP_COLOR_MAP = new Map(GROUP_COLORS.map(c => [c.id, c]));
    function resolveGroupAccent(colorId, scheme) {
      const entry = colorId && GROUP_COLOR_MAP.get(colorId);
      if (!entry || entry.id === 'default') return '';
      return scheme === 'light' ? entry.light : entry.dark;
    }
    function resolveSwatchColor(colorId, scheme) {
      const entry = GROUP_COLOR_MAP.get(colorId || 'default') || GROUP_COLORS[0];
      return scheme === 'light' ? entry.light : entry.dark;
    }
    function resolveWsAccent(colorId, scheme) {
      if (!colorId || !GROUP_COLOR_MAP.has(colorId)) return '';
      if (colorId === 'default') return 'var(--dsw-alias-state-business-primary)';
      return resolveSwatchColor(colorId, scheme);
    }

    // ---- SVG Icons ----
    function Svg(size, children, cls) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 16 16', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, className: cls || undefined, style: { flexShrink: 0 },
      }, children);
    }
    const IconChevron = (size, open) => Svg(size || 12,
      h('path', { d: 'M6 3.5L10.5 8L6 12.5' }),
      'wsg-chevron' + (open ? ' wsg-open' : ''));
    const IconFolder = (size, open) => Svg(size || 15, open
      ? [
          h('path', { key: 'a', d: 'M1.8 4.2A1.4 1.4 0 013.2 2.8h2.6l1.4 1.5h5.6a1.4 1.4 0 011.4 1.4v.9H1.8V4.2z' }),
          h('path', { key: 'b', d: 'M1.8 6.6h12.4l-1.1 5.6a1.2 1.2 0 01-1.2 1H4.1a1.2 1.2 0 01-1.2-1L1.8 6.6z' }),
        ]
      : h('path', { d: 'M1.8 4.2A1.4 1.4 0 013.2 2.8h2.6l1.4 1.5h5.6a1.4 1.4 0 011.4 1.4v6.3a1.4 1.4 0 01-1.4 1.4H3.2a1.4 1.4 0 01-1.4-1.4V4.2z' }));
    const IconGroupBadge = (size) => Svg(size || 14, [
      h('rect', { key: 'a', x: 2.2, y: 2.2, width: 4.8, height: 4.8, rx: 1.3 }),
      h('rect', { key: 'b', x: 9, y: 2.2, width: 4.8, height: 4.8, rx: 1.3 }),
      h('rect', { key: 'c', x: 2.2, y: 9, width: 4.8, height: 4.8, rx: 1.3 }),
      h('rect', { key: 'd', x: 9, y: 9, width: 4.8, height: 4.8, rx: 1.3 }),
    ]);
    const IconGroupAdd = (size) => Svg(size || 15, [
      h('rect', { key: 'a', x: 1.8, y: 2.2, width: 4.8, height: 4.2, rx: 1 }),
      h('rect', { key: 'b', x: 9.2, y: 2.2, width: 4.8, height: 4.2, rx: 1 }),
      h('rect', { key: 'c', x: 1.8, y: 9.2, width: 4.8, height: 4.2, rx: 1 }),
      h('path', { key: 'd', d: 'M11.6 9.1v4.6M9.3 11.4h4.6' }),
    ]);
    const IconFolderAdd = (size) => Svg(size || 15, [
      h('path', { key: 'a', d: 'M1.8 4.2A1.3 1.3 0 013.1 2.9h2.4l1.3 1.4h6a1.3 1.3 0 011.3 1.3v6.4a1.3 1.3 0 01-1.3 1.3H3.1a1.3 1.3 0 01-1.3-1.3V4.2z' }),
      h('path', { key: 'b', d: 'M8 6.5v4.4M5.8 8.7h4.4' }),
    ]);
    const IconSearch = (size) => Svg(size || 14, [
      h('circle', { key: 'a', cx: 7, cy: 7, r: 4.5 }),
      h('path', { key: 'b', d: 'M10.5 10.5L13.8 13.8' }),
    ]);
    const IconSliders = (size) => Svg(size || 14, [
      h('path', { key: 'a', d: 'M2.5 4.5h1.5M7 4.5h6.5M2.5 11.5H9M12 11.5h1.5' }),
      h('circle', { key: 'b', cx: 5.5, cy: 4.5, r: 1.5 }),
      h('circle', { key: 'c', cx: 10.5, cy: 11.5, r: 1.5 }),
    ]);
    const IconPlus = (size) => Svg(size || 14, h('path', { d: 'M8 3.2v9.6M3.2 8h9.6' }));
    const IconMore = (size) => h('svg', {
      width: size || 14, height: size || 14, viewBox: '0 0 16 16', fill: 'currentColor', 'aria-hidden': true,
    }, [
      h('circle', { key: '1', cx: 3.5, cy: 8, r: 1.2 }),
      h('circle', { key: '2', cx: 8, cy: 8, r: 1.2 }),
      h('circle', { key: '3', cx: 12.5, cy: 8, r: 1.2 }),
    ]);
    const IconClose = (size) => Svg(size || 13, h('path', { d: 'M4 4l8 8M12 4l-8 8' }));
    const IconCheck = (size) => Svg(size || 13, h('path', { d: 'M3.2 8.4l3 3.1 6.6-7' }));
    const IconPin = (size) => Svg(size || 12, [
      h('path', { key: 'a', d: 'M5.5 2.5h5l-.6 3.6 1.9 2.2v1H4.2v-1l1.9-2.2-.6-3.6z' }),
      h('path', { key: 'b', d: 'M8 9.3v4.2' }),
    ]);

    // ---- State persistence helpers ----
    function defaultPrefs() {
      return {
        groups: [],
        assignments: {},
        workspaceColors: {},
        groupOrders: {},
        expandedWorkspaces: {},
        ungroupedGroupCollapsed: false,
        archivedFilter: 'default',
      };
    }

    function loadPrefs() {
      try {
        let raw = window.localStorage.getItem(STORAGE_KEY);
        let migratedFromLegacy = false;
        if (!raw) {
          raw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
          migratedFromLegacy = Boolean(raw);
        }
        if (!raw) return defaultPrefs();
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return defaultPrefs();
        const groups = Array.isArray(parsed.groups)
          ? parsed.groups
              .filter(g => g && typeof g.id === 'string' && typeof g.name === 'string')
              .map(g => ({
                id: g.id,
                name: g.name,
                collapsed: Boolean(g.collapsed),
                color: typeof g.color === 'string' && GROUP_COLOR_MAP.has(g.color) ? g.color : 'default',
              }))
          : [];
        const assignments = parsed.assignments && typeof parsed.assignments === 'object' ? { ...parsed.assignments } : {};
        const workspaceColors = {};
        if (parsed.workspaceColors && typeof parsed.workspaceColors === 'object') {
          for (const [wsId, cid] of Object.entries(parsed.workspaceColors)) {
            if (typeof cid === 'string' && GROUP_COLOR_MAP.has(cid)) {
              workspaceColors[wsId] = cid;
            }
          }
        }
        const groupOrders = {};
        if (parsed.groupOrders && typeof parsed.groupOrders === 'object') {
          for (const [k, v] of Object.entries(parsed.groupOrders)) {
            if (Array.isArray(v)) {
              groupOrders[k] = v.filter(id => typeof id === 'string');
            }
          }
        }
        const expandedWorkspaces = parsed.expandedWorkspaces && typeof parsed.expandedWorkspaces === 'object' ? { ...parsed.expandedWorkspaces } : {};
        const archivedFilter = parsed.archivedFilter === 'show' || parsed.archivedFilter === 'only' ? parsed.archivedFilter : 'default';
        const prefs = {
          groups,
          assignments,
          workspaceColors,
          groupOrders,
          expandedWorkspaces,
          ungroupedGroupCollapsed: Boolean(parsed.ungroupedGroupCollapsed),
          archivedFilter,
        };
        if (migratedFromLegacy) {
          savePrefs(prefs);
        }
        return prefs;
      } catch {
        return defaultPrefs();
      }
    }

    const UNGROUPED_ORDER_KEY = '__ungrouped__';

    function sortBucketItems(items, savedOrder) {
      if (!Array.isArray(savedOrder) || savedOrder.length === 0) return items;
      const byId = new Map(items.map(it => [it.ws.workspaceId, it]));
      const out = [];
      const seen = new Set();
      for (const id of savedOrder) {
        const item = byId.get(id);
        if (!item || seen.has(id)) continue;
        seen.add(id);
        out.push(item);
      }
      for (const item of items) {
        if (!seen.has(item.ws.workspaceId)) out.push(item);
      }
      return out;
    }

    function savePrefs(prefs) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      } catch {
        // Ignore storage errors (private mode / quota).
      }
    }

    function uid() {
      return 'grp_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
    }

    function basename(p) {
      if (!p || typeof p !== 'string') return '';
      const trimmed = p.replace(/[\\/]+$/, '');
      const idx = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'));
      return idx >= 0 ? trimmed.slice(idx + 1) : trimmed;
    }

    function formatRelative(ts, now, t) {
      if (!ts || !Number.isFinite(ts)) return '';
      const diff = Math.max(0, now - ts);
      const sec = Math.floor(diff / 1000);
      if (sec < 60) return t('time.now');
      const min = Math.floor(sec / 60);
      if (min < 60) return min + 'm';
      const hr = Math.floor(min / 60);
      if (hr < 24) return hr + 'h';
      const day = Math.floor(hr / 24);
      if (day < 30) return day + 'd';
      const mo = Math.floor(day / 30);
      if (mo < 12) return mo + 'mo';
      return Math.floor(mo / 12) + 'y';
    }

    function currentRowSessionId(list) {
      if (!list || !list.byId) return undefined;
      let session = Object.values(list.byId).find(row => row && row.retainedBy && (row.retainedBy.mainView || 0) > 0);
      const seen = new Set();
      while (session && (session.origin === 'subagent' || session.origin === 'side') && session.parentId !== undefined && !seen.has(session.id)) {
        seen.add(session.id);
        const parent = list.byId[session.parentId];
        if (!parent) break;
        session = parent;
      }
      return session ? session.id : undefined;
    }

    // Mirror ui-workspace's authoritative running-state check:
    // 1) Prefer statusMap.get(id).running whenever defined (never let stale summary.running override false).
    // 2) Prefer list.projectionsBySession[parentId].values.subagentCatalog over scanning all historical list.ids.
    function isSessionRowRunning(id, summary, statusMap) {
      const st = statusMap && typeof statusMap.get === 'function' ? statusMap.get(id) : undefined;
      if (st && st.running !== undefined) return st.running === true;
      return Boolean(summary && summary.running === true);
    }

    function runningChildCount(list, parentId, statusMap) {
      if (!list) return 0;
      const proj = list.projectionsBySession && list.projectionsBySession[parentId];
      const catalog = proj && proj.values && Array.isArray(proj.values.subagentCatalog)
        ? proj.values.subagentCatalog
        : null;
      if (catalog) {
        let count = 0;
        for (const child of catalog) {
          if (!child || !child.id) continue;
          const childSummary = list.byId ? list.byId[child.id] : undefined;
          if (isSessionRowRunning(child.id, childSummary, statusMap)) count += 1;
        }
        return count;
      }
      if (!list.ids || !list.byId) return 0;
      let count = 0;
      for (const id of list.ids) {
        const s = list.byId[id];
        if (!s || s.parentId !== parentId) continue;
        if (s.origin !== 'subagent') continue;
        if (isSessionRowRunning(id, s, statusMap)) count += 1;
      }
      return count;
    }

    function sessionStateOf(summary, list, statusMap, archivedSet, pinnedSet) {
      const st = statusMap && typeof statusMap.get === 'function' ? statusMap.get(summary.id) : undefined;
      const pending = st && st.pendingInteraction ? st.pendingInteraction.kind || st.pendingInteraction : undefined;
      let pendingKind;
      if (pending === 'approval' || pending === 'plan-review' || pending === 'question') {
        pendingKind = pending;
      } else if (pending && typeof pending === 'object') {
        if (pending.type === 'approval') pendingKind = 'approval';
        else if (pending.type === 'plan-review') pendingKind = 'plan-review';
        else pendingKind = 'question';
      }
      const selfRunning = isSessionRowRunning(summary.id, summary, statusMap);
      const runningSubagents = runningChildCount(list, summary.id, statusMap);
      const running = selfRunning || runningSubagents > 0;
      const archived = archivedSet.has(summary.id);
      const pinned = !archived && pinnedSet.has(summary.id);
      const unread = !archived && Boolean(st && st.completionUnread);
      const failed = !archived && Boolean(st && st.completionFailed);
      return {
        id: summary.id,
        title: summary.blank ? '' : (typeof summary.title === 'string' ? summary.title.trim() : ''),
        blank: Boolean(summary.blank),
        updatedAt: summary.updatedAt || 0,
        cwd: summary.cwd || '',
        archived,
        pinned,
        running,
        selfRunning,
        runningSubagents,
        pendingKind,
        unread,
        failed,
      };
    }

    function aggregateStatus(sessions) {
      let pending = 0;
      let running = 0;
      let failed = 0;
      let unread = 0;
      for (const s of sessions) {
        if (s.archived) continue;
        if (s.pendingKind) pending += 1;
        else if (s.running) running += 1;
        else if (s.failed) failed += 1;
        else if (s.unread) unread += 1;
      }
      return { pending, running, failed, unread };
    }

    function hasAnyAgg(agg) {
      return Boolean(agg && (agg.pending > 0 || agg.running > 0 || agg.failed > 0 || agg.unread > 0));
    }

    function sessionVisible(summary, currentId, archivedSet, archivedFilter) {
      if (!summary) return false;
      if (summary.origin === 'subagent' || summary.origin === 'side') return false;
      if (summary.blank && summary.id !== currentId) return false;
      if (archivedFilter === 'default') return !archivedSet.has(summary.id);
      if (archivedFilter === 'only') return archivedSet.has(summary.id);
      return true;
    }

    function orderSessions(sessions) {
      const blanks = [];
      const pins = [];
      const rest = [];
      for (const s of sessions) {
        if (s.blank) blanks.push(s);
        else if (s.pinned) pins.push(s);
        else rest.push(s);
      }
      const byTime = (a, b) => (b.updatedAt - a.updatedAt) || (a.id < b.id ? -1 : 1);
      pins.sort(byTime);
      rest.sort(byTime);
      return [...blanks, ...pins, ...rest];
    }

    function positionPopover(rect, preferredWidth, estHeight) {
      const vw = window.innerWidth || 1200;
      const vh = window.innerHeight || 800;
      let left = Math.min(rect.right - preferredWidth, vw - preferredWidth - 8);
      if (left < 8) left = Math.max(8, Math.min(rect.left, vw - preferredWidth - 8));
      let top = rect.bottom + 4;
      if (top + estHeight > vh - 8 && rect.top - estHeight - 4 > 8) {
        top = rect.top - estHeight - 4;
      } else if (top + estHeight > vh - 8) {
        top = Math.max(8, vh - estHeight - 8);
      }
      return { left, top };
    }

    function positionSubmenu(anchorRect, preferredWidth, estHeight) {
      const vw = window.innerWidth || 1200;
      const vh = window.innerHeight || 800;
      const gap = 4;
      let side = 'right';
      let left = anchorRect.right + gap;
      if (left + preferredWidth > vw - 8 && anchorRect.left - preferredWidth - gap >= 8) {
        side = 'left';
        left = anchorRect.left - preferredWidth - gap;
      } else if (left + preferredWidth > vw - 8) {
        left = Math.max(8, vw - preferredWidth - 8);
      }
      let top = anchorRect.top - 5;
      if (top + estHeight > vh - 8) {
        top = Math.max(8, vh - estHeight - 8);
      }
      if (top < 8) top = 8;
      return { left, top, side };
    }

    function copyText(text) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        return navigator.clipboard.writeText(text);
      }
      return Promise.reject(new Error('clipboard unavailable'));
    }

    // Reuse dsh-host-open-in-app routes directly (same contract as ui-open-in-app).
    const OPEN_IN_APP_APPS_ROUTE = 'open-in-app/apps';
    const OPEN_IN_APP_OPEN_ROUTE = 'open-in-app/open';
    const FILE_MANAGER_IDS = ['finder', 'explorer', 'filemanager'];
    let openInAppsCache = null;
    let openInAppsPromise = null;

    function loadOpenInApps() {
      if (openInAppsCache !== null) return Promise.resolve(openInAppsCache);
      if (openInAppsPromise !== null) return openInAppsPromise;
      openInAppsPromise = fetch(OPEN_IN_APP_APPS_ROUTE, { headers: { accept: 'application/json' } })
        .then((res) => (res.ok ? res.json() : null))
        .then((payload) => {
          if (payload && Array.isArray(payload.apps)) {
            openInAppsCache = payload.apps.filter(id => typeof id === 'string');
            return openInAppsCache;
          }
          return null;
        })
        .catch(() => null)
        .finally(() => {
          openInAppsPromise = null;
        });
      return openInAppsPromise;
    }

    function launchOpenInApp(appId, path) {
      return fetch(OPEN_IN_APP_OPEN_ROUTE, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ app: appId, path }),
      }).then((res) => {
        if (!res.ok) throw new Error('open failed: HTTP ' + String(res.status));
      });
    }

    function errorMessage(err) {
      if (!err) return 'unknown error';
      if (err.rpcError && err.rpcError.message) return err.rpcError.message;
      return err.message || String(err);
    }

    // ---- Main Plugin Component factory ----
    function createBrowserComponent(services) {
      const { workspacesApi, uiWorkspaceApi, sessionsApi } = services;

      function WorkspaceGroupsBrowser(props) {
        const {
          wide,
          expandSidebar,
          useWorkspaces,
          useSessions,
          useSessionStatus,
          usePanelInfo,
          useTheme,
          useSectionScroller,
          useDocumentPortal,
          t,
        } = props;

        const Portal = typeof useDocumentPortal === 'function' ? useDocumentPortal() : null;
        const scroller = typeof useSectionScroller === 'function' ? useSectionScroller() : null;
        const bindScrollerRef = scroller && scroller.bindScrollerRef ? scroller.bindScrollerRef : undefined;

        const wsSnap = useWorkspaces(s => s);
        const list = useSessions(s => s);
        const statusMap = useSessionStatus(s => s);
        const panelInfo = typeof usePanelInfo === 'function' ? usePanelInfo(s => s) : { activePanelId: null };
        const activePanelId = panelInfo ? panelInfo.activePanelId : null;
        const themeSnap = typeof useTheme === 'function' ? useTheme(s => s) : null;
        const colorScheme = (() => {
          const fromSnap = themeSnap && themeSnap.active && themeSnap.active.colorScheme;
          if (fromSnap === 'light' || fromSnap === 'dark') return fromSnap;
          if (typeof document !== 'undefined') {
            const docScheme = document.documentElement && document.documentElement.style && document.documentElement.style.colorScheme;
            if (docScheme === 'light' || docScheme === 'dark') return docScheme;
            const bodyScheme = document.body && document.body.style && document.body.style.colorScheme;
            if (bodyScheme === 'light' || bodyScheme === 'dark') return bodyScheme;
          }
          if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
            return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
          }
          return 'dark';
        })();

        const [prefs, setPrefs] = useState(loadPrefs);
        const [now, setNow] = useState(() => Date.now());
        const [watermarks, setWatermarks] = useState({});
        const [searchExpanded, setSearchExpanded] = useState(false);
        const [query, setQuery] = useState('');
        const [remoteSearch, setRemoteSearch] = useState({ query: '', status: 'idle', items: [], hasMore: false });
        const [creatingGroup, setCreatingGroup] = useState(false);
        const [newGroupName, setNewGroupName] = useState('');
        const [newGroupColor, setNewGroupColor] = useState('default');
        const [editingGroupId, setEditingGroupId] = useState(null);
        const [editingGroupName, setEditingGroupName] = useState('');
        const [editingWsId, setEditingWsId] = useState(null);
        const [editingWsName, setEditingWsName] = useState('');
        const [menu, setMenu] = useState(null);
        const [modal, setModal] = useState(null);
        const [toast, setToast] = useState(null);
        const [dragWsId, setDragWsId] = useState(null);
        const [dropTarget, setDropTarget] = useState(null);
        const [wsDropHint, setWsDropHint] = useState(null); // { wsId, groupKey, pos: 'before'|'after' }
        const [openInApps, setOpenInApps] = useState(() => openInAppsCache);

        const searchInputRef = useRef(null);
        const newGroupInputRef = useRef(null);
        const toastTimerRef = useRef(null);
        const viewBtnRef = useRef(null);
        const renameLockRef = useRef(false);
        const revealBusyRef = useRef(false);

        const updatePrefs = useCallback((updater) => {
          setPrefs((prev) => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            savePrefs(next);
            return next;
          });
        }, []);

        const showToast = useCallback((message, actionLabel, onAction) => {
          if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
          setToast({ message, actionLabel: actionLabel || null, onAction: onAction || null });
          toastTimerRef.current = window.setTimeout(() => {
            setToast(null);
            toastTimerRef.current = null;
          }, actionLabel ? 5000 : 2600);
        }, []);

        useEffect(() => {
          const id = window.setInterval(() => { setNow(Date.now()); }, 60000);
          return () => { window.clearInterval(id); };
        }, []);

        useEffect(() => {
          let active = true;
          loadOpenInApps().then((apps) => {
            if (active && apps !== null) setOpenInApps(apps);
          });
          return () => { active = false; };
        }, []);

        useEffect(() => {
          const onStorage = (e) => {
            if (e.key === STORAGE_KEY) setPrefs(loadPrefs());
          };
          window.addEventListener('storage', onStorage);
          return () => {
            window.removeEventListener('storage', onStorage);
            if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
          };
        }, []);

        useEffect(() => {
          if (searchExpanded && wide && searchInputRef.current) {
            searchInputRef.current.focus();
          }
        }, [searchExpanded, wide]);

        useEffect(() => {
          if (creatingGroup && newGroupInputRef.current) {
            newGroupInputRef.current.focus();
          }
        }, [creatingGroup]);

        useEffect(() => {
          if (!menu) return;
          const onDown = (e) => {
            if (e.target && e.target.closest && e.target.closest('.wsg-popover')) return;
            setMenu(null);
          };
          const onKey = (e) => {
            if (e.key === 'Escape') {
              setMenu(prev => (prev && prev.kind === 'ws' && prev.subview)
                ? { ...prev, subview: null, subRect: null }
                : null);
            }
          };
          document.addEventListener('mousedown', onDown, true);
          document.addEventListener('keydown', onKey);
          return () => {
            document.removeEventListener('mousedown', onDown, true);
            document.removeEventListener('keydown', onKey);
          };
        }, [menu]);

        useEffect(() => {
          if (!menu || menu.kind !== 'ws' || openInApps !== null) return;
          let active = true;
          loadOpenInApps().then((apps) => {
            if (active && apps !== null) setOpenInApps(apps);
          });
          return () => { active = false; };
        }, [menu, openInApps]);

        // Debounced remote content search
        const normalizedQuery = query.trim();
        useEffect(() => {
          if (!normalizedQuery || !sessionsApi || typeof sessionsApi.search !== 'function') {
            setRemoteSearch({ query: '', status: 'idle', items: [], hasMore: false });
            return;
          }
          const controller = new AbortController();
          setRemoteSearch({ query: normalizedQuery, status: 'loading', items: [], hasMore: false });
          const timer = window.setTimeout(() => {
            sessionsApi.search(normalizedQuery, controller.signal).then((res) => {
              if (controller.signal.aborted) return;
              if (res && res.ok && res.value) {
                setRemoteSearch({
                  query: normalizedQuery,
                  status: 'ready',
                  items: Array.isArray(res.value.items) ? res.value.items : [],
                  hasMore: Boolean(res.value.hasMore),
                });
              } else {
                setRemoteSearch({ query: normalizedQuery, status: 'error', items: [], hasMore: false });
              }
            }).catch(() => {
              if (!controller.signal.aborted) {
                setRemoteSearch({ query: normalizedQuery, status: 'error', items: [], hasMore: false });
              }
            });
          }, SEARCH_DEBOUNCE_MS);
          return () => {
            window.clearTimeout(timer);
            controller.abort();
          };
        }, [normalizedQuery]);

        const workspaces = useMemo(() => (wsSnap && Array.isArray(wsSnap.items) ? wsSnap.items : []), [wsSnap]);
        const archivedSet = useMemo(() => new Set(wsSnap && wsSnap.archivedSessionIds ? wsSnap.archivedSessionIds : []), [wsSnap]);
        const pinnedSet = useMemo(() => new Set(wsSnap && wsSnap.pinnedSessionIds ? wsSnap.pinnedSessionIds : []), [wsSnap]);
        const currentRowId = useMemo(() => currentRowSessionId(list), [list]);
        const archivedFilter = prefs.archivedFilter || 'default';

        // Derive workspace -> visible sessions (unassigned sessions intentionally hidden)
        const workspaceData = useMemo(() => {
          const map = new Map();
          for (const ws of workspaces) {
            const raw = [];
            for (const sid of (ws.sessionIds || [])) {
              const summary = list && list.byId ? list.byId[sid] : undefined;
              if (!summary) continue;
              if (!sessionVisible(summary, currentRowId, archivedSet, archivedFilter)) continue;
              raw.push(sessionStateOf(summary, list, statusMap, archivedSet, pinnedSet));
            }
            const ordered = orderSessions(raw);
            const containsCurrent = ordered.some(s => s.id === currentRowId);
            const agg = aggregateStatus(ordered);
            map.set(ws.workspaceId, {
              ws,
              label: ws.title || basename(ws.path) || ws.path,
              sessions: ordered,
              containsCurrent,
              agg,
            });
          }
          return map;
        }, [workspaces, list, statusMap, currentRowId, archivedSet, pinnedSet, archivedFilter]);

        const validGroupIds = useMemo(() => new Set(prefs.groups.map(g => g.id)), [prefs.groups]);
        const groupedView = useMemo(() => {
          const buckets = prefs.groups.map(g => ({ group: g, items: [] }));
          const bucketById = new Map(buckets.map(b => [b.group.id, b]));
          const ungrouped = [];
          for (const ws of workspaces) {
            const entry = workspaceData.get(ws.workspaceId);
            if (!entry) continue;
            if (archivedFilter === 'only' && entry.sessions.length === 0) continue;
            const gid = prefs.assignments[ws.workspaceId];
            if (gid && validGroupIds.has(gid)) {
              bucketById.get(gid).items.push(entry);
            } else {
              ungrouped.push(entry);
            }
          }
          for (const bucket of buckets) {
            bucket.items = sortBucketItems(bucket.items, prefs.groupOrders[bucket.group.id]);
          }
          return {
            buckets,
            ungrouped: sortBucketItems(ungrouped, prefs.groupOrders[UNGROUPED_ORDER_KEY]),
          };
        }, [prefs.groups, prefs.assignments, prefs.groupOrders, validGroupIds, workspaces, workspaceData, archivedFilter]);

        // Combined search: workspaces/folders (title, group, path) + sessions (title, workspace, path, group, id, history)
        const searchResults = useMemo(() => {
          if (!normalizedQuery) return { workspaces: [], sessions: [], hasMore: false };
          const q = normalizedQuery.toLowerCase();
          const wsMatches = [];
          const wsInfoBySession = new Map();
          const accountedSessionIds = new Set();

          for (const ws of workspaces) {
            const gId = prefs.assignments[ws.workspaceId];
            const g = gId && validGroupIds.has(gId) ? prefs.groups.find(x => x.id === gId) : undefined;
            const title = ws.title || basename(ws.path) || ws.path;
            const groupName = g ? g.name : '';
            const wsLabel = groupName ? groupName + ' / ' + title : title;
            const wsPath = ws.path || '';
            const wsHay = (title + '\n' + wsPath + '\n' + groupName).toLowerCase();
            if (wsMatches.length < SEARCH_WS_LIMIT && wsHay.includes(q)) {
              wsMatches.push({
                ws,
                label: title,
                groupId: g ? g.id : null,
                groupName,
                path: wsPath,
              });
            }
            for (const sid of (ws.sessionIds || [])) {
              accountedSessionIds.add(sid);
              wsInfoBySession.set(sid, { wsLabel, wsPath });
            }
          }

          const seen = new Set();
          const sessions = [];
          if (list && Array.isArray(list.ids)) {
            for (const sid of list.ids) {
              // Keep search focused on workspace sessions, matching the hidden unassigned-sessions preference
              if (!accountedSessionIds.has(sid)) continue;
              const s = list.byId[sid];
              if (!s || s.origin === 'subagent' || s.origin === 'side' || s.blank) continue;
              const archived = archivedSet.has(sid);
              if (archivedFilter === 'default' && archived) continue;
              if (archivedFilter === 'only' && !archived) continue;
              const info = wsInfoBySession.get(sid) || { wsLabel: '', wsPath: '' };
              const title = (s.title || '').trim();
              const hay = (title + '\n' + info.wsLabel + '\n' + info.wsPath + '\n' + sid).toLowerCase();
              if (!hay.includes(q)) continue;
              seen.add(sid);
              sessions.push({
                ...sessionStateOf(s, list, statusMap, archivedSet, pinnedSet),
                workspaceLabel: info.wsLabel,
                snippet: '',
              });
              if (sessions.length >= SEARCH_SESSION_LIMIT) {
                return { workspaces: wsMatches, sessions, hasMore: true };
              }
            }
          }
          if (remoteSearch.query === normalizedQuery && remoteSearch.items.length > 0) {
            for (const r of remoteSearch.items) {
              if (!r || seen.has(r.sessionId) || !accountedSessionIds.has(r.sessionId)) continue;
              const s = list && list.byId ? list.byId[r.sessionId] : undefined;
              if (!s || s.origin === 'subagent' || s.origin === 'side' || s.blank) continue;
              const archived = archivedSet.has(r.sessionId);
              if (archivedFilter === 'default' && archived) continue;
              if (archivedFilter === 'only' && !archived) continue;
              const info = wsInfoBySession.get(r.sessionId) || { wsLabel: '', wsPath: '' };
              seen.add(r.sessionId);
              sessions.push({
                ...sessionStateOf(s, list, statusMap, archivedSet, pinnedSet),
                workspaceLabel: info.wsLabel,
                snippet: r.snippet || '',
              });
              if (sessions.length >= SEARCH_SESSION_LIMIT) {
                return { workspaces: wsMatches, sessions, hasMore: true };
              }
            }
          }
          return {
            workspaces: wsMatches,
            sessions,
            hasMore: Boolean(remoteSearch.query === normalizedQuery && remoteSearch.hasMore),
          };
        }, [normalizedQuery, workspaces, prefs.assignments, prefs.groups, validGroupIds, list, archivedSet, pinnedSet, statusMap, archivedFilter, remoteSearch]);

        // ---- Actions ----
        const handleCreateGroup = useCallback(() => {
          const name = newGroupName.trim();
          if (!name) return;
          const color = GROUP_COLOR_MAP.has(newGroupColor) ? newGroupColor : 'default';
          const group = { id: uid(), name, collapsed: false, color };
          updatePrefs(prev => ({ ...prev, groups: [...prev.groups, group] }));
          setNewGroupName('');
          setNewGroupColor('default');
          setCreatingGroup(false);
          showToast(t('toast.groupCreated', { name }));
        }, [newGroupName, newGroupColor, updatePrefs, showToast, t]);

        const handleSetGroupColor = useCallback((groupId, colorId) => {
          const valid = GROUP_COLOR_MAP.has(colorId) ? colorId : 'default';
          updatePrefs(prev => ({
            ...prev,
            groups: prev.groups.map(g => (g.id === groupId ? { ...g, color: valid } : g)),
          }));
        }, [updatePrefs]);

        const handleSetWorkspaceColor = useCallback((wsId, colorId) => {
          if (!wsId) return;
          updatePrefs((prev) => {
            const workspaceColors = { ...prev.workspaceColors };
            if (!colorId || colorId === 'inherit' || !GROUP_COLOR_MAP.has(colorId)) {
              delete workspaceColors[wsId];
            } else {
              workspaceColors[wsId] = colorId;
            }
            return { ...prev, workspaceColors };
          });
        }, [updatePrefs]);

        const handleRenameGroup = useCallback(() => {
          if (!editingGroupId || renameLockRef.current) return;
          renameLockRef.current = true;
          const name = editingGroupName.trim();
          if (name) {
            updatePrefs(prev => ({
              ...prev,
              groups: prev.groups.map(g => (g.id === editingGroupId ? { ...g, name } : g)),
            }));
          }
          setEditingGroupId(null);
          setEditingGroupName('');
          window.setTimeout(() => { renameLockRef.current = false; }, 0);
        }, [editingGroupId, editingGroupName, updatePrefs]);

        const handleToggleGroup = useCallback((groupId) => {
          updatePrefs(prev => ({
            ...prev,
            groups: prev.groups.map(g => (g.id === groupId ? { ...g, collapsed: !g.collapsed } : g)),
          }));
        }, [updatePrefs]);

        const handleMoveGroupOrder = useCallback((groupId, delta) => {
          updatePrefs((prev) => {
            const idx = prev.groups.findIndex(g => g.id === groupId);
            const target = idx + delta;
            if (idx < 0 || target < 0 || target >= prev.groups.length) return prev;
            const next = prev.groups.slice();
            const [item] = next.splice(idx, 1);
            next.splice(target, 0, item);
            return { ...prev, groups: next };
          });
        }, [updatePrefs]);

        const handleDeleteGroup = useCallback((groupId) => {
          updatePrefs((prev) => {
            const assignments = { ...prev.assignments };
            for (const [wsId, gid] of Object.entries(assignments)) {
              if (gid === groupId) delete assignments[wsId];
            }
            const groupOrders = { ...prev.groupOrders };
            delete groupOrders[groupId];
            return {
              ...prev,
              groups: prev.groups.filter(g => g.id !== groupId),
              assignments,
              groupOrders,
            };
          });
        }, [updatePrefs]);

        const placeWorkspace = useCallback((wsId, targetGroupId, anchorWsId, pos) => {
          if (!wsId) return;
          const targetKey = targetGroupId || UNGROUPED_ORDER_KEY;
          const prevGid = prefs.assignments[wsId] || '';
          const prevKey = prevGid && validGroupIds.has(prevGid) ? prevGid : UNGROUPED_ORDER_KEY;
          const groupChanged = prevKey !== targetKey;

          updatePrefs((prev) => {
            const assignments = { ...prev.assignments };
            if (!targetGroupId) delete assignments[wsId];
            else assignments[wsId] = targetGroupId;

            // Collect current ordered workspace ids for every group key from live state
            const buildCurrentOrder = (key) => {
              const raw = [];
              for (const ws of workspaces) {
                const gid = prev.assignments[ws.workspaceId];
                const belongs = key === UNGROUPED_ORDER_KEY
                  ? !(gid && prev.groups.some(g => g.id === gid))
                  : gid === key;
                if (belongs) raw.push({ ws });
              }
              return sortBucketItems(raw, prev.groupOrders[key]).map(x => x.ws.workspaceId);
            };

            const groupOrders = { ...prev.groupOrders };
            if (prevKey !== targetKey) {
              groupOrders[prevKey] = buildCurrentOrder(prevKey).filter(id => id !== wsId);
            }

            const base = buildCurrentOrder(targetKey).filter(id => id !== wsId);
            if (anchorWsId && anchorWsId !== wsId) {
              const idx = base.indexOf(anchorWsId);
              if (idx >= 0) {
                base.splice(pos === 'after' ? idx + 1 : idx, 0, wsId);
              } else {
                base.unshift(wsId);
              }
            } else if (pos === 'end') {
              base.push(wsId);
            } else {
              // Dropping onto a group header or empty group places the workspace at position 0.
              base.unshift(wsId);
            }
            groupOrders[targetKey] = base;

            const groups = targetGroupId
              ? prev.groups.map(g => (g.id === targetGroupId && g.collapsed ? { ...g, collapsed: false } : g))
              : prev.groups;
            const ungroupedGroupCollapsed = !targetGroupId ? false : prev.ungroupedGroupCollapsed;
            return { ...prev, assignments, groupOrders, groups, ungroupedGroupCollapsed };
          });

          if (groupChanged) {
            if (!targetGroupId) {
              showToast(t('toast.groupRemovedWs'));
            } else {
              const g = prefs.groups.find(x => x.id === targetGroupId);
              if (g) showToast(t('toast.groupMoved', { name: g.name }));
            }
          }
        }, [prefs.assignments, prefs.groups, validGroupIds, workspaces, updatePrefs, showToast, t]);

        const handleAssignWorkspace = useCallback((wsId, groupId) => {
          placeWorkspace(wsId, groupId, null, 'start');
        }, [placeWorkspace]);

        const handleToggleWorkspace = useCallback((wsId) => {
          updatePrefs(prev => ({
            ...prev,
            expandedWorkspaces: {
              ...prev.expandedWorkspaces,
              [wsId]: !prev.expandedWorkspaces[wsId],
            },
          }));
        }, [updatePrefs]);

        const handleRevealWorkspace = useCallback((wsMatch) => {
          updatePrefs(prev => ({
            ...prev,
            groups: wsMatch.groupId
              ? prev.groups.map(g => (g.id === wsMatch.groupId && g.collapsed ? { ...g, collapsed: false } : g))
              : prev.groups,
            ungroupedGroupCollapsed: wsMatch.groupId ? prev.ungroupedGroupCollapsed : false,
            expandedWorkspaces: { ...prev.expandedWorkspaces, [wsMatch.ws.workspaceId]: true },
          }));
          setQuery('');
          setSearchExpanded(false);
        }, [updatePrefs]);

        const handleSetAllGroupsCollapsed = useCallback((collapsed) => {
          updatePrefs(prev => ({
            ...prev,
            groups: prev.groups.map(g => ({ ...g, collapsed })),
            ungroupedGroupCollapsed: collapsed,
          }));
        }, [updatePrefs]);

        const handleAddWorkspace = useCallback(() => {
          if (!uiWorkspaceApi || typeof uiWorkspaceApi.pickDirectory !== 'function') return;
          uiWorkspaceApi.pickDirectory().then((path) => {
            if (!path) return;
            return workspacesApi.create({ path }).then((ws) => {
              if (ws && ws.workspaceId) {
                updatePrefs(prev => ({
                  ...prev,
                  expandedWorkspaces: { ...prev.expandedWorkspaces, [ws.workspaceId]: true },
                }));
              }
            });
          }).catch((err) => {
            showToast(t('toast.wsAddFailed', { msg: errorMessage(err) }));
          });
        }, [updatePrefs, showToast, t]);

        const handleRenameWorkspace = useCallback(() => {
          if (!editingWsId || renameLockRef.current) return;
          renameLockRef.current = true;
          const title = editingWsName.trim();
          const wsId = editingWsId;
          setEditingWsId(null);
          setEditingWsName('');
          window.setTimeout(() => { renameLockRef.current = false; }, 0);
          if (!title) return;
          workspacesApi.rename(wsId, title).catch((err) => {
            showToast(t('toast.wsRenameFailed', { msg: errorMessage(err) }));
          });
        }, [editingWsId, editingWsName, showToast, t]);

        const handleArchiveSession = useCallback((sess, stopActivity) => {
          const opts = stopActivity ? { stopActivity: true } : undefined;
          uiWorkspaceApi.archiveSession(sess.id, opts).then(() => {
            showToast(
              t(stopActivity ? 'toast.stoppedArchived' : 'toast.archived'),
              t('action.undo'),
              () => {
                uiWorkspaceApi.unarchiveSession(sess.id).catch(() => {
                  showToast(t('toast.unarchiveFailed'));
                });
              },
            );
          }).catch((err) => {
            if (!stopActivity && err && err.name === 'WorkspaceArchiveError' && err.rpcError && err.rpcError.code === 'workspace/session-active') {
              setModal({
                kind: 'stop-archive',
                sessionId: sess.id,
                title: sess.title || t('session.untitled'),
              });
              return;
            }
            showToast(t('toast.archiveFailed', { msg: errorMessage(err) }));
          });
        }, [showToast, t]);

        const handleOpenSession = useCallback((sess) => {
          if (sess.archived) {
            showToast(t('toast.archivedNotOpenable'));
            return;
          }
          uiWorkspaceApi.openSession(sess.id);
        }, [showToast, t]);

        const fileManagerId = useMemo(() => {
          if (!Array.isArray(openInApps)) return undefined;
          return openInApps.find(id => FILE_MANAGER_IDS.includes(id));
        }, [openInApps]);

        const handleRevealInFolder = useCallback((wsPath) => {
          if (!fileManagerId || !wsPath || revealBusyRef.current) return;
          revealBusyRef.current = true;
          launchOpenInApp(fileManagerId, wsPath).catch(() => {
            showToast(t('toast.revealFailed'));
          }).finally(() => {
            revealBusyRef.current = false;
          });
        }, [fileManagerId, showToast, t]);

        const handleDropOnGroup = useCallback((e, groupId, pos) => {
          e.preventDefault();
          e.stopPropagation();
          const wsId = e.dataTransfer.getData(DRAG_WS_TYPE) || dragWsId;
          setDropTarget(null);
          setWsDropHint(null);
          setDragWsId(null);
          if (!wsId) return;
          placeWorkspace(wsId, groupId || null, null, pos || 'start');
        }, [dragWsId, placeWorkspace]);

        const handleDropOnWorkspace = useCallback((e, targetGroupId, targetWsId) => {
          e.preventDefault();
          e.stopPropagation();
          const wsId = e.dataTransfer.getData(DRAG_WS_TYPE) || dragWsId;
          const rect = e.currentTarget.getBoundingClientRect();
          const pos = (e.clientY - rect.top) < rect.height / 2 ? 'before' : 'after';
          setDropTarget(null);
          setWsDropHint(null);
          setDragWsId(null);
          if (!wsId || wsId === targetWsId) return;
          placeWorkspace(wsId, targetGroupId || null, targetWsId, pos);
        }, [dragWsId, placeWorkspace]);

        // ---- Rendering helpers ----
        function renderStatusGlyph(s) {
          if (s.archived) return null;
          if (s.pendingKind) return h('span', { className: 'wsg-dot wsg-dot-warn' });
          if (s.running) return h('span', { className: 'wsg-spinner' });
          if (s.failed) return h('span', { className: 'wsg-dot wsg-dot-error' });
          if (s.unread) return h('span', { className: 'wsg-dot wsg-dot-success' });
          return null;
        }

        function renderAggLamps(agg) {
          if (!hasAnyAgg(agg)) return null;
          const parts = [];
          if (agg.pending > 0) {
            parts.push(h('span', {
              key: 'warn',
              className: 'wsg-lamp wsg-lamp-warn',
              title: t('lamp.pending', { n: agg.pending }),
            }));
          }
          if (agg.running > 0) {
            parts.push(h('span', {
              key: 'run',
              className: 'wsg-spinner',
              title: t('lamp.running', { n: agg.running }),
            }));
          }
          if (agg.failed > 0) {
            parts.push(h('span', {
              key: 'err',
              className: 'wsg-lamp wsg-lamp-error',
              title: t('lamp.failed', { n: agg.failed }),
            }));
          }
          if (agg.unread > 0) {
            parts.push(h('span', {
              key: 'ok',
              className: 'wsg-lamp wsg-lamp-success',
              title: t('lamp.unread', { n: agg.unread }),
            }));
          }
          return h('span', { className: 'wsg-lamp-wrap' }, parts);
        }

        function renderSessionRow(s, flatIndent) {
          const isActive = activePanelId === null && s.id === currentRowId;
          const label = s.blank ? t('session.new') : (s.title || t('session.untitled'));
          const pendingText = s.pendingKind === 'approval' ? t('session.pending.approval')
            : s.pendingKind === 'plan-review' ? t('session.pending.plan')
              : s.pendingKind === 'question' ? t('session.pending.question') : '';
          const menuOpen = menu && menu.kind === 'session' && menu.id === s.id;
          return h('div', {
            key: s.id,
            role: 'button',
            tabIndex: 0,
            className: 'wsg-row wsg-sess-row'
              + (isActive ? ' wsg-active' : '')
              + (s.archived ? ' wsg-archived' : '')
              + (menuOpen ? ' wsg-menu-open' : ''),
            title: (!s.selfRunning && s.runningSubagents > 0)
              ? label + ' — ' + t('session.running.subagents', { n: s.runningSubagents })
              : label,
            onClick: () => { handleOpenSession(s); },
            onKeyDown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenSession(s);
              }
            },
            onContextMenu: (e) => {
              e.preventDefault();
              e.stopPropagation();
              setMenu({
                kind: 'session',
                id: s.id,
                session: s,
                rect: { left: e.clientX, right: e.clientX, top: e.clientY, bottom: e.clientY },
              });
            },
          }, [
            h('span', { key: 'lead', className: 'wsg-lead' }, renderStatusGlyph(s)),
            h('span', { key: 'label', className: 'wsg-label' }, label),
            h('span', { key: 'meta', className: 'wsg-meta wsg-meta-hide-on-hover' }, [
              pendingText ? h('span', { key: 'p', className: 'wsg-pending-tag' }, pendingText) : null,
              !pendingText && !s.blank ? h('span', { key: 't' }, formatRelative(s.updatedAt, now, t)) : null,
              s.pinned ? h('span', { key: 'pin', className: 'wsg-pin-mark', title: t('session.pinned') }, IconPin(11)) : null,
            ]),
            h('span', { key: 'act', className: 'wsg-actions' }, [
              h('button', {
                key: 'more',
                type: 'button',
                className: 'wsg-row-btn',
                'aria-label': label,
                onClick: (e) => {
                  e.stopPropagation();
                  setMenu({ kind: 'session', id: s.id, session: s, rect: e.currentTarget.getBoundingClientRect() });
                },
              }, IconMore(14)),
            ]),
          ]);
        }

        function renderWorkspaceEntry(entry, flatIndent, groupKey) {
          const { ws, label, sessions, containsCurrent, agg } = entry;
          const expanded = Boolean(prefs.expandedWorkspaces[ws.workspaceId]);
          const isEditing = editingWsId === ws.workspaceId;
          const menuOpen = menu && menu.kind === 'ws' && menu.id === ws.workspaceId;
          const dropPos = wsDropHint && wsDropHint.wsId === ws.workspaceId && wsDropHint.groupKey === groupKey
            ? wsDropHint.pos
            : null;
          const targetGroupId = groupKey === UNGROUPED_ORDER_KEY ? null : groupKey;

          const nonBlank = sessions.filter(s => !s.blank);
          const blanks = sessions.filter(s => s.blank);
          let autoMin = SESSION_WATERMARK_BASE;
          for (let i = 0; i < Math.min(nonBlank.length, SESSION_WATERMARK_AUTO_MAX); i++) {
            const s = nonBlank[i];
            if (s.id === currentRowId || s.running || s.pendingKind || s.unread || s.failed) {
              autoMin = Math.max(autoMin, i + 1);
            }
          }
          const savedMark = watermarks[ws.workspaceId] || SESSION_WATERMARK_BASE;
          const visibleCount = Math.max(savedMark, autoMin);
          const visibleNonBlank = nonBlank.slice(0, visibleCount);
          const remaining = nonBlank.length - visibleNonBlank.length;

          const containsActiveSession = activePanelId === null && containsCurrent;
          const wsColorId = prefs.workspaceColors[ws.workspaceId];
          const hasCustomWsColor = typeof wsColorId === 'string' && GROUP_COLOR_MAP.has(wsColorId);
          const wsAccentVal = hasCustomWsColor ? resolveWsAccent(wsColorId, colorScheme) : '';
          const hasTintedWsAccent = hasCustomWsColor && wsColorId !== 'default';
          return h('div', {
            key: ws.workspaceId,
            className: 'wsg-ws-block'
              + (hasTintedWsAccent ? ' wsg-has-ws-accent' : '')
              + (expanded ? ' wsg-ws-expanded' : '')
              + (containsActiveSession ? ' wsg-ws-has-active' : ''),
            style: wsAccentVal ? { '--wsg-ws-accent': wsAccentVal } : undefined,
          }, [
            h('div', {
              key: 'row',
              role: 'button',
              tabIndex: isEditing ? -1 : 0,
              className: 'wsg-row wsg-ws-row'
                + (containsActiveSession ? ' wsg-ws-contains-active' : '')
                + (expanded ? ' wsg-ws-expanded' : '')
                + (dragWsId === ws.workspaceId ? ' wsg-dragging' : '')
                + (dropPos === 'before' ? ' wsg-drop-before' : '')
                + (dropPos === 'after' ? ' wsg-drop-after' : '')
                + (menuOpen ? ' wsg-menu-open' : ''),
              draggable: !isEditing,
              title: ws.path,
              onKeyDown: (e) => {
                if (isEditing) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggleWorkspace(ws.workspaceId);
                }
              },
              onDragStart: (e) => {
                setDragWsId(ws.workspaceId);
                try {
                  e.dataTransfer.setData(DRAG_WS_TYPE, ws.workspaceId);
                  e.dataTransfer.effectAllowed = 'move';
                } catch {}
              },
              onDragEnd: () => {
                setDragWsId(null);
                setDropTarget(null);
                setWsDropHint(null);
              },
              onDragOver: (e) => {
                if (!dragWsId && (!e.dataTransfer.types || !Array.from(e.dataTransfer.types).includes(DRAG_WS_TYPE))) return;
                e.preventDefault();
                e.stopPropagation();
                try { e.dataTransfer.dropEffect = 'move'; } catch {}
                if (dropTarget !== null) setDropTarget(null);
                if (dragWsId === ws.workspaceId) {
                  if (wsDropHint !== null) setWsDropHint(null);
                  return;
                }
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = (e.clientY - rect.top) < rect.height / 2 ? 'before' : 'after';
                if (!wsDropHint || wsDropHint.wsId !== ws.workspaceId || wsDropHint.groupKey !== groupKey || wsDropHint.pos !== pos) {
                  setWsDropHint({ wsId: ws.workspaceId, groupKey, pos });
                }
              },
              onDragLeave: (e) => {
                if (e.currentTarget.contains(e.relatedTarget)) return;
                if (wsDropHint && wsDropHint.wsId === ws.workspaceId) setWsDropHint(null);
              },
              onDrop: (e) => handleDropOnWorkspace(e, targetGroupId, ws.workspaceId),
              onClick: () => {
                if (isEditing) return;
                handleToggleWorkspace(ws.workspaceId);
              },
              onContextMenu: (e) => {
                e.preventDefault();
                e.stopPropagation();
                setMenu({
                  kind: 'ws',
                  id: ws.workspaceId,
                  entry,
                  rect: { left: e.clientX, right: e.clientX, top: e.clientY, bottom: e.clientY },
                });
              },
            }, [
              h('span', { key: 'lead', className: 'wsg-lead' },
                h('span', { className: 'wsg-row-icon-stack' }, [
                  h('span', { key: 'f', className: 'wsg-folder-idle' }, IconFolder(15, expanded)),
                  h('span', { key: 'c', className: 'wsg-chev-hover' }, IconChevron(12, expanded)),
                ])),
              isEditing
                ? h('input', {
                    key: 'edit',
                    className: 'wsg-inline-input',
                    value: editingWsName,
                    autoFocus: true,
                    onClick: e => e.stopPropagation(),
                    onChange: e => setEditingWsName(e.target.value),
                    onKeyDown: (e) => {
                      e.stopPropagation();
                      if (e.key === 'Enter') handleRenameWorkspace();
                      else if (e.key === 'Escape') { setEditingWsId(null); setEditingWsName(''); }
                    },
                    onBlur: handleRenameWorkspace,
                  })
                : h('span', { key: 'label', className: 'wsg-label' }, label),
              !isEditing ? h('span', { key: 'agg', className: 'wsg-meta wsg-meta-hide-on-hover' }, [
                !expanded && hasAnyAgg(agg) ? renderAggLamps(agg) : null,
                nonBlank.length > 0 ? h('span', { key: 'sc', className: 'wsg-ws-count' }, String(nonBlank.length)) : null,
              ]) : null,
              !isEditing ? h('span', { key: 'act', className: 'wsg-actions' }, [
                h('button', {
                  key: 'more',
                  type: 'button',
                  className: 'wsg-row-btn',
                  title: label,
                  onClick: (e) => {
                    e.stopPropagation();
                    setMenu({ kind: 'ws', id: ws.workspaceId, entry, rect: e.currentTarget.getBoundingClientRect() });
                  },
                }, IconMore(14)),
                h('button', {
                  key: 'new',
                  type: 'button',
                  className: 'wsg-row-btn',
                  title: t('ws.newSession'),
                  onClick: (e) => {
                    e.stopPropagation();
                    updatePrefs(prev => ({
                      ...prev,
                      expandedWorkspaces: { ...prev.expandedWorkspaces, [ws.workspaceId]: true },
                    }));
                    uiWorkspaceApi.startSession(ws.workspaceId);
                  },
                }, IconPlus(14)),
              ]) : null,
            ]),
            expanded ? h('div', { key: 'children', className: 'wsg-ws-children' }, [
              ...blanks.map(s => renderSessionRow(s, flatIndent)),
              ...visibleNonBlank.map(s => renderSessionRow(s, flatIndent)),
              sessions.length === 0
                ? h('div', { key: 'empty', className: 'wsg-empty-sessions' },
                    archivedFilter === 'only' ? t('ws.emptyArchived') : t('ws.empty'))
                : null,
              remaining > 0
                ? h('div', {
                    key: 'more',
                    role: 'button',
                    tabIndex: 0,
                    className: 'wsg-more-row',
                    onKeyDown: (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        const next = remaining <= 5 ? nonBlank.length : visibleCount + 5;
                        setWatermarks(prev => ({ ...prev, [ws.workspaceId]: next }));
                      }
                    },
                    onClick: () => {
                      const next = remaining <= 5 ? nonBlank.length : visibleCount + 5;
                      setWatermarks(prev => ({ ...prev, [ws.workspaceId]: next }));
                    },
                  }, t('ws.moreSessions', { n: remaining }))
                : (nonBlank.length > SESSION_WATERMARK_BASE && visibleCount > autoMin
                    ? h('div', {
                        key: 'less',
                        role: 'button',
                        tabIndex: 0,
                        className: 'wsg-more-row',
                        onKeyDown: (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setWatermarks((prev) => {
                              const next = { ...prev };
                              delete next[ws.workspaceId];
                              return next;
                            });
                          }
                        },
                        onClick: () => {
                          setWatermarks((prev) => {
                            const next = { ...prev };
                            delete next[ws.workspaceId];
                            return next;
                          });
                        },
                      }, t('ws.lessSessions'))
                    : null),
            ]) : null,
          ]);
        }

        function renderGroupHeader(group, itemCount, agg, isUngrouped, collapsed, onToggle) {
          const isEditing = !isUngrouped && editingGroupId === group.id;
          const targetKey = isUngrouped ? '__ungrouped__' : group.id;
          const isDrop = dropTarget === targetKey;
          const menuOpen = !isUngrouped && menu && menu.kind === 'group' && menu.id === group.id;

          return h('div', {
            key: 'hdr',
            role: 'button',
            tabIndex: isEditing ? -1 : 0,
            'aria-expanded': !collapsed,
            className: 'wsg-row wsg-group-row'
              + (collapsed ? ' wsg-is-collapsed' : '')
              + (isDrop ? ' wsg-drop-target' : '')
              + (menuOpen ? ' wsg-menu-open' : ''),
            onClick: () => {
              if (isEditing) return;
              onToggle();
            },
            onKeyDown: (e) => {
              if (isEditing) return;
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggle();
              }
            },
            onDragOver: (e) => {
              if (!dragWsId && (!e.dataTransfer.types || !Array.from(e.dataTransfer.types).includes(DRAG_WS_TYPE))) return;
              e.preventDefault();
              e.stopPropagation();
              try { e.dataTransfer.dropEffect = 'move'; } catch {}
              if (wsDropHint !== null) setWsDropHint(null);
              if (dropTarget !== targetKey) setDropTarget(targetKey);
            },
            onDragLeave: (e) => {
              if (e.currentTarget.contains(e.relatedTarget)) return;
              if (dropTarget === targetKey) setDropTarget(null);
            },
            onDrop: (e) => handleDropOnGroup(e, isUngrouped ? null : group.id, 'start'),
            onContextMenu: isUngrouped ? undefined : (e) => {
              e.preventDefault();
              e.stopPropagation();
              setMenu({
                kind: 'group',
                id: group.id,
                group,
                rect: { left: e.clientX, right: e.clientX, top: e.clientY, bottom: e.clientY },
              });
            },
          }, [
            h('span', {
              key: 'icon',
              className: 'wsg-group-icon',
              'aria-hidden': true,
              title: isUngrouped ? undefined : t('group.color'),
              onClick: isUngrouped ? undefined : (e) => {
                e.stopPropagation();
                setMenu({ kind: 'group', id: group.id, group, rect: e.currentTarget.getBoundingClientRect() });
              },
            }, IconGroupBadge(13)),
            isEditing
              ? h('input', {
                  key: 'edit',
                  className: 'wsg-inline-input',
                  value: editingGroupName,
                  autoFocus: true,
                  onClick: e => e.stopPropagation(),
                  onChange: e => setEditingGroupName(e.target.value),
                  onKeyDown: (e) => {
                    e.stopPropagation();
                    if (e.key === 'Enter') handleRenameGroup();
                    else if (e.key === 'Escape') { setEditingGroupId(null); setEditingGroupName(''); }
                  },
                  onBlur: handleRenameGroup,
                })
              : h('span', { key: 'label', className: 'wsg-label' }, isUngrouped ? t('group.ungrouped') : group.name),
            !isEditing ? h('span', { key: 'right', className: 'wsg-group-right' }, [
              hasAnyAgg(agg) ? renderAggLamps(agg) : null,
              h('span', { key: 'cnt', className: 'wsg-count' + (!isUngrouped ? ' wsg-count-hide-on-hover' : '') }, String(itemCount)),
              !isUngrouped ? h('span', { key: 'act', className: 'wsg-actions wsg-group-actions' }, [
                h('button', {
                  key: 'more',
                  type: 'button',
                  className: 'wsg-row-btn',
                  title: group.name,
                  'aria-label': group.name,
                  onClick: (e) => {
                    e.stopPropagation();
                    setMenu({ kind: 'group', id: group.id, group, rect: e.currentTarget.getBoundingClientRect() });
                  },
                }, IconMore(14)),
              ]) : null,
              h('span', { key: 'chev', className: 'wsg-group-chev' }, IconChevron(11, !collapsed)),
            ]) : null,
          ]);
        }

        function renderSwatchPicker(selectedId, onSelect, cls, ariaLabel, allowNone) {
          return h('div', { className: cls || 'wsg-swatch-row', role: 'radiogroup', 'aria-label': ariaLabel || t('group.color') },
            GROUP_COLORS.map((c, idx) => {
              const hex = resolveSwatchColor(c.id, colorScheme);
              const active = allowNone ? selectedId === c.id : (selectedId || 'default') === c.id;
              return h('button', {
                key: c.id,
                type: 'button',
                role: 'radio',
                'aria-checked': active,
                title: t(c.labelKey),
                'aria-label': t(c.labelKey),
                className: 'wsg-swatch' + (active ? ' wsg-swatch-selected' : ''),
                style: { '--wsg-swatch-color': hex },
                onClick: (e) => {
                  e.stopPropagation();
                  onSelect(c.id);
                },
                onKeyDown: (e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    const next = GROUP_COLORS[(idx + 1) % GROUP_COLORS.length];
                    onSelect(next.id);
                  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prev = GROUP_COLORS[(idx - 1 + GROUP_COLORS.length) % GROUP_COLORS.length];
                    onSelect(prev.id);
                  }
                },
              }, h('span', { className: 'wsg-swatch-fill' }));
            }));
        }

        // ---- Portal Overlays ----
        function wrapOverlay(node) {
          if (!node) return null;
          return Portal ? h(Portal, { onKeyDown: (e) => {
            if (e.key === 'Escape') {
              if (modal) setModal(null);
              else if (menu && menu.kind === 'ws' && menu.subview) setMenu({ ...menu, subview: null, subRect: null });
              else if (menu) setMenu(null);
            }
          } }, node) : node;
        }

        function renderPopover() {
          if (!menu) return null;
          const estWidth = menu.kind === 'ws' ? 228 : 218;
          const estHeight = menu.kind === 'ws' ? 224 : 230;
          const pos = positionPopover(menu.rect, estWidth, estHeight);
          const style = { left: pos.left + 'px', top: pos.top + 'px' };
          const close = () => setMenu(null);

          if (menu.kind === 'view') {
            return wrapOverlay(h('div', { className: 'wsg-popover', 'data-wsg-theme': colorScheme, style }, [
              h('div', { key: 'h1', className: 'wsg-menu-heading' }, t('view.filter')),
              ...(['default', 'show', 'only']).map(val =>
                h('button', {
                  key: val, type: 'button', className: 'wsg-menu-item',
                  onClick: () => { updatePrefs(p => ({ ...p, archivedFilter: val })); close(); },
                }, [
                  h('span', { key: 'c', style: { width: 14, display: 'inline-flex' } }, archivedFilter === val ? IconCheck(13) : null),
                  h('span', { key: 'l', className: 'wsg-menu-item-label' },
                    val === 'default' ? t('view.hideArchived') : val === 'show' ? t('view.showArchived') : t('view.onlyArchived')),
                ])),
              h('div', { key: 's1', className: 'wsg-menu-sep' }),
              h('button', {
                key: 'ea', type: 'button', className: 'wsg-menu-item',
                onClick: () => { handleSetAllGroupsCollapsed(false); close(); },
              }, t('group.expandAll')),
              h('button', {
                key: 'ca', type: 'button', className: 'wsg-menu-item',
                onClick: () => { handleSetAllGroupsCollapsed(true); close(); },
              }, t('group.collapseAll')),
              h('div', { key: 's2', className: 'wsg-menu-sep' }),
              h('div', { key: 'n', className: 'wsg-menu-note' }, t('view.revertHint')),
            ]));
          }

          if (menu.kind === 'group') {
            const liveGroup = prefs.groups.find(x => x.id === menu.id) || menu.group;
            const idx = prefs.groups.findIndex(x => x.id === liveGroup.id);
            return wrapOverlay(h('div', { className: 'wsg-popover', 'data-wsg-theme': colorScheme, style }, [
              h('div', { key: 'ch', className: 'wsg-menu-heading' }, t('group.color')),
              renderSwatchPicker(liveGroup.color || 'default', (cid) => {
                handleSetGroupColor(liveGroup.id, cid);
              }, 'wsg-swatch-bar'),
              h('div', { key: 'sep0', className: 'wsg-menu-sep' }),
              h('button', {
                key: 'ren', type: 'button', className: 'wsg-menu-item',
                onClick: () => { setEditingGroupId(liveGroup.id); setEditingGroupName(liveGroup.name); close(); },
              }, t('group.rename')),
              h('button', {
                key: 'up', type: 'button', className: 'wsg-menu-item', disabled: idx <= 0,
                onClick: () => { handleMoveGroupOrder(liveGroup.id, -1); close(); },
              }, t('group.moveUp')),
              h('button', {
                key: 'dn', type: 'button', className: 'wsg-menu-item', disabled: idx < 0 || idx >= prefs.groups.length - 1,
                onClick: () => { handleMoveGroupOrder(liveGroup.id, 1); close(); },
              }, t('group.moveDown')),
              h('div', { key: 'sep', className: 'wsg-menu-sep' }),
              h('button', {
                key: 'del', type: 'button', className: 'wsg-menu-item wsg-danger',
                onClick: () => { setModal({ kind: 'del-group', group: liveGroup }); close(); },
              }, t('group.delete')),
            ]));
          }

          if (menu.kind === 'ws') {
            const { ws, label } = menu.entry;
            const currentGid = prefs.assignments[ws.workspaceId] || '';
            const currentGroup = currentGid && validGroupIds.has(currentGid)
              ? prefs.groups.find(g => g.id === currentGid)
              : null;
            const wsColorId = prefs.workspaceColors[ws.workspaceId];
            const hasCustomWsColor = typeof wsColorId === 'string' && GROUP_COLOR_MAP.has(wsColorId);
            const inheritedColorId = currentGroup ? (currentGroup.color || 'default') : 'default';
            const inheritedDotHex = inheritedColorId === 'default'
              ? 'var(--dsw-alias-state-business-primary)'
              : resolveSwatchColor(inheritedColorId, colorScheme);
            const effectiveDotHex = hasCustomWsColor
              ? resolveWsAccent(wsColorId, colorScheme)
              : inheritedDotHex;
            const colorHint = hasCustomWsColor
              ? t(GROUP_COLOR_MAP.get(wsColorId).labelKey)
              : (currentGroup ? t('ws.colorFollowGroup') : t('ws.colorDefault'));
            const openSub = (name, el) => {
              const rect = el && typeof el.getBoundingClientRect === 'function'
                ? el.getBoundingClientRect()
                : menu.rect;
              setMenu(prev => (prev && prev.kind === 'ws')
                ? { ...prev, subview: name, subRect: rect }
                : prev);
            };
            const clearSub = () => {
              setMenu(prev => (prev && prev.kind === 'ws' && prev.subview)
                ? { ...prev, subview: null, subRect: null }
                : prev);
            };
            let subNode = null;
            if (menu.subview === 'color') {
              const subAnchor = menu.subRect || { left: pos.left, right: pos.left + estWidth, top: pos.top, bottom: pos.top + 30 };
              const subPos = positionSubmenu(subAnchor, 210, 88);
              subNode = h('div', {
                key: 'sub-color',
                className: 'wsg-popover wsg-submenu' + (subPos.side === 'left' ? ' wsg-submenu-left' : ''),
                'data-wsg-theme': colorScheme,
                style: { left: subPos.left + 'px', top: subPos.top + 'px' },
              }, [
                h('button', {
                  key: 'inherit', type: 'button', className: 'wsg-menu-item',
                  onClick: () => { handleSetWorkspaceColor(ws.workspaceId, 'inherit'); },
                }, [
                  h('span', { key: 'c', style: { width: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } },
                    !hasCustomWsColor ? IconCheck(13) : h('span', { className: 'wsg-menu-dot', style: { '--wsg-dot-c': inheritedDotHex } })),
                  h('span', { key: 'l', className: 'wsg-menu-item-label' }, currentGroup ? t('ws.colorFollowGroup') : t('ws.colorDefault')),
                ]),
                h('div', { key: 'sep1', className: 'wsg-menu-sep' }),
                renderSwatchPicker(hasCustomWsColor ? wsColorId : null, (cid) => {
                  handleSetWorkspaceColor(ws.workspaceId, cid);
                }, 'wsg-swatch-bar', t('ws.color'), true),
              ]);
            } else if (menu.subview === 'move') {
              const rowCount = Math.max(1, prefs.groups.length + (currentGroup ? 1 : 0));
              const subEstHeight = Math.min(480, 18 + rowCount * 32);
              const subAnchor = menu.subRect || { left: pos.left, right: pos.left + estWidth, top: pos.top, bottom: pos.top + 30 };
              const subPos = positionSubmenu(subAnchor, 210, subEstHeight);
              subNode = h('div', {
                key: 'sub-move',
                className: 'wsg-popover wsg-submenu' + (subPos.side === 'left' ? ' wsg-submenu-left' : ''),
                'data-wsg-theme': colorScheme,
                style: { left: subPos.left + 'px', top: subPos.top + 'px' },
              }, h('div', { className: 'wsg-submenu-scroll' }, [
                prefs.groups.length === 0
                  ? h('div', { key: 'ng', className: 'wsg-menu-note' }, t('group.noOther'))
                  : prefs.groups.map((g) => {
                      const dotHex = resolveSwatchColor(g.color, colorScheme);
                      return h('button', {
                        key: g.id, type: 'button', className: 'wsg-menu-item',
                        onClick: () => { handleAssignWorkspace(ws.workspaceId, g.id); close(); },
                      }, [
                        h('span', { key: 'c', style: { width: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } },
                          currentGid === g.id ? IconCheck(13) : h('span', { className: 'wsg-menu-dot', style: { '--wsg-dot-c': dotHex } })),
                        h('span', { key: 'l', className: 'wsg-menu-item-label' }, g.name),
                      ]);
                    }),
                currentGroup
                  ? h('div', { key: 'sep1', className: 'wsg-menu-sep' })
                  : null,
                currentGroup
                  ? h('button', {
                      key: 'rmg', type: 'button', className: 'wsg-menu-item',
                      onClick: () => { handleAssignWorkspace(ws.workspaceId, null); close(); },
                    }, [
                      h('span', { key: 'c', style: { width: 14, display: 'inline-flex' } }),
                      h('span', { key: 'l', className: 'wsg-menu-item-label' }, t('group.removeFrom')),
                    ])
                  : null,
              ]));
            }
            const mainNode = h('div', { key: 'main', className: 'wsg-popover', 'data-wsg-theme': colorScheme, style }, [
              h('button', {
                key: 'move', type: 'button',
                className: 'wsg-menu-item' + (menu.subview === 'move' ? ' wsg-submenu-open' : ''),
                'aria-haspopup': 'menu',
                'aria-expanded': menu.subview === 'move',
                onMouseEnter: (e) => { openSub('move', e.currentTarget); },
                onClick: (e) => {
                  if (menu.subview === 'move') clearSub();
                  else openSub('move', e.currentTarget);
                },
              }, [
                h('span', { key: 'l', className: 'wsg-menu-item-label' }, t('group.moveTo')),
                h('span', { key: 'h', className: 'wsg-menu-hint' }, currentGroup ? currentGroup.name : t('group.ungrouped')),
                h('span', { key: 'c', className: 'wsg-menu-chev' }, IconChevron(12, false)),
              ]),
              h('button', {
                key: 'color', type: 'button',
                className: 'wsg-menu-item' + (menu.subview === 'color' ? ' wsg-submenu-open' : ''),
                'aria-haspopup': 'menu',
                'aria-expanded': menu.subview === 'color',
                onMouseEnter: (e) => { openSub('color', e.currentTarget); },
                onClick: (e) => {
                  if (menu.subview === 'color') clearSub();
                  else openSub('color', e.currentTarget);
                },
              }, [
                h('span', { key: 'l', className: 'wsg-menu-item-label' }, t('ws.color')),
                h('span', { key: 'd', className: 'wsg-menu-dot', style: { '--wsg-dot-c': effectiveDotHex } }),
                h('span', { key: 'h', className: 'wsg-menu-hint' }, colorHint),
                h('span', { key: 'c', className: 'wsg-menu-chev' }, IconChevron(12, false)),
              ]),
              h('div', { key: 'sep1', className: 'wsg-menu-sep' }),
              h('button', {
                key: 'ren', type: 'button', className: 'wsg-menu-item',
                onMouseEnter: clearSub,
                onClick: () => { setEditingWsId(ws.workspaceId); setEditingWsName(label); close(); },
              }, t('ws.rename')),
              h('button', {
                key: 'reveal', type: 'button', className: 'wsg-menu-item',
                disabled: !fileManagerId || !ws.path,
                onMouseEnter: clearSub,
                onClick: () => {
                  handleRevealInFolder(ws.path);
                  close();
                },
              }, fileManagerId === 'finder' ? t('ws.revealFinder') : t('ws.reveal')),
              h('button', {
                key: 'aa', type: 'button', className: 'wsg-menu-item',
                onMouseEnter: clearSub,
                onClick: () => {
                  workspacesApi.archiveAllSessions(ws.workspaceId).then((ids) => {
                    showToast(t('toast.wsArchivedAll', { n: Array.isArray(ids) ? ids.length : 0 }));
                  }).catch((err) => {
                    if (err && err.rpcError && err.rpcError.code === 'workspace/sessions-active') {
                      const cnt = (err.rpcError.details && err.rpcError.details.sessions && err.rpcError.details.sessions.length) || 1;
                      showToast(t('toast.wsActiveRefused', { n: cnt }));
                    } else {
                      showToast(t('toast.archiveFailed', { msg: errorMessage(err) }));
                    }
                  });
                  close();
                },
              }, t('ws.archiveAll')),
              h('div', { key: 'sep2', className: 'wsg-menu-sep' }),
              h('button', {
                key: 'del', type: 'button', className: 'wsg-menu-item wsg-danger',
                onMouseEnter: clearSub,
                onClick: () => { setModal({ kind: 'del-ws', ws, label }); close(); },
              }, t('ws.delete')),
            ]);
            return wrapOverlay(h(React.Fragment, null, mainNode, subNode));
          }

          if (menu.kind === 'session') {
            const s = menu.session;
            return wrapOverlay(h('div', { className: 'wsg-popover', 'data-wsg-theme': colorScheme, style }, [
              !s.archived && !s.blank ? h('button', {
                key: 'pin', type: 'button', className: 'wsg-menu-item',
                onClick: () => {
                  const p = s.pinned ? workspacesApi.unpinSession(s.id) : workspacesApi.pinSession(s.id);
                  p.catch(() => showToast(t('toast.pinFailed')));
                  close();
                },
              }, s.pinned ? t('session.unpin') : t('session.pin')) : null,
              !s.blank ? h('button', {
                key: 'fork', type: 'button', className: 'wsg-menu-item',
                onClick: () => {
                  uiWorkspaceApi.forkSession(s.id).catch((err) => {
                    showToast(t('toast.forkFailed', { msg: errorMessage(err) }));
                  });
                  close();
                },
              }, t('session.fork')) : null,
              !s.blank ? h('button', {
                key: 'cp', type: 'button', className: 'wsg-menu-item',
                onClick: () => {
                  copyText(s.id).then(() => showToast(t('toast.idCopied'))).catch(() => showToast(t('toast.copyFailed')));
                  close();
                },
              }, t('session.copyId')) : null,
              !s.blank ? h('div', { key: 'sep', className: 'wsg-menu-sep' }) : null,
              s.archived
                ? h('button', {
                    key: 'unarch', type: 'button', className: 'wsg-menu-item',
                    onClick: () => {
                      uiWorkspaceApi.unarchiveSession(s.id).catch(() => showToast(t('toast.unarchiveFailed')));
                      close();
                    },
                  }, t('session.unarchive'))
                : (!s.blank ? h('button', {
                    key: 'arch', type: 'button', className: 'wsg-menu-item wsg-danger',
                    onClick: () => { handleArchiveSession(s, false); close(); },
                  }, t('session.archive')) : null),
            ]));
          }
          return null;
        }

        function renderModal() {
          if (!modal) return null;
          let title = '';
          let desc = '';
          let confirmLabel = t('action.confirm');
          let onConfirm = () => {};

          if (modal.kind === 'del-group') {
            title = t('group.delete.title');
            desc = t('group.delete.desc', { name: modal.group.name });
            confirmLabel = t('action.delete');
            onConfirm = () => { handleDeleteGroup(modal.group.id); setModal(null); };
          } else if (modal.kind === 'del-ws') {
            title = t('ws.delete.title');
            desc = t('ws.delete.desc', { name: modal.label });
            confirmLabel = t('action.delete');
            onConfirm = () => {
              workspacesApi.delete(modal.ws.workspaceId).catch((err) => {
                showToast(t('toast.wsDeleteFailed', { msg: errorMessage(err) }));
              });
              setModal(null);
            };
          } else if (modal.kind === 'stop-archive') {
            title = t('session.stopArchive.title');
            desc = t('session.stopArchive.desc', { title: modal.title });
            confirmLabel = t('session.stopArchive.action');
            onConfirm = () => {
              handleArchiveSession({ id: modal.sessionId, title: modal.title }, true);
              setModal(null);
            };
          }

          return wrapOverlay(h('div', {
            className: 'wsg-modal-backdrop',
            'data-wsg-theme': colorScheme,
            onMouseDown: (e) => { if (e.target === e.currentTarget) setModal(null); },
          }, h('div', { className: 'wsg-modal', role: 'dialog', 'aria-modal': true }, [
            h('div', { key: 't', className: 'wsg-modal-title' }, title),
            h('div', { key: 'd', className: 'wsg-modal-desc' }, desc),
            h('div', { key: 'a', className: 'wsg-modal-actions' }, [
              h('button', { key: 'c', type: 'button', className: 'wsg-modal-btn', onClick: () => setModal(null) }, t('action.cancel')),
              h('button', { key: 'ok', type: 'button', className: 'wsg-modal-btn wsg-danger', onClick: onConfirm }, confirmLabel),
            ]),
          ])));
        }

        function renderToast() {
          if (!toast) return null;
          return wrapOverlay(h('div', { className: 'wsg-toast', 'data-wsg-theme': colorScheme, role: 'status' }, [
            h('span', { key: 'm' }, toast.message),
            toast.actionLabel ? h('button', {
              key: 'a', type: 'button', className: 'wsg-toast-action',
              onClick: () => {
                const fn = toast.onAction;
                setToast(null);
                if (fn) fn();
              },
            }, toast.actionLabel) : null,
          ]));
        }

        // ---- Rail mode ----
        if (!wide) {
          return h('div', { className: 'wsg-root wsg-rail', 'data-wsg-theme': colorScheme }, [
            h('button', {
              key: 's', type: 'button', className: 'wsg-icon-btn wsg-rail-btn',
              title: t('search.open'),
              onClick: () => { setSearchExpanded(true); if (expandSidebar) expandSidebar(); },
            }, IconSearch(17)),
            h('button', {
              key: 'a', type: 'button', className: 'wsg-icon-btn wsg-rail-btn',
              title: t('ws.add'),
              onClick: () => { handleAddWorkspace(); },
            }, IconFolderAdd(17)),
            renderPopover(),
            renderModal(),
            renderToast(),
          ]);
        }

        // ---- Wide mode ----
        const hasGroups = prefs.groups.length > 0;
        const rootCls = 'wsg-root' + (searchExpanded && normalizedQuery ? ' wsg-searching' : '');
        const hasSearchMatches = searchResults.workspaces.length > 0 || searchResults.sessions.length > 0;
        const filterActive = archivedFilter !== 'default';

        return h('div', { className: rootCls, 'data-wsg-theme': colorScheme }, [
          // Toolbar
          h('div', {
            key: 'hdr',
            className: 'wsg-header' + (searchExpanded ? ' wsg-header-search' : ''),
            'data-sidebar-workspace-header': '',
          },
            searchExpanded
              ? h('div', { className: 'wsg-search-wrap' }, [
                  IconSearch(14),
                  h('input', {
                    key: 'inp',
                    ref: searchInputRef,
                    className: 'wsg-search-input',
                    type: 'text',
                    value: query,
                    placeholder: t('search.placeholder'),
                    onChange: e => setQuery(e.target.value),
                    onKeyDown: (e) => {
                      if (e.key === 'Escape') {
                        setQuery('');
                        setSearchExpanded(false);
                      }
                    },
                  }),
                  h('button', {
                    key: 'clr',
                    type: 'button',
                    className: 'wsg-row-btn',
                    'aria-label': t('search.clear'),
                    onClick: () => {
                      if (query) {
                        setQuery('');
                        if (searchInputRef.current) searchInputRef.current.focus();
                      } else {
                        setSearchExpanded(false);
                      }
                    },
                  }, IconClose(12)),
                ])
              : [
                  h('div', { key: 'title', className: 'wsg-section-head' }, [
                    h('span', { key: 'lbl', className: 'wsg-section-title' }, t('section.workspaces')),
                    workspaces.length > 0 ? h('span', { key: 'cnt', className: 'wsg-section-count' }, String(workspaces.length)) : null,
                  ]),
                  h('div', { key: 'acts', className: 'wsg-header-actions' }, [
                    h('button', {
                      key: 'search', type: 'button', className: 'wsg-icon-btn',
                      title: t('search.open'),
                      onClick: () => setSearchExpanded(true),
                    }, IconSearch(15)),
                    h('button', {
                      key: 'newg', type: 'button', className: 'wsg-icon-btn' + (creatingGroup ? ' wsg-btn-active' : ''),
                      title: t('group.new'),
                      onClick: () => { setCreatingGroup(v => !v); },
                    }, IconGroupAdd(15)),
                    h('button', {
                      key: 'view', ref: viewBtnRef, type: 'button', className: 'wsg-icon-btn' + (filterActive ? ' wsg-btn-active' : ''),
                      title: t('view.options'),
                      onClick: (e) => {
                        setMenu(menu && menu.kind === 'view' ? null : { kind: 'view', rect: e.currentTarget.getBoundingClientRect() });
                      },
                    }, [
                      IconSliders(15),
                      filterActive ? h('span', { key: 'd', className: 'wsg-icon-btn-dot', 'aria-hidden': true }) : null,
                    ]),
                    h('button', {
                      key: 'add', type: 'button', className: 'wsg-icon-btn',
                      title: t('ws.add'),
                      onClick: handleAddWorkspace,
                    }, IconFolderAdd(15)),
                  ]),
                ]),

          // Inline new-group input
          creatingGroup ? h('div', { key: 'ng', className: 'wsg-new-group-bar' }, [
            h('div', { key: 'row', className: 'wsg-new-group-row' }, [
              h('input', {
                key: 'i',
                ref: newGroupInputRef,
                className: 'wsg-inline-input',
                value: newGroupName,
                placeholder: t('group.new.placeholder'),
                onChange: e => setNewGroupName(e.target.value),
                onKeyDown: (e) => {
                  if (e.key === 'Enter') handleCreateGroup();
                  else if (e.key === 'Escape') { setCreatingGroup(false); setNewGroupName(''); setNewGroupColor('default'); }
                },
              }),
              h('button', {
                key: 'ok',
                type: 'button',
                className: 'wsg-mini-btn wsg-primary',
                disabled: !newGroupName.trim(),
                onClick: handleCreateGroup,
              }, t('action.create')),
              h('button', {
                key: 'cc', type: 'button', className: 'wsg-mini-btn',
                onClick: () => { setCreatingGroup(false); setNewGroupName(''); setNewGroupColor('default'); },
              }, t('action.cancel')),
            ]),
            renderSwatchPicker(newGroupColor, setNewGroupColor, 'wsg-swatch-row'),
          ]) : null,

          // Scrollable body
          h('div', { key: 'list', ref: bindScrollerRef, className: 'wsg-list', 'data-sidebar-list-area': '' },
            normalizedQuery
              ? [
                  !hasSearchMatches && remoteSearch.status !== 'loading'
                    ? h('div', { key: 'none', className: 'wsg-empty-state' }, t('search.none'))
                    : null,

                  searchResults.workspaces.length > 0
                    ? [
                        h('div', { key: 'wsh', className: 'wsg-search-section-label' }, t('search.section.workspaces')),
                        ...searchResults.workspaces.map(wm => h('div', {
                          key: 'ws:' + wm.ws.workspaceId,
                          role: 'button',
                          tabIndex: 0,
                          className: 'wsg-search-row',
                          title: wm.path,
                          onKeyDown: (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleRevealWorkspace(wm);
                            }
                          },
                          onClick: () => handleRevealWorkspace(wm),
                        }, [
                          h('div', { key: 'top', className: 'wsg-search-row-top' }, [
                            h('span', { key: 'ic', className: 'wsg-lead' }, IconFolder(15, false)),
                            h('span', { key: 't', className: 'wsg-search-title' }, wm.label),
                            h('button', {
                              key: 'ns', type: 'button', className: 'wsg-row-btn',
                              title: t('ws.newSession'),
                              onClick: (e) => {
                                e.stopPropagation();
                                handleRevealWorkspace(wm);
                                uiWorkspaceApi.startSession(wm.ws.workspaceId);
                              },
                            }, IconPlus(14)),
                          ]),
                          h('div', { key: 'm', className: 'wsg-search-meta' }, [
                            wm.groupName ? h('span', { key: 'g', className: 'wsg-search-meta-ws' }, wm.groupName) : null,
                            h('span', { key: 'p', className: 'wsg-search-meta-snip' }, wm.path),
                          ]),
                        ])),
                      ]
                    : null,

                  searchResults.sessions.length > 0
                    ? [
                        h('div', { key: 'ssh', className: 'wsg-search-section-label' }, t('search.section.sessions')),
                        ...searchResults.sessions.map(s => h('div', {
                          key: 's:' + s.id,
                          role: 'button',
                          tabIndex: 0,
                          className: 'wsg-search-row',
                          onKeyDown: (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              if (s.archived) {
                                showToast(t('toast.archivedNotOpenable'));
                                return;
                              }
                              setQuery('');
                              setSearchExpanded(false);
                              uiWorkspaceApi.openSession(s.id);
                            }
                          },
                          onClick: () => {
                            if (s.archived) {
                              showToast(t('toast.archivedNotOpenable'));
                              return;
                            }
                            setQuery('');
                            setSearchExpanded(false);
                            uiWorkspaceApi.openSession(s.id);
                          },
                        }, [
                          h('div', { key: 'top', className: 'wsg-search-row-top' }, [
                            h('span', { key: 'dot', className: 'wsg-lead' }, renderStatusGlyph(s)),
                            h('span', {
                              key: 't',
                              className: 'wsg-search-title',
                              style: s.archived ? { color: 'var(--dsw-alias-label-tertiary)' } : undefined,
                            }, s.title || t('session.untitled')),
                            s.archived ? h('button', {
                              key: 'ua', type: 'button', className: 'wsg-link-btn',
                              onClick: (e) => {
                                e.stopPropagation();
                                uiWorkspaceApi.unarchiveSession(s.id).catch(() => showToast(t('toast.unarchiveFailed')));
                              },
                            }, t('session.unarchive')) : null,
                          ]),
                          (s.workspaceLabel || s.snippet) ? h('div', { key: 'm', className: 'wsg-search-meta' }, [
                            s.workspaceLabel ? h('span', { key: 'w', className: 'wsg-search-meta-ws' }, s.workspaceLabel) : null,
                            s.snippet ? h('span', { key: 'sn', className: 'wsg-search-meta-snip' }, s.snippet) : null,
                          ]) : null,
                        ])),
                      ]
                    : null,

                  remoteSearch.status === 'loading'
                    ? h('div', { key: 'ld', className: 'wsg-search-hint' }, t('search.pending'))
                    : null,
                  remoteSearch.status === 'error'
                    ? h('div', { key: 'err', className: 'wsg-search-hint wsg-search-error' }, t('search.error'))
                    : null,
                  searchResults.hasMore
                    ? h('div', { key: 'hm', className: 'wsg-search-hint' }, t('search.hasMore', { n: SEARCH_SESSION_LIMIT }))
                    : null,
                ]
              : [
                  workspaces.length === 0
                    ? h('div', { key: 'empty-all', className: 'wsg-empty-state' }, [
                        h('span', { key: 'm' }, archivedFilter === 'only' ? t('ws.emptyArchived') : t('ws.noWorkspaces')),
                        archivedFilter === 'only'
                          ? h('button', {
                              key: 'vo', type: 'button', className: 'wsg-link-btn',
                              onClick: () => updatePrefs(p => ({ ...p, archivedFilter: 'default' })),
                            }, t('view.viewOthers'))
                          : null,
                      ])
                    : null,

                  // Custom groups
                  ...groupedView.buckets.map(({ group, items }) => {
                    const groupAgg = aggregateStatus(items.flatMap(it => it.sessions));
                    const accentHex = resolveGroupAccent(group.color, colorScheme);
                    return h('div', {
                      key: group.id,
                      className: 'wsg-group-block'
                        + (accentHex ? ' wsg-has-accent' : '')
                        + (group.collapsed ? ' wsg-group-collapsed' : '')
                        + (dropTarget === group.id ? ' wsg-drop-zone' : ''),
                      style: accentHex ? { '--wsg-accent': accentHex } : undefined,
                      onDragOver: (e) => {
                        if (!dragWsId && (!e.dataTransfer.types || !Array.from(e.dataTransfer.types).includes(DRAG_WS_TYPE))) return;
                        e.preventDefault();
                        try { e.dataTransfer.dropEffect = 'move'; } catch {}
                        if (wsDropHint !== null) setWsDropHint(null);
                        if (dropTarget !== group.id) setDropTarget(group.id);
                      },
                      onDragLeave: (e) => {
                        if (e.currentTarget.contains(e.relatedTarget)) return;
                        if (dropTarget === group.id) setDropTarget(null);
                      },
                      onDrop: (e) => handleDropOnGroup(e, group.id, 'end'),
                    }, [
                      renderGroupHeader(group, items.length, groupAgg, false, group.collapsed, () => handleToggleGroup(group.id)),
                      !group.collapsed
                        ? (items.length > 0
                            ? h('div', { key: 'kids', className: 'wsg-group-children' }, items.map(it => renderWorkspaceEntry(it, false, group.id)))
                            : h('div', {
                                key: 'empty-g',
                                className: 'wsg-empty-group' + (dropTarget === group.id ? ' wsg-drop-target' : ''),
                              }, t('group.empty')))
                        : null,
                    ]);
                  }),

                  // Ungrouped workspaces
                  groupedView.ungrouped.length > 0
                    ? (hasGroups
                        ? h('div', {
                            key: '__ungrouped__',
                            className: 'wsg-group-block wsg-group-ungrouped'
                              + (prefs.ungroupedGroupCollapsed ? ' wsg-group-collapsed' : '')
                              + (dropTarget === '__ungrouped__' ? ' wsg-drop-zone' : ''),
                            onDragOver: (e) => {
                              if (!dragWsId && (!e.dataTransfer.types || !Array.from(e.dataTransfer.types).includes(DRAG_WS_TYPE))) return;
                              e.preventDefault();
                              try { e.dataTransfer.dropEffect = 'move'; } catch {}
                              if (wsDropHint !== null) setWsDropHint(null);
                              if (dropTarget !== '__ungrouped__') setDropTarget('__ungrouped__');
                            },
                            onDragLeave: (e) => {
                              if (e.currentTarget.contains(e.relatedTarget)) return;
                              if (dropTarget === '__ungrouped__') setDropTarget(null);
                            },
                            onDrop: (e) => handleDropOnGroup(e, null, 'end'),
                          }, [
                            renderGroupHeader(
                              { id: '__ungrouped__', name: t('group.ungrouped') },
                              groupedView.ungrouped.length,
                              aggregateStatus(groupedView.ungrouped.flatMap(it => it.sessions)),
                              true,
                              prefs.ungroupedGroupCollapsed,
                              () => updatePrefs(p => ({ ...p, ungroupedGroupCollapsed: !p.ungroupedGroupCollapsed })),
                            ),
                            !prefs.ungroupedGroupCollapsed
                              ? h('div', { key: 'kids', className: 'wsg-group-children' }, groupedView.ungrouped.map(it => renderWorkspaceEntry(it, false, UNGROUPED_ORDER_KEY)))
                              : null,
                          ])
                        : h('div', { key: '__flat_ws__', className: 'wsg-flat-ws-list' }, groupedView.ungrouped.map(it => renderWorkspaceEntry(it, true, UNGROUPED_ORDER_KEY))))
                    : null,

                  // Archived-only filter empty state
                  archivedFilter === 'only'
                    && groupedView.buckets.every(b => b.items.length === 0)
                    && groupedView.ungrouped.length === 0
                    && workspaces.length > 0
                    ? h('div', { key: 'only-arch-empty', className: 'wsg-empty-state' }, [
                        h('span', { key: 'm' }, t('ws.emptyArchived')),
                        h('button', {
                          key: 'vo', type: 'button', className: 'wsg-link-btn',
                          onClick: () => updatePrefs(p => ({ ...p, archivedFilter: 'default' })),
                        }, t('view.viewOthers')),
                      ])
                    : null,
                ]),

          renderPopover(),
          renderModal(),
          renderToast(),
        ]);
      }

      return WorkspaceGroupsBrowser;
    }

    return {
      inject: ['slots', 'locale', 'workspaces', 'uiWorkspace', 'sessions'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-easy-group: dictionaries');
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-plugin', 'dsh-easy-group');
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => { style.remove(); };
        }, 'dsh-easy-group: styles');

        const Browser = createBrowserComponent({
          workspacesApi: ctx.workspaces,
          uiWorkspaceApi: ctx.uiWorkspace,
          sessionsApi: ctx.sessions,
        });

        // Shadow built-in ui-workspace (priority 0) without re-declaring its 5 child slots.
        ctx.slots.inject('sidebar.workspaces', () => ctx.slots.register({
          name: 'sidebar.workspaces',
          priority: -10,
          locale: NS,
        }, Browser));
      },
    };
  },
});
