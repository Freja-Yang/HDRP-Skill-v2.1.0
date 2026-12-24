import React from 'react'
import { Button, Input, Message, Alert } from '@arco-design/web-react'
import PageHeader from '../components/PageHeader.jsx'
import PlaceholderBanner from '../components/PlaceholderBanner.jsx'
import SectionCard from '../components/SectionCard.jsx'
import FormModal from '../components/FormModal.jsx'
import { ChangeStatusTag, StatusTag } from '../components/StatusTag.jsx'
import { CHANGES, APPROVAL_STEPS } from '../data/mock.js'

const TextArea = Input.TextArea

function DescItem({ label, children, full = false }) {
  return (
    <div className={`hd-desc-item${full ? ' hd-desc-item--full' : ''}`}>
      <div className="hd-desc-item__label">{label}</div>
      <div className="hd-desc-item__value">{children}</div>
    </div>
  )
}

export default function ApprovalPage({ onNavigate }) {
  const data = CHANGES[0]
  const [status, setStatus] = React.useState('running')
  const [modal, setModal] = React.useState(null) // 'approve' | 'reject' | null
  const [opinion, setOpinion] = React.useState('')
  const [rejectReason, setRejectReason] = React.useState('')
  const [rejectError, setRejectError] = React.useState('')

  const processed = status === 'approved' || status === 'rejected'

  const steps = APPROVAL_STEPS.map((step) => {
    if (processed && step.title === '技术评审') {
      return status === 'approved'
        ? { ...step, time: '2026-12-24 10:00', desc: `评审用户（占位）：${opinion.trim() || '同意'}`, tone: 'success' }
        : { ...step, time: '2026-12-24 10:00', desc: `评审用户（占位）：驳回 - ${rejectReason.trim()}`, tone: 'danger' }
    }
    if (processed && step.title === '完成') {
      return status === 'approved'
        ? { ...step, time: '2026-12-24 10:00', desc: '审批通过，已归档（占位）', tone: 'success' }
        : { ...step, time: '待处理', desc: '已驳回，待申请人修改后重新提交（占位）', tone: 'default' }
    }
    return step
  })

  function openApprove() {
    setOpinion('')
    setModal('approve')
  }

  function openReject() {
    setRejectReason('')
    setRejectError('')
    setModal('reject')
  }

  function submitApprove() {
    setStatus('approved')
    setModal(null)
    Message.success('已同意该变更申请（占位）')
  }

  function submitReject() {
    if (!rejectReason.trim()) {
      setRejectError('请填写驳回原因')
      return
    }
    setStatus('rejected')
    setModal(null)
    Message.success('已驳回该变更申请（占位）')
  }

  return (
    <>
      <PlaceholderBanner>
        本页面为评审原型，审批流程、节点、人员与时限均为占位内容，不代表真实审批规则。
      </PlaceholderBanner>
      <PageHeader
        title="变更审批（占位）"
        subtitle={`${data.id} · ${data.name}`}
        onBack={() => onNavigate?.('detail')}
        extra={
          <>
            <ChangeStatusTag status={status} />
            <Button onClick={() => onNavigate?.('detail')}>查看详情</Button>
          </>
        }
      />

      {processed && (
        <Alert
          className="hd-alert"
          type={status === 'approved' ? 'success' : 'error'}
          content={status === 'approved'
            ? '本审批单已处理：已同意（占位）。如需修改，请在新会话或重新发起后演示。'
            : `本审批单已处理：已驳回（占位）。驳回原因：${rejectReason.trim()}`}
        />
      )}

      <div className="hd-approval-layout">
        <div className="hd-approval-main">
          <SectionCard title="申请摘要" subtitle="占位数据，仅用于展示审批信息层次">
            <div className="hd-desc-grid">
              <DescItem label="变更编号"><span className="hd-num">{data.id}</span></DescItem>
              <DescItem label="变更分类"><StatusTag tone="brand">{data.category}</StatusTag></DescItem>
              <DescItem label="申请人">评审用户（占位）</DescItem>
              <DescItem label="负责人">{data.owner}</DescItem>
              <DescItem label="关联项目">{data.project}</DescItem>
              <DescItem label="优先级">{data.priority}</DescItem>
              <DescItem label="变更范围" full>{data.scope}</DescItem>
              <DescItem label="变更原因" full>{data.reason}</DescItem>
            </div>
          </SectionCard>

          <SectionCard title="审批说明（占位）" subtitle="以下提示为原型占位文案">
            <p className="hd-paragraph">
              请重点评估变更范围、计划影响与验证方案是否完整。审批意见将记录到流程中（仅前端模拟，不落库）。
            </p>
            <div className="hd-note">
              <span className="hd-note__label">附件</span>
              <span>供电方案设计说明_V1.2.pdf（占位）</span>
              <Button size="mini" onClick={() => Message.info('原型不提供真实下载（占位）')}>下载</Button>
            </div>
          </SectionCard>
        </div>

        <aside className="hd-approval-side">
          <SectionCard title="审批流程" subtitle="当前节点：技术评审（占位）">
            <ol className="hd-timeline hd-timeline--compact">
              {steps.map((step) => (
                <li key={step.title} className="hd-timeline__item">
                  <span className={`hd-timeline__dot hd-timeline__dot--${step.tone}`} aria-hidden="true" />
                  <div className="hd-timeline__content">
                    <div className="hd-timeline__head">
                      <span className="hd-timeline__title">{step.title}</span>
                      <span className="hd-timeline__time hd-num">{step.time}</span>
                    </div>
                    <div className="hd-timeline__desc">{step.desc}</div>
                  </div>
                </li>
              ))}
            </ol>
          </SectionCard>
        </aside>
      </div>

      <div className="hd-action-bar">
        <div className="hd-action-bar__hint">
          {processed ? '当前审批单已处理完成（占位）' : '请确认申请信息后选择同意或驳回（占位）'}
        </div>
        <div className="hd-action-bar__actions">
          <Button disabled={processed} onClick={() => Message.info('已转交给其他评审人（占位）')}>转交</Button>
          <Button status="danger" disabled={processed} onClick={openReject}>驳回</Button>
          <Button type="primary" disabled={processed} onClick={openApprove}>同意</Button>
        </div>
      </div>

      <FormModal
        visible={modal === 'approve'}
        title="确认同意（占位）"
        width={400}
        okText="同意"
        onCancel={() => setModal(null)}
        onSubmit={submitApprove}
      >
        <p className="hd-modal-text">确认同意「{data.name}」吗？同意后将进入下一流程节点（占位）。</p>
        <label className="hd-field-label" htmlFor="approve-opinion">审批意见（选填）</label>
        <TextArea
          id="approve-opinion"
          placeholder="可填写审批意见（占位）"
          autoSize={{ minRows: 3, maxRows: 5 }}
          value={opinion}
          onChange={setOpinion}
        />
      </FormModal>

      <FormModal
        visible={modal === 'reject'}
        title="驳回申请（占位）"
        width={400}
        okText="确认驳回"
        okDanger
        onCancel={() => setModal(null)}
        onSubmit={submitReject}
      >
        <p className="hd-modal-text">驳回后申请人需修改并重新提交（占位）。</p>
        <label className="hd-field-label" htmlFor="reject-reason">驳回原因 <span className="hd-required">*</span></label>
        <TextArea
          id="reject-reason"
          placeholder="请填写驳回原因（必填）"
          autoSize={{ minRows: 3, maxRows: 5 }}
          value={rejectReason}
          status={rejectError ? 'error' : undefined}
          onChange={(v) => {
            setRejectReason(v)
            if (rejectError) setRejectError('')
          }}
        />
        {rejectError && <div className="hd-field-error">{rejectError}</div>}
      </FormModal>
    </>
  )
}
