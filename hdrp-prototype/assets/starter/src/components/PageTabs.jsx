import React from 'react'
import { IconLeft, IconEdit } from '@arco-design/web-react/icon'

// 两级页签（典型页面 1:733）：上下文标题 + 主 Tab（主色 2px 下划线）+ 二级 Tab（浅青底选中）
export default function PageTabs({
  title,
  onBack,
  onEdit,
  tabs = [],
  activeTab,
  onChange,
  subTabs = [],
  activeSubTab,
  onChangeSub,
}) {
  return (
    <div className="hd-context-tabs">
      <div className="hd-context-tabs__top">
        <div className="hd-context-tabs__context">
          {onBack && (
            <button
              type="button"
              className="hd-context-tabs__icon-btn"
              aria-label="返回上一级"
              onClick={onBack}
            >
              <IconLeft />
            </button>
          )}
          <h1 className="hd-context-tabs__title" title={title}>{title}</h1>
          {onEdit && (
            <button
              type="button"
              className="hd-context-tabs__icon-btn"
              aria-label="编辑标题"
              onClick={onEdit}
            >
              <IconEdit />
            </button>
          )}
        </div>
        <div className="hd-context-tabs__primary" role="tablist" aria-label="页面主视图">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={t.key === activeTab}
              className={`hd-context-tab${t.key === activeTab ? ' hd-context-tab--active' : ''}`}
              onClick={() => onChange?.(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {subTabs.length > 0 && (
        <div className="hd-context-tabs__sub" role="tablist" aria-label="页面子视图">
          {subTabs.map((t) => (
            <button
              key={t.key || 'all'}
              type="button"
              role="tab"
              aria-selected={t.key === activeSubTab}
              className={`hd-sub-tab${t.key === activeSubTab ? ' hd-sub-tab--active' : ''}`}
              onClick={() => onChangeSub?.(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
