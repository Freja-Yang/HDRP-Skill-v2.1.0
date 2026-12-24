# HDRP 设计规范（令牌与硬约束）

数值权威：`assets/starter/src/styles/tokens.css`（v2.1）。`assets/tokens.source.css` 为同一份 Figma Variables 快照，仅用于比对。
权威来源：
- Figma 文件《数字化研发平台典型页面》（`eK4xHSGh9Wotso2P8eiizt`）：表格+两级 tab 1:733（1440×800）、编辑表单 1:9825（含 1:14302 全量可编辑表格、1:3527 长表单、38:14532/38:14890 变体、38:43314 彩色分组标签、38:43546 校验失败横幅）；查询页 38:38801、状态点/推送下拉 38:39110、详情矩阵表 38:39529；另「弹窗页 1:2580 / 详情页 1:11094 / 审批页面 1:22857」画板为空。
- Figma 文件《Pangea Design PC Components》（`QglmXSJyXL1UWNzkF34YKl`）：Variables、Button 页 115962:128337；旧版典型页 1:733/1:7058/38:39529 作为兼容参考。
本文件解释「怎么用」。规范未覆盖的尺寸一律先找最近档位，不自造新值；**不再自行压深/替换 Figma 给出的色值**。

## 1. 设计令牌速查

### 颜色（Figma Variables 原值）
| 用途 | Token | 值 |
|---|---|---|
| 主色浅底/选中底 | `--brand-1` | #E8FFFB（primary-1） |
| 浅描边/弱强调 | `--brand-3` | #79DDD1（primary-3） |
| 主色 hover | `--brand-5` | #22BBB3（primary-5） |
| 品牌基准：主按钮 / 顶栏 / 链接 / 选中文字与竖条 | `--brand-6` / `--color-primary-fill` / `--shell-header-bg` / `--color-primary-text` / `--link` | #00AAA6（primary-6，Figma 原值白字） |
| 主色 active / 浅底上的强调字 | `--brand-7` / `--color-primary-text-on-subtle` | #009093（primary-7） |
| 表头底 / 侧栏搜索底 / hover | `--gray-1` / `--table-header-bg` / `--color-fill` / `--color-surface-alt` | #F7F8FA（fill-1） |
| 输入底 / 禁用底 / 次填充 | `--gray-2` / `--color-fill-strong` | #F2F3F5（fill-2） |
| 边框 / 分割线 | `--gray-3` / `--color-border` | #E5E6EB（fill-3 / border-2） |
| 禁用文字 / 装饰描边 | `--gray-4` / `--color-text-disabled` / `--color-border-strong` | #C9CDD4（绝不作正文） |
| 辅助文字 | `--gray-6` / `--color-text-secondary` | #86909C（text-3，Figma 原值） |
| 正文 / 表格 / 标签 | `--gray-8` / `--color-text-regular` | #4E5969（text-2） |
| 标题 / 强调 | `--gray-10` / `--color-text-primary` | #1D2129（text-1） |
| 页面/卡片/侧栏/标签栏底 | `--color-page-bg` / `--color-surface` | #FFFFFF |

语义色只用别名：成功 `--success-bg` + `--success-text-on-subtle`；警告 `--warning-bg` + `--warning-text-on-subtle`；错误 `--danger-bg` + `--danger-text`；信息 `--info-bg` + `--link`；品牌 `--brand-1` + `--color-primary-text-on-subtle`；默认 `--color-fill-strong` + `--color-text-regular`。
Figma 语义原值：danger #FFECE8 / #FDCDC5 / #FBACA3 / #F76560 / #F53F3F / #CB272D；success #E8FFEA / #AFF0B5 / #7BE188 / #23C343 / #00B42A / #009A29；warning #FFF7E8 / #FFE4BA / #FFCF8B / #FF9A2E / #FF7D00 / #D25F00；info #E8F3FF / #94BFFF / #165DFF。

### 字号（3 档，禁止 10/13/15/18/20px 等自造值）
| Token | 字号/行高 | 用途 |
|---|---|---|
| `--font-caption` / `--leading-caption` | 12/20 | 说明、时间、标签、辅助信息 |
| `--font-body` / `--leading-body` | 14/22 | 正文、表格、控件、菜单（默认） |
| `--font-title` / `--leading-title` | 16/24 | 页面标题、区块标题、弹窗标题 |

字重仅 400 / 600（`--weight-regular` / `--weight-semibold`）。数字与编号用 `.hd-num`：Nunito Sans 600 + 等宽数字。

