# 组件规格与用法

所有封装位于 `assets/starter/src/components/`，样式在 `src/styles/hd-overrides.css` 与 `patterns.css`。生成页面时**先复用封装**，不要另起 CSS 体系。

## AppShell / 布局（对齐 Figma 1:733）
- `App.jsx` 读取 `src/prototype.config.js` 的 `APP_CONFIG`、`PROTOTYPE_PAGES`、`DEFAULT_PAGE`、`PLACEHOLDER_NAV`，渲染 `AppShell`。
- **APP_CONFIG**：`{ title: '数字化研发平台', logo: 'Hisense', user: '评审用户', avatar: '用' }`。没有 `searchPlaceholder`；全局搜索是顶栏图标占位。
- **PROTOTYPE_PAGES**：分组数组。示例（starter 默认）：
  ```js
  export const PROTOTYPE_PAGES = [
    { key: 'group-project', label: '项目管理', icon: 'project', children: [
      { key: 'list', label: '变更列表', icon: 'list', component: ListPage },
      { key: 'form', label: '编辑变更', icon: 'form', component: FormPage },
      { key: 'detail', label: '变更详情', icon: 'detail', component: DetailPage },
      { key: 'approval', label: '变更审批', icon: 'approval', component: ApprovalPage },
      { key: 'overlay', label: '弹窗与浮层', icon: 'overlay', component: OverlayPage },
    ] },
  ]
  export const DEFAULT_PAGE = 'list'
  ```
  `icon` 可用键：`home`、`dashboard`、`project`、`list`、`form`、`detail`、`approval`、`overlay`、`settings`（映射到 Arco 图标）。`AppShell` 只显示第一层菜单项图标。
- **PLACEHOLDER_NAV**：可为字符串或对象（`{ label, icon, children }`），子项可继续嵌套（`children`），最多三级；点击叶子仅提示「原型未实现该页面」。starter 默认：首页（home）、NCD管理（dashboard，children：`N库-用户需求管理` → N库用户视图 / N库需求视图，`N库-系统需求管理` → N库系统视图 / N库系统需求视图）、需求管理（list，children：需求列表 / 需求评审）、评审管理（approval，children：评审任务 / 评审记录）、系统管理（settings）。渲染顺序为「首页占位 → 已注册页面组 → 其余占位」。
- **顶栏 56**：整条青底（`--shell-header-bg` = primary-6）；左侧品牌区宽 256，含 Logo 区 108×32（x20，`Hisense` 16/600 白字）+ 平台名（16/24 600 白字，x144）；右侧依次为 4 个 20×20 图标按钮（搜索/通知/帮助/设置，间距 24）+「站点」+ 12px 向下箭头（高 22，组左间距 24）+ 头像 24（白底主色字 12/600）+ 用户名 14/22（与头像间距 12，组左间距 24）；整组右内边距 20。禁止在顶栏放搜索输入框。
- **侧栏白底 256 / 收起 46**：顶部搜索区 padding `16px 20px 0`，搜索框高 32（宽 216，`--gray-1` 底，左侧 12px 放大镜 + 输入 14/22，placeholder「输入关键词搜索」，输入即过滤菜单，匹配后自动展开分组）；菜单区紧接搜索区（间距 8，即首项顶距侧栏顶 56）；菜单项 40 高、左右内边距 20、图标 16（`margin-right: 16px`）+ 文字 14/22；一级分组（含已注册页面）展开后子项缩进 52（`20 + 16 + 16`），三级叶项缩进 72 且不显示图标；选中子项 `--brand-1` 底 + `--color-primary-text` 字 + 600 字重 + 右侧 3px `--brand-6` 竖条；父分组在子项选中时保持深色文字；底部 46px 收起/展开条，24×24 图标按钮靠右 16（带 `aria-label="收起侧边栏" / "展开侧边栏"`）。收起态只显示图标，不显示搜索框与竖条。
- **页面标签栏 32**：整条 `--gray-1` 底、左右 16、标签间距 4、纵向居中；含「首页」+ 已访问页面标签；标签高 24、左右 12、圆角 4；当前标签白底 + 主色字 600（无底部下划线）；标签多于 1 个时显示 14px 关闭图标（`aria-label="关闭 xx"`）；关闭当前页会切到相邻页，至少保留 1 个标签。
- **内容区**：背景 `--color-surface`（白），`padding: var(--shell-content-padding-y) var(--shell-content-padding-x) var(--space-8)`（16px 32px 32px），纵向 gap `16px`，`flex:1; min-width:0; overflow-y:auto`；`width: 1184px`（1440 视口下 `256 + 32 + 1120 + 32`），内部表格/表单内容宽 1120。直接子元素 `flex: 0 0 auto`，防止长表单压缩吸底条。不写死固定宽度。
- 页面切换用 React state（`App.jsx` 持有 `activeKey` 与 `visited`），不做 URL 路由。

