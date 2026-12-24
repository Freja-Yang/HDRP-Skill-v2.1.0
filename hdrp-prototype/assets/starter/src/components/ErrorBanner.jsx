import React from 'react'

// 校验失败横幅（典型页面 38:43546）：通栏浅红底 + 红色感叹图标
export default function ErrorBanner({ children, detail }) {
  return (
    <div className="hd-error-banner" role="alert">
      <span className="hd-error-banner__icon" aria-hidden="true">!</span>
      <span className="hd-error-banner__text">
        {children}{detail ? `（${detail}）` : ''}
      </span>
    </div>
  )
}
