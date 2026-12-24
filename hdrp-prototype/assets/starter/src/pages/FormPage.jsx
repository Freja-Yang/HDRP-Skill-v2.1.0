import React from 'react'
import { Input, Select, DatePicker, Button, Message } from '@arco-design/web-react'
import PlaceholderBanner from '../components/PlaceholderBanner.jsx'
import FormSection from '../components/FormSection.jsx'
import AnchorNav from '../components/AnchorNav.jsx'
import EditableTable from '../components/EditableTable.jsx'
import UploadGrid from '../components/UploadGrid.jsx'
import ErrorBanner from '../components/ErrorBanner.jsx'
import { CATEGORIES, OWNERS, PRIORITIES } from '../data/mock.js'

const TextArea = Input.TextArea

const ANCHORS = [
  { id: 'form-basic', label: '基本信息' },
  { id: 'form-plan', label: '变更计划' },
  { id: 'form-items', label: '功能清单' },
  { id: 'form-upload', label: '附件图库' },
]

const INITIAL_FORM = {
  name: '主控板供电方案调整（占位）',
  category: '设计变更',
  owner: '王工（占位）',
  priority: '高',
  project: 'X 系列控制器',
  scope: '硬件设计、可靠性验证',
  startDate: '2026-12-22',
  endDate: '2026-12-30',
  stage: '方案设计',
  verify: '测试验证',
  categoryScope: '控制器',
  factory: '青岛工厂（占位）',
  remark: '',
  reason: '原供电方案在高温工况下余量不足，需调整电源模块选型与散热布局（占位）。',
}

const INITIAL_ITEMS = [
  { id: 'row-1', module: '主控模块', feature: '供电管理', point: '支持宽压输入（占位）', type: '修改', impact: '高' },
  { id: 'row-2', module: '结构模块', feature: '外壳', point: '外壳喷涂工艺调整（占位）', type: '修改', impact: '中' },
  { id: 'row-3', module: '包装', feature: '标签', point: '包装标签信息补充（占位）', type: '新增', impact: '低' },
]

const INITIAL_UPLOADS = [
  { id: 'img-1', name: '图1（占位）', isMain: true },
  { id: 'img-2', name: '图2（占位）', isMain: false },
  { id: 'img-3', name: '图3（占位）', isMain: false },
]

const REQUIRED_FIELDS = {
  name: '请输入变更名称',
  category: '请选择变更分类',
  owner: '请选择负责人',
  startDate: '请选择开始日期',
  endDate: '请选择计划完成日期',
  reason: '请填写变更原因',
}

function validateForm(values) {
  const next = {}
  Object.keys(REQUIRED_FIELDS).forEach((key) => {
    if (!String(values[key] || '').trim()) next[key] = REQUIRED_FIELDS[key]
  })
  if (values.startDate && values.endDate && values.startDate > values.endDate) {
    next.endDate = '计划完成日期不能早于开始日期'
  }
  return next
}

function Field({ id, label, required, error, span, children }) {
  const cls = ['hd-field']
  if (span === '2') cls.push('hd-field--span-2')
  if (span === 'full') cls.push('hd-field--full')
  return (
    <div className={cls.join(' ')}>
      <label className="hd-field-label" htmlFor={id}>
        {required && <span className="hd-required">* </span>}
        {label}
      </label>
      <div className={`hd-field-control${error ? ' hd-field-control--error' : ''}`}>
        {children}
      </div>
      {error && <div className="hd-field-error">{error}</div>}
    </div>
  )
}

