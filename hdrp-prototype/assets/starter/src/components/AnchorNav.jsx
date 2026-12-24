import React from 'react'

// 右侧锚点导航（典型编辑页 1:9825）：宽 125，文字 12/20，当前项加粗深色
export default function AnchorNav({ items = [], activeId, onSelect }) {
  return (
    <nav className="hd-anchor-nav" aria-label="表单锚点导航">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`hd-anchor-nav__item${item.id === activeId ? ' hd-anchor-nav__item--active' : ''}`}
          aria-current={item.id === activeId ? 'true' : undefined}
          onClick={() => onSelect?.(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  )
}
