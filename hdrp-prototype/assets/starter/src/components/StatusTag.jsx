import React from 'react'
import { STATUS_MAP } from '../data/mock.js'

export function StatusTag({ tone = 'default', children }) {
  return <span className={`hd-tag hd-tag--${tone}`}>{children}</span>
}

// 状态字典映射：页面只传 status key，颜色集中由 mock.js 的 STATUS_MAP 控制
export function ChangeStatusTag({ status }) {
  const item = STATUS_MAP[status] || { label: status || '未知', tone: 'default' }
  return <StatusTag tone={item.tone}>{item.label}</StatusTag>
}
