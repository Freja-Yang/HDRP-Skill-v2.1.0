import React from 'react'
import { IconPlus } from '@arco-design/web-react/icon'

// 图片上传网格（典型编辑页 1:9825）：88 方块、主图角标、悬浮操作「删除 / 设为主图」
export default function UploadGrid({ items = [], onAdd, onRemove, onSetMain, addLabel = '点击上传' }) {
  return (
    <div className="hd-upload-grid">
      {items.map((item) => (
        <div
          key={item.id}
          className={`hd-upload-tile${item.isMain ? ' hd-upload-tile--main' : ''}`}
        >
          <span className="hd-upload-tile__name">{item.name}</span>
          {item.isMain && <span className="hd-upload-tile__badge">主图</span>}
          <div className="hd-upload-tile__mask">
            <button
              type="button"
              className="hd-upload-tile__action"
              onClick={() => onRemove?.(item.id)}
            >
              删除
            </button>
            {!item.isMain && (
              <button
                type="button"
                className="hd-upload-tile__action"
                onClick={() => onSetMain?.(item.id)}
              >
                设为主图
              </button>
            )}
          </div>
        </div>
      ))}
      <button
        type="button"
        className="hd-upload-add"
        aria-label={addLabel}
        onClick={onAdd}
      >
        <IconPlus />
        <span>{addLabel}</span>
      </button>
    </div>
  )
}