### 间距 / 圆角 / 控件
- 间距：`--space-1` 4 / `2` 8 / `3` 12 / `4` 16 / `5` 20 / `6` 24 / `8` 32。业务代码只用这些。
- 圆角：`--radius-xs` 2（tooltip/checkbox/链接）/ `--radius-sm` 4（控件/卡片/弹窗）/ `--radius-md` 8（浮层/大容器）/ `--radius-full` 999（圆）。
- 控件高（Figma Button 页）：`--control-h-lg` 36（大）/ `--control-h-md` 32（中，默认）/ `--control-h-sm` 28（小）/ `--control-h-mini` 24（迷你）。
- 弹窗宽（原型默认档位，非 Figma Token）：400（确认）/ 600（小）/ 760（中）/ 900（大）/ 936（超大）；头部 48、底部 64、内边距 24。
- 表格：行高与表头高 `--row-height` 40；单元格左右 `--cell-padding-x` 16；表头底 `--table-header-bg`（#F7F8FA）。
- 壳层（Figma 1:733 实测）：侧栏白底 `--shell-sidebar` 256 / 收起 `--shell-sidebar-collapsed` 46；顶栏 `--shell-header` 56（青底 `--brand-6`），左侧品牌区 `--shell-header-logo` 256；右侧图标 20、间距 24、站点高 22、头像 24（用户文字与头像间距 12），右内边距 20；侧栏搜索框 32（`--shell-content-padding-y` 口径的顶部 16、左右 20）、菜单项 40（左 20、图标 16 + 间距 16，嵌套子项左 52，三级叶项左 72）、底部收起条 46（图标 24，右 16）；页面标签栏 `--shell-tabs` 32（`--gray-1` 底、左右 16、标签高 24、内边距 12、选中间隙 4）；内容区白底 `flex:1`，宽度 `--shell-content-width` 1120（`max-width` 不限制），padding `--shell-content-padding-y` 16 / `--shell-content-padding-x` 32 / 底 32，块间距 16。
- 列表页两级页签（典型页 1:733）：上下文区高 55（`--context-tabs-height`，标题 16/24 600、左侧返回与标题后编辑图标、宽 265）；一级页签高 55、间距 40、选中主色 600 + 2px `--brand-6` 底边；二级页签区高 `--sub-tabs-height` 32，胶囊高 24、左右 12、选中 `--brand-1` 底 + `--brand-7` 600。
- 编辑表单（典型页 1:9825）：标题栏最小高 52；内容 + 右侧锚点两栏（右栏 `--form-anchor-width` 125、间距 24）；4 列栅格 `.hd-form-grid--4`（列/行间距 16/24）；区块无卡片边框、标题 16/24 600、区块间距 32；字段标签 12/20、必填 `*` 在标签前；底部操作条 `--page-footer-height` 56，全宽吸底（左右 32 内边距，上边框 1px，右对齐 `取消 / 暂存 / 保存`）；可编辑表格「新增一行」按钮；上传瓦片 `--upload-tile-size` 88（主图角标、hover 遮罩「删除 / 设为主图」、虚线「点击上传」）；校验失败横幅浅红底 + 圆形感叹号图标 + 文案「校验失败，请修改后重新校验」。
- 阴影：`--shadow-pop: 0 4px 10px rgba(0,0,0,0.10)`；焦点 `--focus-shadow` / `--focus-ring: 2px solid` / `--focus-offset: 2px`。

## 2. 与 Figma 对齐的关键取舍
1. **主色不压深**：主按钮、顶栏、链接、选中文字都用 Figma primary-6 #00AAA6；hover 用 primary-5，active 用 primary-7。旧版 v1.x 的 #00827F / #007874 / #6B7280 已下线，checker 会拦截回流。
2. **顶栏青底白字（典型页 1:733）**：`--shell-header-bg` = primary-6，品牌区宽 256：Logo 区 108×32（`Hisense` 白字 16/600）+ 平台名「数字化研发平台」16/24 600（x144）；右侧依次 4 个 20px 图标按钮（间距 24）、「站点∨」（高 22，文字 14/22 + 12px 箭头，左间距 24）、头像 24 + 用户名（间距 12，左间距 24），整组右内边距 20。不放搜索输入框。
3. **侧栏白底**：搜索框区顶部留 16、左右 20（框高 32、宽 216、`--gray-1` 底，输入 14/22）；菜单项 40、左内边距 20、图标 16 + 间距 16；支持分组与三级嵌套（二级项缩进 52、三级叶项缩进 72，叶子不显示图标）；选中子项 `--brand-1` 底 + 主色字 + 3px 右侧 `--brand-6` 竖条；分组头在子项选中时保持深色文字；底部 46px 收起条，图标按钮 24×24 靠右 16。
4. **页面标签栏 32**：`--gray-1` 底、左右 16、标签间距 4；含「首页」+ 已访问页面；标签高 24、左右 12、圆角 4；当前标签白底 + 主色字 600（无底边线）；多于 1 个标签时可关闭（14px 关闭图标）。
5. **字号收敛为 3 档**：不使用 10/13/15/18/20px；页面/区块/弹窗标题统一 16/24 600，字段标签 12/20。
6. **选中的分页为浅底**：`--brand-1` 底 + 主色字，不用实心填充；列表底部左侧「共 N 条」，右侧为分页 + 每页条数下拉（10/20/50，默认 **20**）+「前往 __ 页」跳转。
7. **筛选浮层**：工具条右侧搜索框（240，后缀放大镜）+「筛选」按钮 + 列设置齿轮；筛选浮层宽 440，标签与控件同行两列排布，底部「关闭 / 重置 / 查询」，查询按钮为主色实心。工具条左侧顺序为 `新增`（主按钮）/ `批量删除`（带计数）/ `导入` / `导出`。
8. **表格选择列与序号列**：列表页提供 rowSelection 选择列（38px）与 72px 序号列（01、02…按页连续编号）；选中行 `--brand-1` 底、表头全选框为主色。
9. **辅助文字**：统一 #86909C；不再替换为 #6B7280。
10. **弹窗宽度**属于原型默认档位（Figma 未提供 Token），沿用 400/600/760/900/936。
11. **列表页用两级页签替代 PageHeader**：典型表格页（1:733）顶部为「返回 + 标题 + 编辑」上下文区（高 55）→ 一级下划线页签（选中主色 600 + 2px 主色底边，高 55）→ 二级浅青胶囊页签（高 32，胶囊 24，选中 `--brand-1` 底 + `--brand-7` 600）；二级页签与状态筛选联动。
12. **编辑表单风格切换**：典型编辑页（1:9825）为无卡片 4 列平铺区块（`.hd-form-grid--4`，gap 16/24）+ 右侧 125px 吸顶锚点导航 + 56px 全宽吸底操作条；保留 v2.0 的弹窗/详情/审批/浮层模板（新 Figma 文件中对应画板为空，沿用旧版规范与令牌）。

