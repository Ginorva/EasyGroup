# EasyGroup (`dsh-easy-group`)

[![npm version](https://img.shields.io/npm/v/dsh-easy-group)](https://www.npmjs.com/package/dsh-easy-group)
[![Awesome DSH Plugin listed](https://img.shields.io/badge/Awesome%20DSH%20Plugin-listed-6d8cff)](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/data/plugins/Ginorva__EasyGroup.yml)
[![dshfind](https://dshfind.com/api/badge/Ginorva/EasyGroup)](https://dshfind.com/api/card/Ginorva/EasyGroup?lang=zh)

> DeepSeek Harness 轻量级侧栏工作区分组插件：可折叠分组卡片、分组/项目两级配色联动、右向级联菜单与零 Host 侵入。

[English](./README.md) | 中文 | [GitHub](https://github.com/Ginorva/EasyGroup) | [Gitee 镜像](https://gitee.com/ginorva/easy-group) | [npm](https://www.npmjs.com/package/dsh-easy-group)

![EasyGroup 效果预览](./docs/preview.svg)

## 界面预览

| 分组/项目配色联动 + 右向级联菜单（深色） | 联合搜索路径/分组/会话（浅色） |
| :---: | :---: |
| ![EasyGroup 深色主题预览](./docs/assets/workspace-groups-dark.png) | ![EasyGroup 浅色主题搜索预览](./docs/assets/workspace-groups-light.png) |

## 功能特性

- **自定义分组卡片**：新建、重命名、上移/下移、删除分组（删除分组不会删除任何工作区或会话，会自动回到「未分组」）。
- **拖拽与右向级联菜单**：将工作区拖拽到分组头、「未分组」或同组其他项目前后重排；工作区 `...` / 右键菜单中的「移动到分组」与「项目配色」均支持**向右级联展开**（不遮挡主菜单，右侧空间不足时自动左翻，按 `Escape` 逐级关闭）。
- **两级配色联动**：
  - 8 套适配深浅主题的分组配色，修改分组颜色时，分组内下属项目与会话的选中态（外边框、标题微弱底色、文件夹图标、树形连接线、活跃会话背景/左侧高亮条/悬停操作遮罩）**自动同步变色**。
  - 支持通过「项目配色」单独覆盖某几个项目的配色，未选中时也会保留淡色边框与文件夹图标提示；支持一键切回「跟随分组」或显式「默认」。
- **精简菜单 & 高频操作**：
  - 工作区主菜单精简为 6 项：`移动到分组 ›`、`项目配色 ›`、`重命名工作区`、`在文件夹显示`（macOS 为「在 Finder 中显示」，复用 `open-in-app` 打开项目所在目录）、`归档所有会话`、`删除工作区`。
  - 工作区悬停 `+` 按钮快速新建会话；会话行保留置顶/取消置顶、分叉、归档（含撤销与活跃会话停止确认）、取消归档、复制 Session ID。
  - 折叠态仍聚合提示后代运行中 / 待审批 / 待回答 / 待审阅 / 未读完成状态。
- **清爽侧栏 & 联合搜索**：隐藏「未归属会话」；支持同时搜索分组名、工作区名、**文件夹路径**、会话标题、Session ID 与历史对话内容（防抖）；视图选项提供已归档筛选（隐藏 / 全部 / 仅已归档）及一键展开/折叠全部分组。
- **零侵入本地存储**：纯前端通过 `priority: -10` 接管 `sidebar.workspaces` 单插槽，不改 DSH 源码、不禁用内置 `ui-workspace`。配置保存在当前浏览器 `localStorage`（键名 `dsh-easy-group:v1`），从旧版 `dsh-workspace-groups:v1` 切换时会自动一次性读取迁移（保留旧键不删）。

## 安装

### 从插件市场 / npm 安装

在 DeepSeek Harness **插件** 页面搜索 `dsh-easy-group`（或 `EasyGroup`）安装并启用。

### 从本地目录安装（`link:`）

1. 在 DSH profile（如 `~/.dsh/profiles/desktop/package.json`）中添加依赖：

   ```json
   "dsh-easy-group": "link:<EasyGroup 目录绝对路径>"
   ```

2. 在 `dsh.profile.bundles` 中加入 `"dsh-easy-group"`。
3. 在 profile 目录运行 `pnpm install` 后重启 DSH（后续仅修改 `client.js` 时刷新页面即可生效）。

## 兼容范围与已知取舍

- 适配 DeepSeek Harness `^0.3.0-rc.4 || >=0.4.0-alpha.1 <0.5.0-0`、Node.js `>=20`。
- 为避免与内置 `ui-workspace` 已声明的 5 个子插槽冲突，本插件不重复声明 `sidebar.workspaces.directoryFlow`、`sidebar.workspaces.session.row.action`、`sidebar.session.row.leading`、`sidebar.session.row.trailing`、`sidebar.session.row.hover`，因此通过这些子插槽注入的第三方行内装饰（例如定时任务行首时钟图标）不会显示。
- 「在文件夹显示」复用宿主已挂载的 `open-in-app` HTTP 路由（`GET open-in-app/apps`、`POST open-in-app/open`）；在 SSH 等无可用文件管理器环境下该菜单项自动置灰。
- 简化了原版悬停滚屏标题、拖拽离屏预览图等细节；对话区新建工作区选择器、右侧栏与弹窗均保持原版不变。

## 卸载与回退

在 **插件** 页面停用或卸载 `dsh-easy-group`，左侧栏会立即恢复为 DSH 内置工作区面板，原有工作区与会话数据不受影响。

## 自检

```bash
npm run check
npm test
```

## 同作者 DSH 生态插件推荐

- **[InlineAsk (`dsh-inline-ask`)](https://github.com/Ginorva/dsh-inline-ask)** — 每个会话共享一个独立侧边追问抽屉：针对代码块（支持选行范围）或划词内容追问，完全不污染主对话。
- **[MemLedger (`dsh-memledger`)](https://github.com/Ginorva/memledger)** — AST 代码骨架、符号级变更台账、Git 翻车体检、报错秒召回与契约验证（支持 DSH / Claude Code / Codex / Cursor）。

## 许可证

[MIT](./LICENSE) © 2026 Ginorva
