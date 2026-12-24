import React from 'react'

// 占位横幅（D-003）：业务语义占位必须在页面顶部可见标注
export default function PlaceholderBanner({
  children = '本页面为评审原型，页面中的业务字段与数据均为占位内容，不代表真实业务。',
}) {
  return (
    <div className="hd-placeholder-banner" role="note">
      <span className="hd-placeholder-banner__dot" aria-hidden="true">!</span>
      <span>{children}</span>
    </div>
  )
}
