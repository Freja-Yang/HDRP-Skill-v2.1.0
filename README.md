# HDRP 原型设计 Skill（hdrp-prototype v2.1）

让产品经理在 Qoder 智能体里用自然语言描述需求，调用 `hdrp-prototype` Skill 后直接得到**可运行、符合数字化研发平台（HDRP / Pangea）设计规范与典型页面结构**的 PC 端评审原型。

- 规范来源：
  - Figma《数字化研发平台典型页面》[数字化研发平台典型页面](https://www.figma.com/design/eK4xHSGh9Wotso2P8eiizt)：表格+两级 tab `1:733`、编辑/新增表单 `1:9825`（含 1:14302 全量可编辑表格、1:3527 长表单、38:14532/38:14890 变体、38:43314 彩色分组标签、38:43546 校验失败横幅）；`1:2580 弹窗页 / 1:11094 详情页 / 1:22857 审批页面` 画板为空，沿用旧版结构。
  - Figma [Pangea Design PC Components](https://www.figma.com/design/QglmXSJyXL1UWNzkF34YKl)：Variables（primary 1/3/5/6/7、gray/fill/border/text、语义色、PingFang SC 12/14/16 三档字号；Button 页 `115962:128337`）。
- 产出形态：React 18 + Vite 5 + Arco Design 的本地原型工程，模拟数据、零网络请求、`npm run dev` 直接评审。
- 适用范围：PC 端管理后台的列表页、表单页、详情页、审批页、弹窗/浮层；不用于营销页、移动端、真实接口开发。

## 已安装位置

Skill 已安装到 Qoder 技能目录，重启或刷新智能体后即可在对话中自动触发（也可输入 `/hdrp-prototype`）：

```
~/.qoder/skills/hdrp-prototype/
├── SKILL.md                 # 主流程、10 条硬约束、目录地图
├── references/
│   ├── design-rules.md      # 令牌、硬约束、与 Figma 对齐的取舍、Arco 集成顺序
│   ├── components.md        # AppShell 与组件规格、封装用法（含 PageTabs / FormSection / AnchorNav / EditableTable / UploadGrid / ErrorBanner）
│   ├── page-patterns.md     # 5 类典型页面骨架与默认交互
│   ├── brief-to-prototype.md# 需求拆解、默认假设、占位规范
│   └── delivery-and-qa.md   # 启动、验收、排障、交付话术
└── assets/
    ├── tokens.source.css    # Figma Variables 令牌快照（只读比对）
    └── starter/             # 复制即用的原型工程（含 5 个页面模板与校验脚本）
```

本仓库 `hdrp-prototype/` 为同源规范版本；`_archive/hdrp-prototype-v0.1/` 为更早备份；`hdrp-prototype-v2.1.0.zip` 为可分发包（`hdrp-prototype-v2.0.0.zip` 保留为上一版存档）。

## v2.1 典型页面对齐要点（按 Figma 原值）

- **App Shell**：顶栏 56 青底 + 左侧 256 品牌区（`Hisense` 白色文字 Logo + 平台名「数字化研发平台」）+ 右侧 4 个 20px 图标（间距 24）/「站点∨」/ 24px 头像与用户名（右内边距 20）；侧栏白底 256，搜索框顶部 16 / 左右 20 / 高 32，菜单项 40（左 20、图标 16 间距 16、子项缩进 52、三级叶项 72），选中子项浅青底 + 主色字 + 3px 右侧竖条，底部 46 收起条且图标靠右；页面标签栏 32 改为 `--gray-1` 底 + 当前标签白底圆角 4 + 主色 600（无底边线）；内容区 padding `16px 32px 32px`，1440 下内容宽 1120。
- **列表页（1:733）**：`PlaceholderBanner` → `PageTabs`（上下文标题「变更管理（占位）」+ 返回/编辑图标；一级下划线页签 高 55 / 间距 40 / 选中主色 600 + 2px 主色底边；二级浅青胶囊页签 高 32 / 胶囊 24，与状态筛选联动）→ `Toolbar`（左：新增（主）/ 批量删除（计数、未选禁用）/ 导入 / 导出；右：搜索 240 / 筛选 / 列设置）→ 表格（选择列 38 + 序号列 72 + 编号 114 / 分类 / 状态 / 负责人 / 更新时间 / 操作，宽 1120）→ 分页行（默认 **20** 条/页，10/20/50，浅底当前页，共 N 条 + 前往跳页）；不再使用 PageHeader。
- **编辑表单（1:9825）**：标题栏 52 → 校验失败横幅「校验失败，请修改后重新校验」→ 无卡片 4 列平铺区块（基本信息 / 变更计划 / 功能清单 / 附件图库，gap 16/24，标签 12/20 且 `*` 在标签前，区块间距 32）+ 右侧 125px 吸顶锚点导航 → 可编辑表格（`EditableTable` +「新增一行」）+ 88px 上传瓦片网格（`UploadGrid`：主图角标 / hover 删除·设为主图 / 虚线上传）→ 56px 全宽吸底条（取消 / 暂存 / 保存）；必填与日期范围校验，错误字段红框 + 文案，修正后横幅自动消失。
- **保留模板**：详情、审批、弹窗/浮层沿用 v2.0 结构（新 Figma 文件中对应画板为空），继续使用同一套令牌与 Shell。
- **占位菜单**：`PLACEHOLDER_NAV` 支持三级嵌套，默认含 首页 / NCD管理（N库-用户需求管理、N库-系统需求管理 及各自视图）/ 需求管理 / 评审管理 / 系统管理。

## 怎么用（产品经理）

直接对智能体说需求即可，例如：

- 「用 hdrp-prototype 做一个变更管理列表页，带两级页签、搜索筛选、新建弹窗，点编辑进编辑表单。」
- 「做一个采购申请原型：列表 + 4 列编辑表单（含可编辑清单和图片上传）+ 审批页，审批页要能同意和驳回。」
- 「设计一个供应商管理的评审原型，包含供应商列表（每页 20 条）和新建供应商弹窗。」

Skill 会按五步执行：**判页面类型 → 复制 starter 搭骨架并注册页面 → 按模板与组件规范填充 → 运行 `node scripts/check-design.mjs` 与 `npm run build` 并实测 → 交付工程路径、启动方式与页面清单。**

默认约定：业务语义缺失时用带「占位」字样的模拟内容，页面顶部展示占位横幅；不编造真实业务规则；只问最多一次、最多 3 个阻塞问题。

## 自己运行 starter

```bash
cp -R ~/.qoder/skills/hdrp-prototype/assets/starter ./prototype
cd prototype
npm install            # 官方源慢可加 --registry=https://registry.npmmirror.com
node scripts/check-design.mjs   # 设计规范校验，必须 0 错误
npm run build          # 必须通过
npm run dev            # 打开 http://localhost:5173
```

Starter 内置 5 个可交互页面模板（「项目管理」分组下）：变更列表（24 条数据，默认每页 20 条）、编辑变更（4 列表单）、变更详情、变更审批、弹窗与浮层。

## 规范落地方式

- **文档**：`references/design-rules.md` 定义令牌与 10 条硬约束；`components.md` 给出 AppShell、PageTabs、Toolbar、Table、表单 4 列栅格、AnchorNav、EditableTable、UploadGrid、ErrorBanner、Modal 等规格；`page-patterns.md` 给出 5 类页面骨架。
- **代码**：`assets/starter/src/styles/` 提供令牌、Arco 主题与外层覆盖（按 tokens → arco-theme → hd-overrides → patterns 引入）；`components/` 提供 AppShell、PageTabs、FormSection、AnchorNav、EditableTable、UploadGrid、ErrorBanner、PageHeader、PlaceholderBanner、Toolbar、TableCard、SectionCard、StatusTag、FormModal 封装；`pages/` 提供 5 个模板。
- **自动校验**：`scripts/check-design.mjs`（Node 原生、无依赖）扫描源码中的硬编码色值、旧版色值回流、非 12/14/16 字号、关键令牌值、壳体/配置结构契约、典型页面组件存在性与使用关系、图标按钮 aria-label、网络请求与占位横幅，并用非 0 退出拦截违规。

## 本仓库验证记录（v2.1.0）

- `node scripts/check-design.mjs`：27 个源文件，0 错误，0 警告。
- `npm run build`：通过（Vite 5.4.21，生产构建）。
- 浏览器实测（1440×800，生产构建，Playwright + Chrome，控制台 0 报错 / 0 警告）：
  - Shell：顶栏 `rgb(0,170,166)` 高 56；品牌区 256（Logo x20 w108、平台名 x144 16/24 600）；右侧 4 图标 20×20 间距 24、站点高 22、头像 24；侧栏 256、搜索框 y72 h32、首菜单 y112 h40、底部条 y754 h46、收起图标 24 靠右；页面标签栏高 32、`rgb(247,248,250)` 底、当前标签白底 80×24 主色 600；内容区 x256 y88 w1184，内容宽 1120。
  - 列表页：两级页签（标题 16/24 600；一级页签高 55 主色 600；二级胶囊 y215 h24 `rgb(232,255,251)` 底 `rgb(0,144,147)` 字）；工具条 y260 h32；表格卡片 x288 y308 w1120、表头高 40；分页行 y736 h32、默认「20 条/页」；主按钮 `rgb(0,170,166)`。
  - 编辑表单：标题栏 h52；4 列栅格 w971；区块 4 个（基本信息 / 变更计划 / 功能清单 / 附件图库）；右侧锚点 x1283 w125；底部条 x256 y744 w1184 **h56**；上传瓦片 88×88、主图角标；校验失败横幅 + 1 个字段红框 + 错误文案。
  - 交互：一级页签切换占位态、二级页签筛选（待处理 7 行）并回第 1 页、筛选浮层选择「设计变更」→ 查询 7 行 / 重置 20 行、分页 10 条/页与第 2 页、行选择 + 批量删除计数（1）、新建弹窗必填校验与提交插入首行、单条/批量删除、表单必填校验与修正后横幅消失、锚点点击与滚动高亮（含滚动到底高亮「附件图库」）、可编辑表格 3→4 行、上传瓦片新增/设为主图（索引 1）/删除、暂存与保存成功返回列表、页面标签与侧栏菜单切换均正常。
- 冷启动测试（v2.1.0，从已安装的 `~/.qoder/skills/hdrp-prototype/assets/starter` 复制）：按「供应商管理原型：供应商列表 + 4 列编辑表单」新建工程 → 改 `prototype.config.js`（供应商管理 / 供应商列表 / 编辑供应商，仅注册 2 页）并将页面业务词替换为「供应商」→ checker 0 错误（27 源文件）、build 通过；浏览器实测菜单「供应商管理 → 供应商列表 / 编辑供应商」、列表标题「供应商管理（占位）」、20 行数据、默认 `20 条/页`、二级页签「全部供应商 / 待处理 / 审批中 / 已通过 / 已驳回」、工具条「新增 / 批量删除 / 导入 / 导出」；编辑表单 4 区块（基本信息 / 供应商计划 / 功能清单 / 附件图库）、4 个锚点、吸底条高 56 且贴底 800，控制台 0 报错。
