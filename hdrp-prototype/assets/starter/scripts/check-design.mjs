#!/usr/bin/env node
/**
 * HDRP 设计规范自动校验（无依赖）
 * 规则来源：references/design-rules.md
 * 用法：node scripts/check-design.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(scriptDir, '..')
const srcDir = path.join(root, 'src')

const errors = []
const warnings = []
const rel = (p) => path.relative(root, p).split(path.sep).join('/')

function walk(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return walk(full)
    return [full]
  })
}

const codeFiles = walk(srcDir).filter((f) => /\.(jsx?|css)$/.test(f))
const COLOR_EXEMPT = new Set([
  'src/styles/tokens.css',
  'src/styles/arco-theme.css',
  'src/styles/hd-overrides.css',
])

// 1) 禁止业务代码写死色值（硬约束 #1）
for (const file of codeFiles) {
  const relPath = rel(file)
  if (COLOR_EXEMPT.has(relPath)) continue
  const text = fs.readFileSync(file, 'utf8')
  const lines = text.split('\n')
  lines.forEach((line, idx) => {
    if (/\/\*|\*\/|^\s*\/\//.test(line) && !/var\(/.test(line)) return
    const hex = line.match(/#[0-9a-fA-F]{3,8}\b/)
    if (hex) errors.push(`${relPath}:${idx + 1} 禁止硬编码十六进制色值 ${hex[0]}，请改用 var(--*)`)
    const rgb = line.match(/\brgba?\(/)
    if (rgb) errors.push(`${relPath}:${idx + 1} 禁止硬编码 rgb/rgba 色值，请改用预定义 token`)
  })
}

// 2) 禁止非 token 字号（硬约束 #3：Figma 仅 12 / 14 / 16 三档）
for (const file of codeFiles) {
  const text = fs.readFileSync(file, 'utf8')
  const lines = text.split('\n')
  lines.forEach((line, idx) => {
    const m = line.match(/font-size:\s*([0-9.]+)px/)
    if (m && !['12', '14', '16'].includes(m[1])) {
      errors.push(`${rel(file)}:${idx + 1} 使用了非规范字号 ${m[1]}px（仅允许 12/14/16px），请改用 var(--font-*)`)
    }
  })
}

// 3) 关键令牌值必须保持规范（tokens.css）
const tokensPath = path.join(srcDir, 'styles/tokens.css')
if (!fs.existsSync(tokensPath)) {
  errors.push('缺少 src/styles/tokens.css')
} else {
  const tokens = fs.readFileSync(tokensPath, 'utf8')
  const required = [
    ['--brand-1: #E8FFFB', 'primary-1'],
    ['--brand-3: #79DDD1', 'primary-3'],
    ['--brand-5: #22BBB3', 'primary-5'],
    ['--brand-6: #00AAA6', 'primary-6 品牌基准'],
    ['--brand-7: #009093', 'primary-7 active'],
    ['--color-primary-fill: var(--brand-6)', '主按钮/顶栏使用 primary-6'],
    ['--shell-header-bg: var(--brand-6)', '顶栏使用 primary-6'],
    ['--gray-1: #F7F8FA', 'fill-1 表头底'],
    ['--gray-10: #1D2129', 'text-1'],
    ['--color-text-secondary: var(--gray-6)', '辅助文字 text-3'],
    ['--font-caption: 12px', '说明字号'],
    ['--leading-caption: 20px', '说明行高'],
    ['--font-body: 14px', '正文字号'],
    ['--leading-body: 22px', '正文行高'],
    ['--font-title: 16px', '标题字号'],
    ['--leading-title: 24px', '标题行高'],
    ['--row-height: 40px', '表格行高'],
    ['--table-header-bg: var(--gray-1)', '表头底色'],
    ['--shell-sidebar: 256px', '侧栏宽度'],
    ['--shell-sidebar-collapsed: 46px', '侧栏收起宽度'],
    ['--shell-header: 56px', '顶栏高度'],
    ['--shell-tabs: 32px', '页面标签栏高度'],
    ['--shell-content-padding-x: 32px', '内容区左右 32（典型页面 1:733）'],
    ['--context-tabs-height: 55px', '两级页签行高'],
    ['--form-anchor-width: 125px', '表单锚点导航宽度'],
    ['--upload-tile-size: 88px', '上传方块尺寸'],
    ['--control-h-lg: 36px', '大按钮高度'],
    ['--control-h-md: 32px', '中按钮/控件高度'],
    ['--control-h-sm: 28px', '小按钮高度'],
    ['--control-h-mini: 24px', '迷你按钮高度'],
    ['--radius-sm: 4px', '控件圆角'],
    ['--focus-ring: 2px solid', '焦点环'],
    ['--focus-offset: 2px', '焦点偏移'],
  ]
  for (const [needle, label] of required) {
    if (!tokens.includes(needle)) errors.push(`tokens.css 缺少或改动了关键令牌（${label}）：${needle}`)
  }
  // 旧版自行压深的颜色不得回流（Figma 权威主色为 primary-6 #00AAA6）
  const legacy = tokens.match(/#(00827F|007874|C9F7F2|6B7280)\b/i)
  if (legacy) errors.push(`tokens.css 出现旧版规范外色值 ${legacy[0]}，请按 Figma Variables 取值`)
  // 清理未定义但仍被引用的 token
  for (const dead of ['--brand-8', '--brand-9', '--font-heading', '--font-display', '--font-micro']) {
    if (tokens.includes(dead + ':')) errors.push(`tokens.css 仍定义了已下线的令牌 ${dead}`)
  }
}

// 4) 样式引入顺序必须为 tokens → arco-theme → hd-overrides → patterns
const mainPath = path.join(srcDir, 'main.jsx')
if (!fs.existsSync(mainPath)) {
  errors.push('缺少 src/main.jsx')
} else {
  const main = fs.readFileSync(mainPath, 'utf8')
  const order = ['tokens.css', 'arco-theme.css', 'hd-overrides.css', 'patterns.css'].map((name) => main.indexOf(name))
  if (order.some((i) => i < 0)) errors.push('main.jsx 必须引入 tokens / arco-theme / hd-overrides / patterns 四个样式')
  else if (!(order[0] < order[1] && order[1] < order[2] && order[2] < order[3])) errors.push('main.jsx 样式引入顺序错误：应为 tokens → arco-theme → hd-overrides → patterns')
  if (!main.includes("document.body.classList.add('hd-override')")) warnings.push('main.jsx 未给 body 添加 hd-override，Modal/Message 可能不生效')
}

// 旧版规范外色值不得出现在任何源码中
for (const file of codeFiles) {
  const text = fs.readFileSync(file, 'utf8')
  const leg = text.match(/#(00827F|007874|C9F7F2|6B7280)\b/i)
  if (leg) errors.push(`${rel(file)} 出现旧版规范外色值 ${leg[0]}，请按 Figma Variables 取值`)
}

// 5) 原型约束：零网络请求（allowlist 限定本机，不发起外部请求）
for (const file of codeFiles.filter((f) => /\.jsx?$/.test(f))) {
  const text = fs.readFileSync(file, 'utf8')
  const lines = text.split('\n')
  lines.forEach((line, idx) => {
    if (/^\s*\/\//.test(line)) return
    if (/\b(fetch|axios|XMLHttpRequest|WebSocket)\b/.test(line)) {
      errors.push(`${rel(file)}:${idx + 1} 原型禁止网络请求（fetch/axios/XMLHttpRequest/WebSocket）`)
    }
  })
}

// 6) 5 类典型页面必须存在且包含占位横幅
const expectedPages = ['ListPage.jsx', 'FormPage.jsx', 'DetailPage.jsx', 'ApprovalPage.jsx', 'OverlayPage.jsx']
for (const page of expectedPages) {
  const p = path.join(srcDir, 'pages', page)
  if (!fs.existsSync(p)) {
    errors.push(`缺少典型页面模板 src/pages/${page}`)
    continue
  }
  const text = fs.readFileSync(p, 'utf8')
  if (!text.includes('<PlaceholderBanner')) errors.push(`src/pages/${page} 缺少 <PlaceholderBanner />（占位可见标注）`)
}

// 6.1) 典型页面模式组件必须存在并被模板使用（对齐 Figma《数字化研发平台典型页面》）
const expectedComponents = ['PageTabs.jsx', 'FormSection.jsx', 'AnchorNav.jsx', 'EditableTable.jsx', 'UploadGrid.jsx', 'ErrorBanner.jsx']
for (const comp of expectedComponents) {
  if (!fs.existsSync(path.join(srcDir, 'components', comp))) {
    errors.push(`缺少典型页面组件 src/components/${comp}`)
  }
}
const listPagePath = path.join(srcDir, 'pages/ListPage.jsx')
if (fs.existsSync(listPagePath)) {
  const listText = fs.readFileSync(listPagePath, 'utf8')
  for (const symbol of ['<PageTabs', 'subTabs=', 'onChangeSub=']) {
    if (!listText.includes(symbol)) errors.push(`ListPage.jsx 缺少两级页签典型页面结构：${symbol}`)
  }
}
const formPagePath = path.join(srcDir, 'pages/FormPage.jsx')
if (fs.existsSync(formPagePath)) {
  const formText = fs.readFileSync(formPagePath, 'utf8')
  for (const symbol of ['<FormSection', '<AnchorNav', '<EditableTable', '<UploadGrid', '<ErrorBanner', 'hd-form-grid--4']) {
    if (!formText.includes(symbol)) errors.push(`FormPage.jsx 缺少典型编辑页结构：${symbol}`)
  }
}
const patternsPath = path.join(srcDir, 'styles/patterns.css')
if (fs.existsSync(patternsPath)) {
  const patterns = fs.readFileSync(patternsPath, 'utf8')
  const patternChecks = [
    [/\.hd-context-tabs\b/, '缺少两级页签样式 .hd-context-tabs'],
    [/\.hd-form-section\b/, '缺少平铺表单分区样式 .hd-form-section'],
    [/\.hd-anchor-nav\b/, '缺少表单锚点样式 .hd-anchor-nav'],
    [/\.hd-upload-grid\b/, '缺少上传网格样式 .hd-upload-grid'],
    [/\.hd-error-banner\b/, '缺少校验失败横幅样式 .hd-error-banner'],
    [/\.hd-form-grid--4\b/, '缺少 4 列表单栅格样式 .hd-form-grid--4'],
  ]
  for (const [re, msg] of patternChecks) {
    if (!re.test(patterns)) errors.push(`patterns.css：${msg}`)
  }
}

// 7) 图标按钮必须带 aria-label（硬约束 #10，启发式：<button 后紧跟 aria-label 或内部为文字）
for (const file of codeFiles.filter((f) => /\.jsx$/.test(f))) {
  const text = fs.readFileSync(file, 'utf8')
  const blocks = text.match(/<button[\s\S]*?<\/button>/g) || []
  blocks.forEach((block) => {
    const hasIcon = /<Icon[A-Z]/.test(block)
    if (hasIcon && !/aria-label=/.test(block)) {
      errors.push(`${rel(file)} 图标按钮缺少 aria-label：${block.slice(0, 60).replace(/\s+/g, ' ')}…`)
    }
  })
}

// 8) 禁止自定义外部字体 CDN
for (const file of codeFiles) {
  const text = fs.readFileSync(file, 'utf8')
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com|unpkg\.com|cdn\.jsdelivr\.net/.test(text)) {
    errors.push(`${rel(file)} 引用了外部 CDN，企业内网可达性未确认`)
  }
}

// 9) 关键样式约束抽查
const overridesPath = path.join(srcDir, 'styles/hd-overrides.css')
if (fs.existsSync(overridesPath)) {
  const css = fs.readFileSync(overridesPath, 'utf8')
  const checks = [
    [/--shell-header-bg/, '顶栏必须使用 --shell-header-bg'],
    [/--color-primary-fill/, '主按钮必须使用 --color-primary-fill'],
    [/--row-height/, '表格行高必须使用 --row-height'],
    [/--table-header-bg/, '表头必须使用 --table-header-bg'],
    [/--shell-tabs/, '页面标签栏必须使用 --shell-tabs'],
    [/--focus-ring/, '焦点样式必须使用 --focus-ring'],
    [/--focus-offset/, '焦点样式必须使用 --focus-offset'],
    [/\.hd-page-tabs/, '必须实现 Figma 页面标签栏样式 .hd-page-tabs'],
    [/--shell-content-padding-x/, '内容区必须使用 --shell-content-padding-x（左右 32）'],
    [/\.hd-sidebar__search/, '必须实现 Figma 侧栏搜索框样式 .hd-sidebar__search'],
    [/\.hd-sidebar__bottom/, '必须实现侧栏底部收起条 .hd-sidebar__bottom'],
  ]
  for (const [re, msg] of checks) {
    if (!re.test(css)) errors.push(`hd-overrides.css：${msg}`)
  }
} else {
  errors.push('缺少 src/styles/hd-overrides.css')
}

// 10) App Shell 结构与配置契约（对齐 Figma 1:733）
const shellPath = path.join(srcDir, 'components/AppShell.jsx')
if (!fs.existsSync(shellPath)) {
  errors.push('缺少 src/components/AppShell.jsx')
} else {
  const shell = fs.readFileSync(shellPath, 'utf8')
  for (const cls of ['hd-page-tabs', 'hd-sidebar__search', 'hd-sidebar__bottom', 'hd-header__right']) {
    if (!shell.includes(cls)) errors.push(`AppShell.jsx 缺少 Figma 典型页面结构：.${cls}`)
  }
}
const configPath = path.join(srcDir, 'prototype.config.js')
if (!fs.existsSync(configPath)) {
  errors.push('缺少 src/prototype.config.js')
} else {
  const cfg = fs.readFileSync(configPath, 'utf8')
  for (const name of ['APP_CONFIG', 'PROTOTYPE_PAGES', 'DEFAULT_PAGE', 'PLACEHOLDER_NAV']) {
    if (!new RegExp(`export const ${name}\\b`).test(cfg)) errors.push(`prototype.config.js 缺少导出 ${name}`)
  }
}

if (warnings.length) {
  console.log('\n⚠️  警告：')
  warnings.forEach((w) => console.log(`  - ${w}`))
}

if (errors.length) {
  console.log(`\n❌ 设计规范校验未通过（${errors.length} 项）：`)
  errors.forEach((e) => console.log(`  - ${e}`))
  process.exit(1)
}

console.log(`✅ 设计规范校验通过：${codeFiles.length} 个源文件，0 错误，${warnings.length} 个警告`)
