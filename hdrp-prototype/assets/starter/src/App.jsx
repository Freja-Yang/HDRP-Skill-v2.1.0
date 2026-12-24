import React from 'react'
import AppShell from './components/AppShell.jsx'
import { APP_CONFIG, PROTOTYPE_PAGES, DEFAULT_PAGE, PLACEHOLDER_NAV } from './prototype.config.js'

const PAGE_LIST = PROTOTYPE_PAGES.flatMap((p) => (p.children ? p.children : [p]))
const PAGE_LABEL = Object.fromEntries(PAGE_LIST.map((p) => [p.key, p.label]))

export default function App() {
  const [activeKey, setActiveKey] = React.useState(DEFAULT_PAGE)
  const [visited, setVisited] = React.useState([DEFAULT_PAGE])

  const active = PAGE_LIST.find((p) => p.key === activeKey) || PAGE_LIST[0]
  const ActivePage = active.component

  const navigate = (key) => {
    if (!PAGE_LABEL[key]) return
    setActiveKey(key)
    setVisited((prev) => (prev.includes(key) ? prev : [...prev, key]))
  }

  const closeTab = (key) => {
    const next = visited.filter((k) => k !== key)
    if (!next.length) return
    setVisited(next)
    if (key === activeKey) setActiveKey(next[next.length - 1])
  }

  const tabs = visited.map((key) => ({ key, label: PAGE_LABEL[key] || key }))

  return (
    <AppShell
      app={APP_CONFIG}
      pages={PROTOTYPE_PAGES}
      placeholderNav={PLACEHOLDER_NAV}
      activeKey={active.key}
      defaultKey={DEFAULT_PAGE}
      tabs={tabs}
      onNavigate={navigate}
      onCloseTab={closeTab}
    >
      <ActivePage onNavigate={navigate} />
    </AppShell>
  )
}
