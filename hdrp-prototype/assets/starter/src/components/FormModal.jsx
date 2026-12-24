import React from 'react'
import { Modal, Button } from '@arco-design/web-react'

// 统一弹窗壳：宽度只取 400/600/760/900/936；底部操作右对齐，主操作在右
export default function FormModal({
  visible,
  title,
  width = 600,
  onCancel,
  onSubmit,
  okText = '确定',
  cancelText = '取消',
  okDanger = false,
  confirmLoading = false,
  children,
}) {
  return (
    <Modal
      className="hd-modal"
      visible={visible}
      title={title}
      style={{ width }}
      onCancel={onCancel}
      unmountOnExit
      maskClosable={false}
      footer={
        <div className="hd-modal-footer">
          <Button onClick={onCancel}>{cancelText}</Button>
          <Button
            type="primary"
            status={okDanger ? 'danger' : undefined}
            loading={confirmLoading}
            onClick={onSubmit}
          >
            {okText}
          </Button>
        </div>
      }
    >
      <div className="hd-modal-body">{children}</div>
    </Modal>
  )
}
