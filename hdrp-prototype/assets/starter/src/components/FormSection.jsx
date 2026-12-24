import React from 'react'

// 平铺表单分区（典型编辑页 1:9825）：标题 16/24 semibold + 32px 分区间距，无卡片边框
export default function FormSection({ id, title, subtitle, children }) {
  return (
    <section id={id} className="hd-form-section">
      <div className="hd-form-section__head">
        <h2 className="hd-form-section__title">{title}</h2>
        {subtitle && <p className="hd-form-section__subtitle">{subtitle}</p>}
      </div>
      {children}
    </section>
  )
}
