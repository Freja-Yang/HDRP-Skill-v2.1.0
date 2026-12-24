import React from 'react'
import { Button, Input, Select, Table, Message, Alert } from '@arco-design/web-react'
import PageHeader from '../components/PageHeader.jsx'
import PlaceholderBanner from '../components/PlaceholderBanner.jsx'
import SectionCard from '../components/SectionCard.jsx'
import TableCard from '../components/TableCard.jsx'
import FormModal from '../components/FormModal.jsx'
import { ChangeStatusTag, StatusTag } from '../components/StatusTag.jsx'
import { CHANGES, CATEGORIES, OWNERS } from '../data/mock.js'

const TextArea = Input.TextArea

export default function OverlayPage() {
  const [modal, setModal] = React.useState(null) // confirm | form | large | danger | null
  const [quickForm, setQuickForm] = React.useState({ name: '', category: '', owner: '', remark: '' })
  const [errors, setErrors] = React.useState({})

  const openQuick = () => {
    setQuickForm({ name: '', category: '', owner: '', remark: '' })
    setErrors({})
    setModal('form')
  }

  const submitQuick = () => {
    const next = {}
    if (!quickForm.name.trim()) next.name = '请输入名称'
    if (!quickForm.category) next.category = '请选择分类'
    if (!quickForm.owner) next.owner = '请选择负责人'
    setErrors(next)
    if (Object.keys(next).length) return
    setModal(null)
    Message.success(`已创建「${quickForm.name.trim()}」（占位）`)
  }

  const columns = [
    { title: '变更编号', dataIndex: 'id', width: 142, render: (v) => <span className="hd-num">{v}</span> },
    { title: '变更名称', dataIndex: 'name', ellipsis: true },
    { title: '分类', dataIndex: 'category', width: 112, render: (v) => <StatusTag tone="brand">{v}</StatusTag> },
    { title: '状态', dataIndex: 'status', width: 100, render: (v) => <ChangeStatusTag status={v} /> },
    { title: '负责人', dataIndex: 'owner', width: 136 },
  ]

  return (
    <>
      <PlaceholderBanner />
      <PageHeader
        title="弹窗与浮层（占位）"
        subtitle="演示规范内的 4 种浮层用法：确认、表单、大内容与危险操作；点击卡片按钮体验"
      />

      <div className="hd-overlay-grid">
        <SectionCard title="确认弹窗" subtitle="400 宽 · 适合提交确认、状态变更确认">
          <p className="hd-paragraph">轻量二次确认，只包含说明与主次操作，不承载复杂表单。</p>
          <Button type="primary" onClick={() => setModal('confirm')}>打开确认弹窗</Button>
        </SectionCard>

        <SectionCard title="表单弹窗" subtitle="600 宽 · 适合快速新建、编辑少量字段">
          <p className="hd-paragraph">字段较少的新建/编辑场景，提交前做必填校验，成功后给出结果提示。</p>
          <Button onClick={openQuick}>打开表单弹窗</Button>
        </SectionCard>

        <SectionCard title="大内容弹窗" subtitle="900 宽 · 适合列表选择、批量导入结果">
          <p className="hd-paragraph">内容较多时在弹窗内部滚动，不把页面撑高；宽度不超过 936。</p>
          <Button onClick={() => setModal('large')}>打开大内容弹窗</Button>
        </SectionCard>

        <SectionCard title="危险确认弹窗" subtitle="400 宽 · 删除、停用等破坏性操作">
          <p className="hd-paragraph">危险操作使用红色确认按钮，并明确不可恢复的后果。</p>
          <Button status="danger" onClick={() => setModal('danger')}>打开删除确认</Button>
        </SectionCard>
      </div>

      <SectionCard title="规范提示" subtitle="原型内置约束">
        <Alert
          className="hd-alert"
          type="info"
          content="同一时间只打开一个弹窗；弹窗内不重复嵌套弹窗；确认类弹窗宽度 400，表单 600/760，大内容 900/936。"
        />
      </SectionCard>

      <FormModal
        visible={modal === 'confirm'}
        title="提交审核"
        width={400}
        okText="确认提交"
        onCancel={() => setModal(null)}
        onSubmit={() => {
          setModal(null)
          Message.success('已提交审核（占位）')
        }}
      >
        <p className="hd-modal-text">确定提交当前内容进入审核吗？提交后在审核完成前不可修改（占位）。</p>
      </FormModal>

      <FormModal
        visible={modal === 'form'}
        title="快速新建（占位）"
        width={600}
        okText="创建"
        onCancel={() => setModal(null)}
        onSubmit={submitQuick}
      >
        <div className="hd-form-grid">
          <div className="hd-form-grid__full">
            <label className="hd-field-label" htmlFor="quick-name">名称 <span className="hd-required">*</span></label>
            <Input
              id="quick-name"
              placeholder="请输入名称"
              value={quickForm.name}
              status={errors.name ? 'error' : undefined}
              onChange={(v) => setQuickForm((f) => ({ ...f, name: v }))}
            />
            {errors.name && <div className="hd-field-error">{errors.name}</div>}
          </div>
          <div>
            <label className="hd-field-label" htmlFor="quick-category">分类 <span className="hd-required">*</span></label>
            <Select
              id="quick-category"
              placeholder="请选择分类"
              style={{ width: '100%' }}
              value={quickForm.category || undefined}
              onChange={(v) => setQuickForm((f) => ({ ...f, category: v }))}
              options={CATEGORIES.map((c) => ({ label: c, value: c }))}
            />
            {errors.category && <div className="hd-field-error">{errors.category}</div>}
          </div>
          <div>
            <label className="hd-field-label" htmlFor="quick-owner">负责人 <span className="hd-required">*</span></label>
            <Select
              id="quick-owner"
              placeholder="请选择负责人"
              style={{ width: '100%' }}
              value={quickForm.owner || undefined}
              onChange={(v) => setQuickForm((f) => ({ ...f, owner: v }))}
              options={OWNERS.map((o) => ({ label: o, value: o }))}
            />
            {errors.owner && <div className="hd-field-error">{errors.owner}</div>}
          </div>
          <div className="hd-form-grid__full">
            <label className="hd-field-label" htmlFor="quick-remark">备注（选填）</label>
            <TextArea
              id="quick-remark"
              placeholder="补充说明（占位）"
              autoSize={{ minRows: 3, maxRows: 5 }}
              value={quickForm.remark}
              onChange={(v) => setQuickForm((f) => ({ ...f, remark: v }))}
            />
          </div>
        </div>
      </FormModal>

      <FormModal
        visible={modal === 'large'}
        title="选择关联变更（占位）"
        width={900}
        okText="确认选择"
        onCancel={() => setModal(null)}
        onSubmit={() => {
          setModal(null)
          Message.success('已选择关联变更（占位）')
        }}
      >
        <p className="hd-modal-text">以下为待关联的变更列表示例（占位数据），内容超出时在弹窗内滚动。</p>
        <TableCard>
          <Table
            border={false}
            borderCell={false}
            pagination={false}
            rowKey="id"
            columns={columns}
            data={CHANGES.slice(0, 6)}
            scroll={{ x: 760 }}
          />
        </TableCard>
      </FormModal>

      <FormModal
        visible={modal === 'danger'}
        title="删除变更申请"
        width={400}
        okText="确认删除"
        okDanger
        onCancel={() => setModal(null)}
        onSubmit={() => {
          setModal(null)
          Message.success('已删除（占位）')
        }}
      >
        <p className="hd-modal-text">
          确定删除「{CHANGES[0].name}」（{CHANGES[0].id}）吗？删除后不可恢复（占位）。
        </p>
      </FormModal>
    </>
  )
}
