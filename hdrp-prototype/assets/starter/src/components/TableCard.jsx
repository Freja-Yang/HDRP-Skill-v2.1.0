import React from 'react'

// 表格外层卡片：白底 + 1px 边框 + 4 圆角；表格本身行高 40（见 hd-overrides.css）
export default function TableCard({ children, className = '' }) {
  return (
    <section className={`hd-card hd-table-card ${className}`.trim()}>
      <div className="hd-table-scroll">{children}</div>
    </section>
  )
}
