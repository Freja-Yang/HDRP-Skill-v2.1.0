import React from 'react'
import { Menu, Avatar, Message } from '@arco-design/web-react'
import {
  IconHome,
  IconDashboard,
  IconApps,
  IconUnorderedList,
  IconEdit,
  IconFile,
  IconCheckCircle,
  IconCommon,
  IconSettings,
  IconSearch,
  IconNotification,
  IconQuestionCircle,
  IconDown,
  IconClose,
  IconMenuFold,
  IconMenuUnfold,
} from '@arco-design/web-react/icon'

// App Shell（对齐 Figma《数字化研发平台典型页面》1:733）：
// 顶栏 56（primary-6 底）+ 白底侧栏 256/46 + 页面标签栏 32 + 内容区 flex:1
const ICON_MAP = {
  home: IconHome,
  dashboard: IconDashboard,
  project: IconApps,
  list: IconUnorderedList,
  form: IconEdit,
  detail: IconFile,
  approval: IconCheckCircle,
  overlay: IconCommon,
  settings: IconSettings,
}

function renderIcon(name) {
  const Icon = ICON_MAP[name]
  return Icon ? <Icon /> : null
}

function normalizePages(pages) {
  return pages.map((p) => ({
    key: p.key,
    label: p.label,
    icon: p.icon,
    placeholder: false,
    children: p.children
      ? p.children.map((c) => ({ key: c.key, label: c.label, icon: c.icon, placeholder: false }))
      : undefined,
  }))
}

function normalizePlaceholders(items, parentKey = 'root') {
  return items.map((item, index) => {
    if (typeof item === 'string') {
      return {
        key: `placeholder:${parentKey}:${index}:${item}`,
        label: item,
        placeholder: true,
      }
    }
    const hasChildren = Array.isArray(item.children) && item.children.length > 0
    if (hasChildren) {
      const nodeKey = `placeholder-group:${parentKey}:${index}:${item.label}`
      return {
        key: nodeKey,
        label: item.label,
        icon: item.icon,
        placeholderGroup: true,
        children: normalizePlaceholders(item.children, nodeKey),
      }
    }
    return {
      key: `placeholder:${parentKey}:${index}:${item.label}`,
      label: item.label,
      icon: item.icon,
      placeholder: true,
    }
  })
}

function filterNodes(nodes, keyword) {
  const kw = keyword.trim().toLowerCase()
  if (!kw) return nodes
  return nodes
    .map((node) => {
      const selfMatch = node.label.toLowerCase().includes(kw)
      if (!node.children) return selfMatch ? node : null
      if (selfMatch) return node
      const children = filterNodes(node.children, keyword)
      return children.length ? { ...node, children } : null
    })
    .filter(Boolean)
}

function MenuLabel({ node, showIcon = true }) {
  return (
    <span className="hd-menu-label">
      {showIcon && node.icon && <span className="arco-menu-icon">{renderIcon(node.icon)}</span>}
      <span className="hd-menu-label__text">{node.label}</span>
    </span>
  )
}

function collectGroupKeys(nodes) {
  return nodes.flatMap((n) => (n.children ? [n.key, ...collectGroupKeys(n.children)] : []))
}

function containsKey(node, key) {
  if (node.key === key) return true
  return node.children ? node.children.some((c) => containsKey(c, key)) : false
}

function findGroupKeys(nodes, activeKey) {
  const keys = []
  nodes.forEach((node) => {
    if (node.children && node.children.some((child) => containsKey(child, activeKey))) {
      keys.push(node.key)
      keys.push(...findGroupKeys(node.children, activeKey))
    }
  })
  return keys
}

function normalizeNav(pages, placeholderNav) {
  const pageNodes = normalizePages(pages)
  const placeholderNodes = normalizePlaceholders(placeholderNav)
  const homeNodes = placeholderNodes.filter((n) => n.label === '首页')
  const restNodes = placeholderNodes.filter((n) => n.label !== '首页')
  return [...homeNodes, ...pageNodes, ...restNodes]
}

function renderMenuNode(node, depth) {
  const label = <MenuLabel node={node} showIcon={depth === 0} />
  if (node.children) {
    return (
      <Menu.SubMenu key={node.key} title={label}>
        {node.children.map((child) => renderMenuNode(child, depth + 1))}
      </Menu.SubMenu>
    )
  }
  return (
    <Menu.Item key={node.key} className={node.placeholder ? 'hd-menu-placeholder' : ''}>
      {label}
    </Menu.Item>
  )
}

