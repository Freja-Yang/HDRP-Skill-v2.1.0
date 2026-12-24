---
name: hdrp-prototype
description: 为「数字化研发平台（HDRP / 原 Pangea）」生成 PC 端管理后台评审原型。产品经理提出画原型、做页面原型、设计管理后台页面（列表页、表单页、详情页、审批页、弹窗/浮层）时使用。基于 HDRP 设计令牌与 Arco Design React 组件，产出可 npm run dev 运行的 React + Vite 工程和符合规范的页面。设计规范对齐 Figma 文件《Pangea Design PC Components》（primary-6 #00AAA6、顶栏青底、白底侧栏、两级页签、4 列编辑表单）与《数字化研发平台典型页面》（表格+两级 tab 1:733、编辑表单 1:9825）。业务语义缺失时用带「占位」标注的模拟内容。不用于营销页、移动端 App、真实接口开发。
version: 2.1.0
---

# HDRP 原型设计 Skill

把产品经理的一句话需求，变成**可运行、可评审、符合 HDRP 设计规范与典型页面结构**的 PC 端原型。

## 适用与边界

**做**：
- 数字化研发平台（HDRP / Pangea）PC 端管理后台原型：列表页、表单页、详情页、审批页、弹窗/浮层。
- 交付 React 18 + Vite 5 + Arco Design + JavaScript 的本地评审工程，模拟数据、零网络请求。

**不做**：
- 不对接真实接口、不实现权限/后端逻辑、不引入路由库或全局状态库。
- 不生成暗色主题、移动端页面、营销落地页。
- 不编造业务规则、审批流、权限矩阵；资料没给的业务语义一律占位并可见标注。

## 开始前必读（按需，不要全量重复读）

| 你要做的事 | 先读 |
|---|---|
| 判断页面类型、页面应有哪些区块 | `references/page-patterns.md` |
| 拆解 PM 需求、默认假设、占位与模拟数据 | `references/brief-to-prototype.md` |
| 选组件、写样式、查尺寸/颜色/状态 | `references/components.md` + `references/design-rules.md` |
| 启动、验收、排障、交付 | `references/delivery-and-qa.md` |

## 工作流（五步）

### 第 1 步：判页面类型与范围
- 把 PM 需求映射到 5 类模板：`ListPage` / `FormPage` / `DetailPage` / `ApprovalPage` / `OverlayPage`。多页面需求就注册多个。
- 只问**阻塞性**问题，最多一次、最多 3 个：页面类型仍无法判断、必须出现的核心对象/字段完全没给、明确要求真实字段。
- 其余直接按 `brief-to-prototype.md` 的默认假设推进：平台名「数字化研发平台」、Logo「Hisense」、用户「评审用户」（头像「用」）、示例数据沿用 starter，占位可见标注。

### 第 2 步：搭骨架
- 复制 `assets/starter/` 到交付目录（例如 `prototype/`），这是完整可运行工程；不要从零写 Shell。
- 在 `src/prototype.config.js` 注册页面：`PROTOTYPE_PAGES` 为分组数组（`{ key, label, icon, children: [{ key, label, icon, component }] }`），`DEFAULT_PAGE` 指定默认页；`App.jsx` 会按配置渲染分组菜单、页面标签栏与页面切换。`PLACEHOLDER_NAV` 支持三级嵌套（用于 NCD 管理等占位菜单）。
- 每个页面只保留必要区块；模板中没有的区块按 `components.md` 组合，不新造样式体系。

