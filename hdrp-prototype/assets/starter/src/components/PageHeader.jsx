import React from 'react'
import { IconLeft } from '@arco-design/web-react/icon'

// 页头：标题 + 可选说明 + 右侧操作区；全页只出现一次
export default function PageHeader({ title, subtitle, extra, onBack, backText = '返回' }) {
  return (
    <div className="hd-page-header">
      <div className="hd-page-header__main">
        {onBack && (
          <button type="button" className="hd-back-link" aria-label={backText} onClick={onBack}>
            <IconLeft aria-hidden="true" />
            {backText}
          </button>
        )}
        <div className="hd-page-header__title-row">
          <h1 className="hd-page-header__title">{title}</h1>
        </div>
        {subtitle && <p className="hd-page-header__subtitle">{subtitle}</p>}
      </div>
      {extra && <div className="hd-page-header__actions">{extra}</div>}
    </div>
  )
}