export default function AppShell({
  app,
  pages,
  placeholderNav = [],
  activeKey,
  defaultKey,
  tabs = [],
  onNavigate,
  onCloseTab,
  children,
}) {
  const [collapsed, setCollapsed] = React.useState(false)
  const [keyword, setKeyword] = React.useState('')

  const allNodes = React.useMemo(() => normalizeNav(pages, placeholderNav), [pages, placeholderNav])
  const visibleNodes = React.useMemo(() => filterNodes(allNodes, keyword), [allNodes, keyword])
  const hasResults = React.useMemo(
    () => visibleNodes.some((n) => !n.children || n.children.length > 0),
    [visibleNodes],
  )
  const defaultOpenKeys = keyword ? collectGroupKeys(visibleNodes) : findGroupKeys(allNodes, activeKey)

  function handleMenuClick(key) {
    if (String(key).startsWith('placeholder:')) {
      Message.info('原型未实现该页面')
      return
    }
    onNavigate(key)
    const main = document.getElementById('main-content')
    if (main) main.scrollTop = 0
  }

  return (
    <div className="hd-override hd-shell">
      <header className="hd-header">
        <div className="hd-header__brand">
          <div className="hd-header__logo" aria-hidden="true">{app.logo}</div>
          <span className="hd-header__title">{app.title}</span>
        </div>
        <div className="hd-header__spacer" />
        <div className="hd-header__right">
          <button
            type="button"
            className="hd-icon-btn"
            aria-label="全局搜索"
            onClick={() => Message.info('全局搜索为占位功能')}
          >
            <IconSearch />
          </button>
          <button
            type="button"
            className="hd-icon-btn"
            aria-label="消息通知"
            onClick={() => Message.info('暂无新消息（占位）')}
          >
            <IconNotification />
          </button>
          <button
            type="button"
            className="hd-icon-btn"
            aria-label="帮助中心"
            onClick={() => Message.info('帮助中心为占位功能')}
          >
            <IconQuestionCircle />
          </button>
          <button
            type="button"
            className="hd-icon-btn"
            aria-label="系统设置"
            onClick={() => Message.info('系统设置为占位功能')}
          >
            <IconSettings />
          </button>
          <button
            type="button"
            className="hd-header__site"
            aria-label="切换站点"
            onClick={() => Message.info('站点切换为占位功能')}
          >
            站点
            <IconDown />
          </button>
          <div className="hd-header__user">
            <Avatar size={24} className="hd-header__avatar">{app.avatar}</Avatar>
            <span>{app.user}</span>
          </div>
        </div>
      </header>

      <div className="hd-body">
        <aside className={`hd-sidebar${collapsed ? ' hd-sidebar--collapsed' : ''}`}>
          {!collapsed && (
            <div className="hd-sidebar__search">
              <div className="hd-sidebar__search-box">
                <IconSearch className="hd-sidebar__search-icon" aria-hidden="true" />
                <input
                  type="search"
                  aria-label="搜索菜单"
                  placeholder="输入关键词搜索"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>
            </div>
          )}
          <nav className="hd-sidebar__nav" aria-label="主菜单">
            {hasResults ? (
              <Menu
                key={`${keyword}|${collapsed ? 'c' : 'e'}`}
                className="hd-sidebar__menu"
                collapse={collapsed}
                defaultOpenKeys={defaultOpenKeys}
                selectedKeys={activeKey ? [activeKey] : []}
                onClickMenuItem={handleMenuClick}
              >
                {visibleNodes.map((node) => renderMenuNode(node, 0))}
              </Menu>
            ) : (
              <div className="hd-sidebar__empty">未找到匹配的菜单</div>
            )}
          </nav>
          <div className="hd-sidebar__bottom">
            <button
              type="button"
              className="hd-sidebar__toggle"
              aria-label={collapsed ? '展开侧边栏' : '收起侧边栏'}
              onClick={() => setCollapsed((c) => !c)}
            >
              {collapsed ? <IconMenuUnfold /> : <IconMenuFold />}
            </button>
          </div>
        </aside>

        <div className="hd-workspace">
          <div className="hd-page-tabs" role="tablist" aria-label="已打开页面">
            <button
              type="button"
              className="hd-page-tab"
              onClick={() => onNavigate?.(defaultKey)}
            >
              首页
            </button>
            {tabs.map((tab) => (
              <div
                key={tab.key}
                className={`hd-page-tab${tab.key === activeKey ? ' hd-page-tab--active' : ''}`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab.key === activeKey}
                  className="hd-page-tab__label"
                  onClick={() => onNavigate?.(tab.key)}
                >
                  {tab.label}
                </button>
                {tabs.length > 1 && (
                  <button
                    type="button"
                    className="hd-page-tab__close"
                    aria-label={`关闭 ${tab.label}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      onCloseTab?.(tab.key)
                    }}
                  >
                    <IconClose />
                  </button>
                )}
              </div>
            ))}
          </div>
          <main className="hd-main" id="main-content">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