### 第 3 步：按模板与组件规范填充
- 列表页用 `PlaceholderBanner` → `PageTabs`（上下文标题 + 一级页签 + 二级浅青页签）→ `Toolbar` → `TableCard` → 分页行，默认每页 20 条；不额外加 `PageHeader`（典型表格页无页头）。
- 表单页用 `PlaceholderBanner` → 标题栏 → 错误横幅（校验失败时）→ 4 列平铺 `FormSection`（基本信息 / 变更计划 / 功能清单 / 附件图库）+ 右侧 `AnchorNav` → 吸底 56px 操作条；可编辑表格用 `EditableTable`，上传区用 `UploadGrid`，字段错误用 `ErrorBanner`。
- 业务文案、字段、状态用 PM 给的内容；未给的内容用「占位」字样 + 示例数据，页面顶部保留占位横幅。
- 交互必须真实可用：两级页签/筛选/分页/弹窗/校验/提交 toast/锚点滚动/可编辑行/上传网格，纯前端模拟。
- 所有颜色、字号、圆角、间距只用 token 与封装类；不写死 hex/rgb，不用 Arco 默认蓝色主按钮。

### 第 4 步：自动校验 + 实测
```bash
cd <交付目录>
npm install            # 首次；官方源慢可加 --registry=https://registry.npmmirror.com
node scripts/check-design.mjs   # 必须 0 错误
npm run build                   # 必须通过
npm run dev                     # 浏览器实测：http://localhost:5173
```
- 逐页在 1440×800 下检查：Shell、两级页签、表格行高、表单 4 列栅格与锚点、按钮/标签/分页/弹窗、交互、控制台无报错。
- `check-design.mjs` 报错必须修到通过，不得靠改脚本绕过。

### 第 5 步：交付
回复 PM 时给出：
1. 生成的原型工程路径 + 启动命令（`npm install && npm run dev`）与地址 `http://localhost:5173`。
2. 页面清单（侧栏切换）与每页可点的关键交互。
3. 哪些内容为占位（横幅/字段），以及后续替换方式。
4. 如浏览器已由你启动，直接说明预览地址；不要把内部规范编号、脚本输出整段贴给 PM。

## 十条硬约束（生成代码必须遵守）

1. **禁写死色值**：业务代码只用 `var(--*)` 或 token 派生；仅 `tokens.css`、`arco-theme.css`、`hd-overrides.css` 可写 hex/rgb。JS 内联样式也用 `var(--*)`。
2. **主按钮与顶栏**：实心主按钮、顶栏一律 `--color-primary-fill` / `--shell-header-bg`（均指向 `--brand-6` #00AAA6，Figma primary-6 原值），白字；hover `--brand-5` #22BBB3、active `--brand-7` #009093。不再自行压深主色。
3. **字号只 3 档**：12/20（`--font-caption`）、14/22（`--font-body`）、16/24（`--font-title`），用 `--font-*` / `--leading-*`，不自造 10/13/15/18/20px。数字用 `.hd-num`（Nunito Sans 600）。
4. **圆角只 4 档**：2 / 4 / 8 / 999（`--radius-xs/sm/md/full`）。
5. **间距 4 的倍数**（`--space-1/2/3/4/5/6/8` = 4/8/12/16/20/24/32）；顶栏右内边距 20、侧栏搜索左右 20 用 `--space-5`。
6. **App Shell**：顶栏 56 青底（品牌区 256：Logo「Hisense」+ 平台名「数字化研发平台」；右侧 4 个 20px 图标间距 24 +「站点∨」+ 24px 头像与用户，右内边距 20）+ 侧栏白底 256（搜索框顶部留 16、左右 20、高 32，14/22；菜单项 40、左内边距 20、图标 16 间距 16、子项缩进 52、深度 2 叶项缩进 72；选中子项 `--brand-1` 底 + 主色字 + 3px 右侧竖条；底部 46 收起条、24px 图标靠右 16）+ 页面标签栏 32（`--gray-1` 底、左右 16、选中间距 4；当前标签白底圆角 4、主色 600，无底边线；多于 1 个标签可关闭）+ 内容区白底自适应，padding 16px 32px 32px，块间距 16。
7. **表格**：行高 40、表头高 40 且底色 `--table-header-bg`（#F7F8FA）、单元格左右 16、仅横线分隔、无竖线；列表页含选择列 38 + `序号` 列 72（01、02…）；选中行 `--brand-1` 底；内容区左右 32，1440 下表格宽 1120。
8. **正文 14/22**（`--font-body` / `--leading-body`），色 `--color-text-regular`（#4E5969）；辅助文字 `--color-text-secondary`（#86909C，12/20）；字段标签 12/20，必填红色 `*` 在标签前。
9. **焦点可见**：`outline: var(--focus-ring); outline-offset: var(--focus-offset)`（2px + 2px）；输入框聚焦保留 `--focus-shadow`。
10. **典型页面结构**：列表页两级页签（一级下划线页签高 55 字重 600 主色 + 2px 主色底边；二级浅青胶囊高 24、`--brand-1` 底、`--brand-7` 600）；编辑表单为无卡片 4 列栅格（gap 16/24）平铺区块（16/24 标题、区块间距 32）+ 右侧 125px 锚点导航 + 56px 吸底操作条，可编辑表格「新增一行」、88px 上传瓦片（主图角标 / hover 删除 / 设为主图）、校验失败红色横幅「校验失败，请修改后重新校验」。

