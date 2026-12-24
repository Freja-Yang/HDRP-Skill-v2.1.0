# 生成步骤、验收与排障（delivery-and-qa）

## 1. 生成步骤（复制即用）
1. 复制整个 starter 到交付目录：
   ```bash
   cp -R <skill>/assets/starter ./prototype
   cd ./prototype
   ```
2. 阅读 `src/prototype.config.js`、`src/App.jsx`、`src/pages/`，确定要用的模板。
3. 修改 `src/prototype.config.js`：`APP_CONFIG`（`title` / `logo` / `user` / `avatar`）、`PROTOTYPE_PAGES` 分组数组（只保留需要的页面，按业务顺序，`icon` 用文档给出的键名）、`PLACEHOLDER_NAV` 占位菜单、`DEFAULT_PAGE`。
4. 改写所选模板：标题、菜单名、表格列、二级页签与筛选项、表单字段（4 列栅格 span / 可编辑表格列 / 上传分组）、详情字段、审批节点与模拟数据；保留 `PageTabs` / `FormSection` / `AnchorNav` / `EditableTable` / `UploadGrid` / `ErrorBanner` 等封装与样式类，不改 4 层样式引入顺序。
5. 未用到的模板文件可删除（不影响构建），但不要删除 `src/components/`、`src/styles/`。
6. 运行校验并启动：
   ```bash
   npm install
   node scripts/check-design.mjs
   npm run build
   npm run dev -- --host 127.0.0.1 --port 5173
   ```

## 2. 验收清单（交付前逐项确认）
- [ ] `node scripts/check-design.mjs` 0 错误（硬编码颜色、关键 token、网络请求、图标按钮 aria-label 等）。
- [ ] `npm run build` 成功，无构建警告阻断。
- [ ] `npm run dev` 启动后浏览器打开无控制台错误；页面能切换。
- [ ] 1440×800 下：顶栏 56 青底（`#00AAA6`，primary-6）+ 品牌区 256（`Hisense` + 数字化研发平台）+ 右侧 4 个 20px 图标（间距 24）+ 站点 + 24px 头像；侧栏白底 256/收起 46，搜索框顶部 16/左右 20/高 32，首菜单距侧栏顶 56、菜单项 40、子项缩进 52、三级叶项 72、选中项 `--brand-1` 底 + 主色字 + 右侧 3px 竖条、底部条 46 且图标靠右 16；页面标签栏 32 `--gray-1` 底，当前标签白底圆角 4 + 主色 600；内容区左右 padding 32；表格表头 `#F7F8FA` 高 40、行高 40、仅横线、选择列 38 + 序号列 72、总宽 1120；主按钮 `#00AAA6`，无 Arco 默认蓝色；分页默认 20 条/页且当前页浅青底。
- [ ] 列表页：`PageTabs` 一级页签「详细信息/团队/计划」（高 55、选中主色 600 + 2px 主色底边、间距 40）；二级页签高 32 / 胶囊 24（选中 `--brand-1` 底 + `--brand-7` 600）；工具条顺序 `新增(主)/批量删除/导入/导出` + 右侧搜索 240/筛选/列设置；无 `PageHeader`；非详细信息页签空态正常。
- [ ] 编辑表单页：标题栏 min-height 52；4 列栅格（gap 16/24，≤1280 折 2、≤900 折 1）；右侧锚点宽 125 sticky；底部条高 56 吸底全宽（`取消/暂存/保存`）；可编辑表格「新增一行」；上传瓦片 88（主图角标 / hover 删除、设为主图 / 虚线上传）；校验失败横幅 + 字段红框 + 错误文案。
- [ ] 每页有可见占位横幅，业务数据为占位/示例；控制台零报错（无 React key / Arco 警告）。
- [ ] 关键交互实测：一级/二级页签切换与状态筛选联动、列表搜索/筛选浮层（关闭/重置/查询）/分页（10/20/50 条、跳页）/行选择/批量删除计数、新建弹窗校验与提交、行删除确认、表单必填与日期范围校验、错误修正后横幅消失、锚点点击与滚动高亮（含滚动到底高亮最后一项）、可编辑表格增删/行内输入、上传网格新增/删除/设为主图、暂存与保存成功回列表、详情 Tabs、审批同意/驳回（驳回原因必填）、弹窗开关、侧栏折叠与菜单搜索、页面标签切换与关闭。
- [ ] 键盘 Tab 可见焦点；图标按钮均带 aria-label（含返回上一级、编辑标题、点击上传等）。
- [ ] 页面文案与 PM 需求一致，未编造未提供的业务规则；默认假设在交付说明里列出。