export default function FormPage({ onNavigate }) {
  const [form, setForm] = React.useState(INITIAL_FORM)
  const [errors, setErrors] = React.useState({})
  const [showError, setShowError] = React.useState(false)
  const [dirty, setDirty] = React.useState(false)
  const [activeAnchor, setActiveAnchor] = React.useState(ANCHORS[0].id)
  const [items, setItems] = React.useState(INITIAL_ITEMS)
  const [itemSeq, setItemSeq] = React.useState(4)
  const [uploads, setUploads] = React.useState(INITIAL_UPLOADS)
  const [uploadSeq, setUploadSeq] = React.useState(4)
  const [refs, setRefs] = React.useState([])
  const [refSeq, setRefSeq] = React.useState(1)

  React.useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main) return undefined
    const onScroll = () => {
      let current = ANCHORS[0].id
      const mainTop = main.getBoundingClientRect().top
      const atBottom = main.scrollTop + main.clientHeight >= main.scrollHeight - 2
      if (atBottom) {
        setActiveAnchor(ANCHORS[ANCHORS.length - 1].id)
        return
      }
      ANCHORS.forEach((anchor) => {
        const el = document.getElementById(anchor.id)
        if (el && el.getBoundingClientRect().top - mainTop <= 120) current = anchor.id
      })
      setActiveAnchor(current)
    }
    main.addEventListener('scroll', onScroll, { passive: true })
    return () => main.removeEventListener('scroll', onScroll)
  }, [])

  const setField = (key, value) => {
    setDirty(true)
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        if (!Object.keys(next).length) setShowError(false)
        return next
      })
    }
  }

  const scrollToSection = (id) => {
    setActiveAnchor(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const updateItem = (id, key, value) => {
    setItems((prev) => prev.map((row) => (row.id === id ? { ...row, [key]: value } : row)))
    setDirty(true)
  }

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: `row-${itemSeq}`, module: '', feature: '', point: '', type: '新增', impact: '中' },
    ])
    setItemSeq((n) => n + 1)
    setDirty(true)
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((row) => row.id !== id))
    setDirty(true)
  }

  const addUpload = () => {
    setUploads((prev) => [
      ...prev,
      { id: `img-${uploadSeq}`, name: `图${uploadSeq}（占位）`, isMain: prev.length === 0 },
    ])
    setUploadSeq((n) => n + 1)
    setDirty(true)
  }

  const removeUpload = (id) => {
    setUploads((prev) => {
      const next = prev.filter((item) => item.id !== id)
      if (next.length && !next.some((item) => item.isMain)) {
        next[0] = { ...next[0], isMain: true }
      }
      return next
    })
    setDirty(true)
  }

  const setMainUpload = (id) => {
    setUploads((prev) => prev.map((item) => ({ ...item, isMain: item.id === id })))
    setDirty(true)
  }

  const addRef = () => {
    setRefs((prev) => [
      ...prev,
      { id: `ref-${refSeq}`, name: `图${refSeq}（占位）`, isMain: prev.length === 0 },
    ])
    setRefSeq((n) => n + 1)
    setDirty(true)
  }

  const removeRef = (id) => {
    setRefs((prev) => {
      const next = prev.filter((item) => item.id !== id)
      if (next.length && !next.some((item) => item.isMain)) {
        next[0] = { ...next[0], isMain: true }
      }
      return next
    })
    setDirty(true)
  }

  const setMainRef = (id) => {
    setRefs((prev) => prev.map((item) => ({ ...item, isMain: item.id === id })))
    setDirty(true)
  }

  const handleSave = () => {
    const next = validateForm(form)
    setErrors(next)
    if (Object.keys(next).length) {
      setShowError(true)
      Message.warning('请先补全必填项')
      const main = document.getElementById('main-content')
      if (main) main.scrollTop = 0
      return
    }
    setShowError(false)
    setDirty(false)
    Message.success(`已保存变更申请「${form.name}」（占位）`)
    onNavigate?.('list')
  }

  const handleDraft = () => {
    setDirty(false)
    Message.success('草稿已暂存（占位）')
  }

  const columns = [
    {
      title: '一级模块',
      dataIndex: 'module',
      width: 150,
      render: (_, record) => (
        <Input
          aria-label={`${record.id} 一级模块`}
          placeholder="请输入"
          value={record.module}
          onChange={(v) => updateItem(record.id, 'module', v)}
        />
      ),
    },
    {
      title: '二级功能',
      dataIndex: 'feature',
      width: 150,
      render: (_, record) => (
        <Input
          aria-label={`${record.id} 二级功能`}
          placeholder="请输入"
          value={record.feature}
          onChange={(v) => updateItem(record.id, 'feature', v)}
        />
      ),
    },
    {
      title: '功能点',
      dataIndex: 'point',
      width: 210,
      render: (_, record) => (
        <Input
          aria-label={`${record.id} 功能点`}
          placeholder="请输入"
          value={record.point}
          onChange={(v) => updateItem(record.id, 'point', v)}
        />
      ),
    },
    {
      title: '变更类型',
      dataIndex: 'type',
      width: 132,
      render: (_, record) => (
        <Select
          aria-label={`${record.id} 变更类型`}
          style={{ width: '100%' }}
          value={record.type}
          onChange={(v) => updateItem(record.id, 'type', v)}
          options={['新增', '修改', '删除'].map((v) => ({ label: v, value: v }))}
        />
      ),
    },
    {
      title: '影响程度',
      dataIndex: 'impact',
      width: 120,
      render: (_, record) => (
        <Select
          aria-label={`${record.id} 影响程度`}
          style={{ width: '100%' }}
          value={record.impact}
          onChange={(v) => updateItem(record.id, 'impact', v)}
          options={['高', '中', '低'].map((v) => ({ label: v, value: v }))}
        />
      ),
    },
    {
      title: '操作',
      dataIndex: 'op',
      width: 84,
      render: (_, record) => (
        <button
          type="button"
          className="hd-text-link"
          onClick={() => removeItem(record.id)}
        >
          删除
        </button>
      ),
    },
  ]

  return (
    <>
      <PlaceholderBanner />
      <div className="hd-form-titlebar">
        <h1 className="hd-form-titlebar__title">编辑变更申请（占位）</h1>
      </div>

      {showError && (
        <ErrorBanner detail={`请检查 ${Object.keys(errors).length} 项必填内容`}>
          校验失败，请修改后重新校验
        </ErrorBanner>
      )}

      <div className="hd-form-layout">
        <div className="hd-form-content">
          <FormSection id="form-basic" title="基本信息">
            <div className="hd-form-grid hd-form-grid--4">
              <Field id="edit-name" label="变更名称" required error={errors.name} span="2">
                <Input
                  id="edit-name"
                  placeholder="请输入变更名称"
                  value={form.name}
                  onChange={(v) => setField('name', v)}
                />
              </Field>
              <Field id="edit-category" label="变更分类" required error={errors.category}>
                <Select
                  id="edit-category"
                  aria-label="变更分类"
                  placeholder="请选择"
                  style={{ width: '100%' }}
                  value={form.category || undefined}
                  onChange={(v) => setField('category', v || '')}
                  options={CATEGORIES.map((c) => ({ label: c, value: c }))}
                />
              </Field>
              <Field id="edit-owner" label="负责人" required error={errors.owner}>
                <Select
                  id="edit-owner"
                  aria-label="负责人"
                  placeholder="请选择"
                  style={{ width: '100%' }}
                  value={form.owner || undefined}
                  onChange={(v) => setField('owner', v || '')}
                  options={OWNERS.map((o) => ({ label: o, value: o }))}
                />
              </Field>
              <Field id="edit-priority" label="优先级">
                <Select
                  aria-label="优先级"
                  style={{ width: '100%' }}
                  value={form.priority}
                  onChange={(v) => setField('priority', v)}
                  options={PRIORITIES.map((p) => ({ label: p, value: p }))}
                />
              </Field>
              <Field id="edit-project" label="关联项目">
                <Input
                  id="edit-project"
                  placeholder="请输入关联项目"
                  value={form.project}
                  onChange={(v) => setField('project', v)}
                />
              </Field>
              <Field id="edit-scope" label="影响范围" span="2">
                <Input
                  id="edit-scope"
                  placeholder="例如：硬件设计、可靠性验证（占位）"
                  value={form.scope}
                  onChange={(v) => setField('scope', v)}
                />
              </Field>
            </div>
          </FormSection>

          <FormSection id="form-plan" title="变更计划">
            <div className="hd-form-grid hd-form-grid--4">
              <Field id="edit-start" label="开始日期" required error={errors.startDate}>
                <DatePicker
                  id="edit-start"
                  aria-label="开始日期"
                  style={{ width: '100%' }}
                  placeholder="选择日期"
                  format="YYYY-MM-DD"
                  value={form.startDate || undefined}
                  onChange={(v) => setField('startDate', v || '')}
                />
              </Field>
              <Field id="edit-end" label="计划完成日期" required error={errors.endDate}>
                <DatePicker
                  id="edit-end"
                  aria-label="计划完成日期"
                  style={{ width: '100%' }}
                  placeholder="选择日期"
                  format="YYYY-MM-DD"
                  value={form.endDate || undefined}
                  onChange={(v) => setField('endDate', v || '')}
                />
              </Field>
              <Field id="edit-stage" label="实施阶段">
                <Select
                  id="edit-stage"
                  aria-label="实施阶段"
                  style={{ width: '100%' }}
                  value={form.stage}
                  onChange={(v) => setField('stage', v)}
                  options={['概念验证', '方案设计', '样机试制', '批量导入'].map((v) => ({ label: v, value: v }))}
                />
              </Field>
              <Field id="edit-verify" label="验证方式">
                <Select
                  id="edit-verify"
                  aria-label="验证方式"
                  style={{ width: '100%' }}
                  value={form.verify}
                  onChange={(v) => setField('verify', v)}
                  options={['内部评审', '测试验证', '试点运行'].map((v) => ({ label: v, value: v }))}
                />
              </Field>
              <Field id="edit-category-scope" label="涉及品类">
                <Input
                  id="edit-category-scope"
                  placeholder="请输入"
                  value={form.categoryScope}
                  onChange={(v) => setField('categoryScope', v)}
                />
              </Field>
              <Field id="edit-factory" label="目标工厂">
                <Input
                  id="edit-factory"
                  placeholder="请输入"
                  value={form.factory}
                  onChange={(v) => setField('factory', v)}
                />
              </Field>
              <Field id="edit-remark" label="备注" span="2">
                <Input
                  id="edit-remark"
                  placeholder="选填，补充说明（占位）"
                  value={form.remark}
                  onChange={(v) => setField('remark', v)}
                />
              </Field>
              <Field id="edit-reason" label="变更原因" required error={errors.reason} span="full">
                <TextArea
                  id="edit-reason"
                  placeholder="说明变更背景、必要性与影响（占位）"
                  autoSize={{ minRows: 4, maxRows: 7 }}
                  showWordLimit
                  maxLength={200}
                  value={form.reason}
                  onChange={(v) => setField('reason', v)}
                />
              </Field>
            </div>
          </FormSection>

          <FormSection id="form-items" title="功能清单">
            <EditableTable
              columns={columns}
              data={items}
              onAdd={addItem}
              addLabel="新增一行"
              scroll={{ x: 860 }}
            />
          </FormSection>

          <FormSection id="form-upload" title="附件图库">
            <div className="hd-upload-block">
              <h3 className="hd-subsection-title">设计图（占位）</h3>
              <UploadGrid
                items={uploads}
                onAdd={addUpload}
                onRemove={removeUpload}
                onSetMain={setMainUpload}
              />
            </div>
            <div className="hd-upload-block">
              <h3 className="hd-subsection-title">外观参考图（占位）</h3>
              <UploadGrid
                items={refs}
                onAdd={addRef}
                onRemove={removeRef}
                onSetMain={setMainRef}
              />
            </div>
          </FormSection>
        </div>

        <AnchorNav items={ANCHORS} activeId={activeAnchor} onSelect={scrollToSection} />
      </div>

      <div className="hd-form-footer">
        <span className="hd-text-weak">{dirty ? '有未保存的修改' : '尚未修改'}</span>
        <div className="hd-form-footer__actions">
          <Button onClick={() => onNavigate?.('list')}>取消</Button>
          <Button onClick={handleDraft}>暂存</Button>
          <Button type="primary" onClick={handleSave}>保存</Button>
        </div>
      </div>
    </>
  )
}