## 目录地图

```
hdrp-prototype/
├── SKILL.md
├── references/
│   ├── design-rules.md          # 令牌表、硬约束、修正值
│   ├── components.md            # 组件规格与封装用法
│   ├── page-patterns.md         # 5 类典型页面骨架
│   ├── brief-to-prototype.md    # 需求拆解、默认值、占位规范
│   └── delivery-and-qa.md       # 启动、验收、排障
└── assets/
    ├── tokens.source.css        # Figma Variables 令牌快照（只读比对）
    └── starter/                 # 复制即用的原型工程
        ├── scripts/check-design.mjs
        └── src/
            ├── App.jsx / main.jsx / prototype.config.js
            ├── styles/          # tokens / arco-theme / hd-overrides / patterns（按此顺序引入）
            ├── components/      # AppShell、PageTabs、FormSection、AnchorNav、EditableTable、UploadGrid、ErrorBanner 等
            ├── pages/           # 5 个典型页面模板（编辑表单 / 两级 tab 列表 / 详情 / 审批 / 浮层）
            └── data/mock.js     # 占位模拟数据（24 条，默认每页 20 条）
```

## 常见错误（不要犯）

- ❌ 自己写一套按钮/表格 CSS 而不用封装与 token → ✅ 复用 `components.md` 的组件与 `hd-overrides.css`。
- ❌ 把 Arco 默认蓝色/默认行高/实心分页直接展示 → ✅ 必须按顺序引入 `tokens.css`、`arco-theme.css`、`hd-overrides.css`、`patterns.css`；分页选中为 `--brand-1` 浅底 + 主色字。
- ❌ 列表页仍按旧版加 `PageHeader`、工具条仍把「新建」放最右、每页仍默认 10 条 → ✅ 典型表格页 = `PageTabs` 两级页签 + 工具条顺序「新增（主按钮）/ 批量删除 / 导入 / 导出」，默认每页 20 条，工具条在页签下方、表格上方。
- ❌ 表单仍用 2 列卡片分组、没有锚点/吸底条/上传瓦片 → ✅ 编辑表单 = 4 列平铺 `FormSection` + `AnchorNav` 125 + 56px 吸底条 + `EditableTable` + `UploadGrid` + `ErrorBanner`。
- ❌ 用 10/13/15/18/20px、紫色、自定义渐变、旧版 #00827F 深青 → ✅ 只用规范色与 12/14/16 三档字号。
- ❌ 假数据被当成真实业务规则，没标「占位」 → ✅ 横幅 + 注释 + 字段带「占位/示例」。
- ❌ 只给静态截图或不可运行 HTML → ✅ 交付可 `npm run dev` 的 React 工程并实测。