## 3. Arco Design 集成约定
- 四层样式必须按顺序引入：`tokens.css` → `arco-theme.css` → `hd-overrides.css` → `patterns.css`。
- 组件优先用 Arco：`Table/Menu/Button/Input/Select/Popover/Pagination/Tag/Modal/Form/Tabs/Timeline/Descriptions/Message`，不重复造轮子。
- `arco-theme.css` 只做 arcoblue 1–10 → Figma primary 的映射（6=base、5=hover、7=active、1~3 浅底，未出现的槽位只做别名）；`hd-overrides.css` 做组件级覆盖。
- Arco 默认 primary（arcoblue-6 已映射为 #00AAA6）仍需由 `hd-overrides.css` 压到 `--color-primary-fill` / `--color-primary-fill-hover` / `--color-primary-fill-active`，避免出现默认蓝或默认蓝 hover。
- 图标只用 `@arco-design/web-react/icon`，不引入外部图标库；纯图标按钮必须 `aria-label`。

## 4. 代码自检（`node scripts/check-design.mjs`）
- 业务代码（`src/**` 除 `tokens.css` / `arco-theme.css` / `hd-overrides.css`）不得出现 `#xxx`、`rgb(`、`rgba(`；半透明遮罩/装饰用预定义 token（`--color-mask`、`--color-on-brand-*`）。
- 不写非规范 `font-size`（仅允许 12/14/16px，其余用 `var(--font-*)`）；内联样式写 `fontSize: 'var(--font-caption)'`。
- 关键令牌值必须与 Figma 一致（brand-1/3/5/6/7、gray-1/10、三档字号、row-height 40、表头底、Shell 尺寸、四档控件高、焦点环等）；旧版色值 #00827F / #007874 / #C9F7F2 / #6B7280 与下线令牌 --brand-8 / --brand-9 / --font-heading / --font-display / --font-micro 不得出现。
- `AppShell.jsx` 必须保留 `.hd-page-tabs`、`.hd-sidebar__search`、`.hd-sidebar__bottom`、`.hd-header__right` 结构；`prototype.config.js` 必须导出 `APP_CONFIG`、`PROTOTYPE_PAGES`、`DEFAULT_PAGE`、`PLACEHOLDER_NAV`。
- 典型页面组件必须存在且被模板使用：`PageTabs.jsx`、`FormSection.jsx`、`AnchorNav.jsx`、`EditableTable.jsx`、`UploadGrid.jsx`、`ErrorBanner.jsx`；`ListPage` 含 `<PageTabs`、`subTabs=`、`onChangeSub=`；`FormPage` 含 `<FormSection`、`<AnchorNav`、`<EditableTable`、`<UploadGrid`、`<ErrorBanner`、`hd-form-grid--4`；`patterns.css` 含 `.hd-context-tabs`、`.hd-form-section`、`.hd-anchor-nav`、`.hd-upload-grid`、`.hd-error-banner`、`.hd-form-grid--4`；关键令牌含 `--shell-content-padding-x: 32px`、`--context-tabs-height: 55px`、`--form-anchor-width: 125px`、`--upload-tile-size: 88px`；`hd-overrides.css` 必须使用 `--shell-content-padding-x`（内容区左右 32）。
- 页面容器不写固定宽度；表格外层允许 `overflow-x:auto`，窄屏不撑破。
- 交互控件用真实 `<button>` / Arco 组件，提供 hover / active / disabled / focus-visible 状态。
