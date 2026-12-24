import React from 'react'
import { Button, Table } from '@arco-design/web-react'
import { IconPlus } from '@arco-design/web-react/icon'
import TableCard from './TableCard.jsx'

// 表单内可编辑表格：沿用 40 行高表格 + 下方「+ 新增一行」按钮
export default function EditableTable({
  columns,
  data,
  rowKey = 'id',
  onAdd,
  addLabel = '新增一行',
  pagination = false,
  scroll,
  className = '',
}) {
  return (
    <div className={`hd-editable-table ${className}`.trim()}>
      <TableCard>
        <Table
          border={false}
          borderCell={false}
          pagination={pagination}
          rowKey={rowKey}
          columns={columns}
          data={data}
          scroll={scroll}
        />
      </TableCard>
      {onAdd && (
        <Button className="hd-editable-table__add" icon={<IconPlus />} onClick={onAdd}>
          {addLabel}
        </Button>
      )}
    </div>
  )
}