## PageTabs（两级页签，替代列表页 PageHeader）
- 用于表格列表页顶部，props：`title`、`onBack`、`onEdit`、`tabs`、`activeTab`、`onChange`、`subTabs`、`activeSubTab`、`onChangeSub`。`tabs`/`subTabs` 格式 `{ key, label }`；二级页签 key 为 `''` 时表示「全部」。
- 结构：
  - `.hd-context-tabs__top`（min-height 55）：左侧 `.hd-context-tabs__context`（宽 265，含返回图标按钮 20、标题 `h1` 16/24 600、标题后编辑图标按钮 20；图标按钮带 `aria-label="返回上一级" / "编辑标题"`）；右侧 `.hd-context-tabs__primary`（gap 40）一级页签。
  - `.hd-context-tab`：高 55、14/22、默认 `--color-text-regular`、hover 主色；选中 `--color-primary-text` + 600 + 2px `--brand-6` 底边（下划线）。
  - `.hd-context-tabs__sub`：高 32、gap 4、上边距 0；`.hd-sub-tab` 高 24、左右 12、圆角 4、14/22；选中 `--brand-1` 底 + `--brand-7` 字 + 600（浅青胶囊，非下划线）。
- 典型用法：一级页签「详细信息 / 团队 / 计划」，二级页签「全部变更 / 待处理 / 审批中 / 已通过 / 已驳回」并与状态筛选联动；非「详细信息」一级页签展示 `.hd-tab-placeholder` 空态。

## PageHeader（仍用于详情/审批/浮层页）
- 结构：左侧可选返回链接（12/20 secondary，hover 主色）+ 标题行（16/24 semibold，`--font-title`）与副标题（12/20 secondary）；右侧操作区，gap 8。`<PageHeader title subtitle extra onBack />`。
- 主按钮最多 1 个（页面唯一主操作），其余用默认/描边按钮；危险操作仅用于确认后的破坏性动作。
- 列表页（典型表格页）不使用 `PageHeader`，改用 `PageTabs`；详情/审批/浮层模板保持原样。

## PlaceholderBanner
- 必放在页面内容顶部（模板为内容区第一项）。默认文案：「本页面为评审原型，页面中的业务字段与数据均为占位内容」。
- 可按页面改写，但必须保留「评审原型」「占位」字样。样式 `.hd-placeholder-banner`（12/20、`--warning-bg` 底、`--warning-text-on-subtle` 字、虚线边框）。

## Toolbar
- 位于两级页签与表格之间：`.hd-toolbar`（`min-height: 32`，gap 12，自动换行），用 `.hd-toolbar__left` 放主操作，`.hd-toolbar__right` 放搜索/筛选/设置（`margin-left: auto`）。
- 列表页标准排布：左侧按顺序 `新增`（唯一主按钮 + IconPlus）、`批量删除`（默认按钮 + IconDelete，未选行时禁用，标签 `批量删除（N）`）、`导入`（IconUpload）、`导出`（IconExport）；右侧搜索 `Input` 宽 240、`suffix={<IconSearch />}`、`aria-label` + placeholder「请输入变更名称/编号搜索」；`筛选` 按钮（IconFilter；有生效筛选或浮层打开时 `type="outline"`）弹出 Popover；列设置齿轮按钮 `.hd-icon-btn hd-icon-btn--bordered`（`aria-label="列设置"`）。
- **筛选浮层**：`Popover trigger="click" position="br" popupVisible/onVisibleChange`，内容 `.hd-filter-panel`（宽 440）：`.hd-filter-grid` 两列、`.hd-filter-field` 行内 label（12/20）+ 控件；`.hd-filter-actions` 右对齐 `关闭`（文本/默认）、`重置`（默认）、`查询`（主按钮）。打开时同步草稿值，点「查询」才应用，点「重置」清空草稿与已应用条件。

