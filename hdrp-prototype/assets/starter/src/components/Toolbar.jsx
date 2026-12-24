import React from 'react'

export default function Toolbar({ children, className = '' }) {
  return <div className={`hd-toolbar ${className}`.trim()}>{children}</div>
}

export function ToolbarSpacer() {
  return <div className="hd-toolbar__spacer" />
}
