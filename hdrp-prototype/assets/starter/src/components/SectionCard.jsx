import React from 'react'

export default function SectionCard({ title, subtitle, extra, children, className = '' }) {
  return (
    <section className={`hd-card hd-section-card ${className}`.trim()}>
      {(title || extra) && (
        <div className="hd-section-card__head">
          <div>
            {title && <h2 className="hd-section-card__title">{title}</h2>}
            {subtitle && <p className="hd-section-card__subtitle">{subtitle}</p>}
          </div>
          {extra && <div className="hd-section-card__extra">{extra}</div>}
        </div>
      )}
      <div className="hd-section-card__body">{children}</div>
    </section>
  )
}