## Button
- `type="primary"`：品牌实心 `--color-primary-fill`（#00AAA6）白字，hover `--color-primary-fill-hover`（#22BBB3），active `--color-primary-fill-active`（#009093）；`status="danger"` 实心用 `--danger`。默认 `Button`：白底 + `--color-border` 描边，hover `--gray-1`。
- 高度：大 36（`--control-h-lg`）/ 中 32（默认）/ 小 28 / 迷你 24；行内操作用文字链接 `.hd-text-link`（主色 #00AAA6，hover primary-7 下划线），删除用 `.hd-text-link--danger`（`--danger`）。
- 禁用态：`--color-fill-strong` 底 + `--color-text-disabled` 字；不让禁用控件承担说明职责。
- 表格操作列用文字链接（详情 / 编辑 / 删除），删除弹确认框。

## 表单控件
- 使用 Arco `Form` + `Input` / `Select` / `DatePicker` / `Radio` / `TextArea`；字段标签在上方（`.hd-field-label`，12/20，色 `--color-text-regular`），必填在标签前加红色 `* `（`.hd-required`，`--danger`）；标签用 `htmlFor` 关联控件 `id`。
- 控件统一 32 高、圆角 4、边框 `--color-border`，聚焦主色边框 + `--focus-shadow`；错误态 `.hd-field-control--error` 使输入框/选择器/日期选择器/文本域边框变 `--danger`，下方 `.hd-field-error` 12/20 `--danger`。
- 字段容器 `.hd-field`：默认占 1 列；`.hd-field--span-2` 占 2 列；`.hd-field--full` 占整行。栅格：
  - **编辑表单（典型页 1:9825）**：4 列 `.hd-form-grid.hd-form-grid--4`，列/行间距 16/24；≤1280 变 2 列、≤900 变 1 列且 span 复位。
  - **弹窗/简单表单**：`.hd-form-grid` 2 列，`.hd-form-grid__full` 占整行；600 宽弹窗用 1 列，760 可 1–2 列，900+ 用 2 列。
- **编辑表单结构（FormPage 模板）**：
  - 标题栏 `.hd-form-titlebar`（min-height 52，标题 16/24 600）。
  - 布局 `.hd-form-layout`：`grid-template-columns: minmax(0,1fr) var(--form-anchor-width)`，gap 24；右栏 `AnchorNav` 125。≤1100 隐藏锚点并变单列。
  - 区块 `FormSection`：`<FormSection id title subtitle>` → `.hd-form-section` 无卡片边框，flex 纵向 gap 16，区块间由 `.hd-form-content` 的 gap 32 分隔；标题 16/24 600；`scroll-margin-top: 16px`。
  - 校验失败横幅 `ErrorBanner`：`role="alert"`，浅红底 `--danger-bg`、`--danger-text`、圆形 ! 图标，主文案「校验失败，请修改后重新校验」，可带括号明细「请检查 N 项必填内容」；出现时滚回顶部。
  - 吸底操作条 `.hd-form-footer`：`position: sticky; bottom: -32px`（抵消内容区底部内边距，吸附到视口底部）、全宽负边距、高 `--page-footer-height` 56、上边框 1px、左右 padding 32、左提示文字（12/20 secondary，如「有未保存的修改 / 尚未修改」）、右操作 `取消`（默认）+ `暂存`（默认）+ `保存`（主按钮），gap 8。≤900 右对齐并隐藏提示。
  - 保存校验失败：显示横幅 + 字段错误 + `Message.warning`；成功：`Message.success` 并 `onNavigate('list')`；暂存：`Message.success('草稿已暂存（占位）')` 并清除脏标记。
- 弹窗内表单提交前校验；关闭后重置状态；成功后 `Message.success` 并更新列表/状态（纯前端）。