## 3. 交付话术模板
```
原型已生成：<交付目录>
启动：cd <交付目录> && npm install && npm run dev
预览：http://localhost:5173

已包含页面（左侧菜单切换）：
- 项目管理：变更列表（两级页签、搜索/筛选/分页、批量删除、新建弹窗）/ 编辑变更（4 列表单、锚点导航、可编辑清单、图片上传、校验失败提示、保存/暂存）/ 变更详情（概览、关联数据、操作记录）/ 变更审批（同意/驳回弹窗，驳回需填原因）/ 弹窗与浮层
说明：业务字段与数据为评审占位内容，已在每页顶部标注；<列出采用的默认假设>。
```
如由智能体启动 dev server 并浏览器预览，可直接给出预览地址，无需让 PM 自行启动；若未启动，明确给出命令与端口。

## 4. 常见问题
| 现象 | 处理 |
|---|---|
| `npm install` 慢/失败 | 换源：`npm install --registry=https://registry.npmmirror.com`；Node 需 ≥18。 |
| 端口占用 | `npm run dev -- --port 5174` 或杀掉占用进程；交付时写清实际端口。 |
| 主按钮/表格/分页仍像 Arco 默认 | 检查 `main.jsx` 是否按顺序引入 4 个 CSS；`hd-overrides.css` 选择器是否被组件作用域阻断；页面根节点是否有 `.hd-override`（由 `AppShell` 提供）；分页高亮是否被 `arco-pagination-item-active` 覆盖。 |
| 控制台 React key 警告 | 列表数据必须有唯一 `id`；表格 `rowKey="id"`；动态列表加 key。 |
| 构建报找不到模块 | 检查 import 路径大小写与文件是否存在；不要使用未安装的图标/依赖。 |
| check-design 报硬编码颜色 | 换成 `var(--*)`；确属基础样式仅在 `tokens.css` / `arco-theme.css` / `hd-overrides.css` 中定义。 |
| 页面内容溢出/横向滚动 | 检查固定宽度；表格使用 `.hd-table-card` + `.hd-table-scroll` / `scroll={{ x }}`；筛选 Popover 面板 440 宽已被 `.arco-popover { max-width: none }` 放开；弹窗宽度不超过 936。 |
| 修改后页面空白 | 查看浏览器控制台；确认 `prototype.config.js` 中 `component` 已导入且 `key` 唯一。 |
| 列表页顶部仍是旧版 PageHeader / 工具条「新建」在右 | 典型表格页用 `PageTabs` 两级页签替代 `PageHeader`；工具条左侧顺序 `新增(主) / 批量删除 / 导入 / 导出`。 |
| 编辑表单像普通 2 列卡片，没有右侧锚点/吸底条 | 检查是否用了 `hd-form-grid--4`、`FormSection`、`AnchorNav`，以及 `FormPage` 是否包在 `.hd-form-layout` 中；`.hd-main` 直接子元素需 `flex: 0 0 auto`（已在 templates 样式内置），否则吸底条会被压扁。 |
| 表单吸底条底部留出 32px 空白或压住内容 | 吸底条使用 `bottom: calc(-1 * var(--space-8))` 抵消内容区底部内边距；长表单底部需保留吸底条布局占位（模板已处理）。 |
| 锚点点击后高亮项不对 | 滚动监听阈值 120，且滚动到底时强制激活最后一项（模板已处理）；新增/改名锚点时同步更新 `ANCHORS` 与 `FormSection id`。 |
| 筛选浮层宽度被截断 | `.arco-popover { max-width: none }` 已放开；面板 `.hd-filter-panel` 宽 440。 |
| 页面标签样式像旧版浅青底+下划线 | 当前规范为 `--gray-1` 条 + 白底圆角 4 主色字 600（无底边线）；检查是否按顺序引入 `hd-overrides.css` 且 class 为 `.hd-page-tab--active`。 |

## 5. 边界提醒
- 不接真实接口、不做登录鉴权与路由；不写后端代码。
- 不引入新依赖（除模板已有的 React/Vite/Arco）；需要图表/富文本时先用占位卡片与说明，不临时装库。
- 不复制外部未审计的组件规范；本 Skill 文档与 starter 即唯一规范来源。