## AnchorNav（表单锚点导航）
- `<AnchorNav items={[{ id, label }]} activeId onSelect />`；渲染 `<nav class="hd-anchor-nav" aria-label="表单锚点导航">`，宽 125，`position: sticky; top: 0`，项间距 4，项为按钮 `.hd-anchor-nav__item`（12/20 secondary，hover 主色；选中 `.hd-anchor-nav__item--active` 深色 600 + `aria-current`）。点击 `onSelect(id)` 平滑滚动到 `#id`。
- `FormPage` 监听 `#main-content` 滚动计算当前锚点：区块顶部进入阈值 120 内即激活；滚动到底部时激活最后一项（避免截断导致最后区块无法高亮）。

## EditableTable（表单内可编辑表格）
- props：`columns`、`data`、`onAdd`、`addLabel='新增一行'`、`pagination=false`、`rowKey='id'`、`scroll`。结构 `.hd-editable-table`（flex 纵向 gap 12）→ `TableCard` + Arco `Table`（`border={false} borderCell={false}`）→ 可选添加按钮 `.hd-editable-table__add`（默认按钮 + IconPlus +「新增一行」）。
- 单元格内 `Input` / `Select` 宽 100%；操作列用文字链接「删除」（`.hd-text-link--danger` 或主色）。列宽参考：一级模块 150、二级功能 150、功能点 210、类型 132、程度 120、操作 84；`scroll={{ x: 860 }}`。
- 表头与普通表格一致（`#F7F8FA` 高 40、行高 40、无竖线）；新增行插入末尾并生成唯一 id；删除直接移除行并置脏。

## UploadGrid（图片上传网格）
- props：`items`、`onAdd`、`onRemove`、`onSetMain`、`addLabel='点击上传'`；item 形如 `{ id, name, isMain }`。
- 结构 `.hd-upload-grid`（flex 换行 gap 12）：瓦片 `.hd-upload-tile` 88×88（`--upload-tile-size`，`--gray-1` 底、1px 边框、圆角 4、居中显示占位名称 12/20）；主图瓦片 `.hd-upload-tile--main` 主色边框 + 左上角 `.hd-upload-tile__badge`「主图」（`--brand-1` 底、`--brand-7` 字、高 20）；hover/focus-within 显示 `.hd-upload-tile__mask`（`--color-mask` 遮罩，纵向居中「删除」「设为主图」白字按钮，设为主图仅非主图瓦片显示）；末尾 `.hd-upload-add` 88×88 虚线框（`+` + 文案，`aria-label={addLabel}`）。
- 行为：添加生成占位项（首个自动为主图）；删除后若仍有图且无主图则把第一张设为主图；设为主图互斥。
- 上传区外层可用 `.hd-upload-block` + `.hd-subsection-title`（左侧 3px 主色竖条 + 14/22 600）分组，如「设计图（占位）」「外观参考图（占位）」。

## ErrorBanner（校验失败横幅）
- props：`children`（主文案，默认场景「校验失败，请修改后重新校验」）、`detail`（可选括号明细）。`role="alert"`，`.hd-error-banner` 浅红底、红字、圆角 4、padding 8/16；`.hd-error-banner__icon` 16px 圆形红底白字 `!`。放在标题栏下方、表单布局上方，不替代字段级 `.hd-field-error`。

## Table
- 必须 `border={false}`、`borderCell={false}`、`pagination={false}`；外层 `.hd-table-card`（白底、圆角 4、`border:1px solid var(--color-border)`、`overflow:hidden`），表格再包 `.hd-table-scroll` 或使用 `scroll={{ x }}`。
- 行高 40、表头高 40，表头底 `--table-header-bg`（#F7F8FA）、表头 600 字重；单元格左右 16；仅横向分隔线；悬停 `--gray-1`。
- **列表页标准列**：`rowSelection` 选择列（38px）→ `序号`（72px，按页连续 `01`、`02`…）→ 编号 → 名称 → 分类（`StatusTag tone="brand|info"`）→ 状态（`StatusTag`）→ 负责人 → 更新时间 → 操作（详情 / 编辑 / 删除）。长文本 `ellipsis` + `title`。
- 选中行底色 `--brand-1`（`.arco-table-row-checked`），表头全选框为主色。数字/编号可加 `.hd-num`。
- 列宽参考：选择 38、序号 72、编号 114、名称 100–126、分类 101、状态 137、负责人 148、更新时间 166、操作 116；总宽 1120（`scroll={{ x: 1120 }}`）；模板列已按 1120 内宽排布。
- 空数据用 `noDataElement` + `.hd-empty`（一行说明 + 一行建议）；评审原型不发请求、可省略加载态。
- **分页行** `.hd-pagination-row`：左侧 `.hd-pagination-total`「共 N 条」（12/20 secondary）；右侧 Arco `Pagination`：`sizeCanChange`（`sizeOptions={[10, 20, 50]}`，**默认 20**）、`showJumper`、`onChange(page, pageSize)`，不传 `showTotal`（避免与左侧总数重复）。当前页为 `--brand-1` 浅底 + 主色字（非实心）；跳转输入 48px 居中。
- 筛选或页签切换后回到第 1 页；删除后如当前页为空也回到第 1 页并清空选择。

## StatusTag
- 组件 `<StatusTag tone="success|warning|danger|info|brand|default">文字</StatusTag>`，高 24，圆角 4，12/20 字号，浅底深字；`ChangeStatusTag` 按状态字典自动映射。
- 映射约定：成功/已通过/已完成 → success；待处理/审批中/进行中 → warning；已驳回/失败/逾期 → danger；草稿/新建/已归档 → default；分类/来源 → brand 或 info。
- 状态枚举超过 6 种时先用语义色归类，不自造第七种颜色。

## Tabs / Descriptions / Timeline
- Tabs（`.hd-tabs-card`）：用于详情页分区（基本信息 / 关联数据 / 操作记录），默认墨色文字，选中 `--color-primary-text` + 2px 主色底边；列表页的两级页签用 `PageTabs`，不要混用。
- Descriptions（`.hd-desc-grid`）：详情字段用两列 `label: value` 网格；label 固定 84–96 宽、12/20 secondary；value 14/22 regular；长文本跨整行（`.hd-desc-item--full`）；不用表格画详情。
- Timeline（`.hd-timeline`）：审批流/操作记录；节点状态只用完成（success）、进行中（brand/info）、驳回（danger）、待处理（default）四类；每条含操作人、动作、时间、可选意见；当前节点用主色点标识。

## Modal
- 宽度按内容选：确认 400、小表单 600、中等 760、大内容 900、超大 936；不自定义更宽。内容长时在 Modal 内部滚动。
- 结构：标题 16/24 semibold + 关闭图标按钮（`aria-label="关闭"`）；头部 48、内容区 padding 24、底部 64；底部右对齐，确认操作在右。
- 确认类：一句说明 + 可选的警告 Alert；危险确认按钮用 `status="danger"`。
- 表单类：提交前校验；关闭后重置状态；成功后 `Message.success` 并更新列表/状态（纯前端）。
- **浮层页** `OverlayPage.jsx` 用 2×2 卡片（`.hd-overlay-grid`）展示 4 种浮层：确认弹窗 400、表单弹窗 600、大内容弹窗 900、危险确认弹窗 400。

## Alert / Message / Empty
- Alert 用于页面级/区块级说明（占位提示、审批意见摘要、风险提醒）；不用于字段错误（字段级用 `.hd-field-error`，整表校验失败用 `ErrorBanner`）。
- Message 统一 `Message.success / warning / error / info`，文案为动作结果 + 对象，如「已保存变更单 CHG-2026-012（占位）」。
- 空状态文案一行说明 + 一行行动建议，居中；避免纯插画占满屏。

## 图标
- 仅用 `@arco-design/web-react/icon`；已确认可用：`IconSearch`、`IconNotification`、`IconQuestionCircle`、`IconSettings`、`IconDown`、`IconClose`、`IconLeft`、`IconEdit`、`IconMenuFold`、`IconMenuUnfold`、`IconHome`、`IconDashboard`、`IconApps`、`IconUnorderedList`、`IconEdit`、`IconFile`、`IconCheckCircle`、`IconCommon`、`IconPlus`、`IconExport`、`IconUpload`、`IconDelete`、`IconFilter`、`IconDownload`、`IconRefresh`（以 `@arco-design/web-react/icon` 实际导出为准，新增图标先确认可导入）。
- 纯图标按钮写 `aria-label`（如「返回上一级」「编辑标题」「收起侧边栏」「展开侧边栏」「消息通知」「关闭 xx」「筛选」「列设置」「点击上传」），装饰性图标 `aria-hidden="true"`（Arco 图标默认带 `aria-hidden`）。
