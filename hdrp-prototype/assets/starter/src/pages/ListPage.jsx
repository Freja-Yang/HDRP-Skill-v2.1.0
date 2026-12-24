import React from 'react'
import { Table, Button, Input, Select, Popover, Pagination, Message } from '@arco-design/web-react'
import {
  IconPlus,
  IconExport,
  IconUpload,
  IconDelete,
  IconSearch,
  IconFilter,
  IconSettings,
} from '@arco-design/web-react/icon'
import PlaceholderBanner from '../components/PlaceholderBanner.jsx'
import PageTabs from '../components/PageTabs.jsx'
import Toolbar from '../components/Toolbar.jsx'
import TableCard from '../components/TableCard.jsx'
import FormModal from '../components/FormModal.jsx'
import { ChangeStatusTag, StatusTag } from '../components/StatusTag.jsx'
import { CHANGES, CATEGORIES, OWNERS, PRIORITIES } from '../data/mock.js'

const PRIMARY_TABS = [
  { key: 'detail', label: '详细信息' },
  { key: 'team', label: '团队' },
  { key: 'plan', label: '计划' },
]

// 二级页签与状态筛选联动：全部变更 / 待处理 / 审批中 / 已通过 / 已驳回
const SUB_TABS = [
  { key: '', label: '全部变更' },
  { key: 'pending', label: '待处理' },
  { key: 'running', label: '审批中' },
  { key: 'approved', label: '已通过' },
  { key: 'rejected', label: '已驳回' },
]

const STATUS_OPTIONS = [
  { label: '待处理', value: 'pending' },
  { label: '审批中', value: 'running' },
  { label: '已通过', value: 'approved' },
  { label: '已驳回', value: 'rejected' },
  { label: '草稿', value: 'draft' },
]

export default function ListPage({ onNavigate }) {
  const [rows, setRows] = React.useState(CHANGES)
  const [primaryTab, setPrimaryTab] = React.useState('detail')
  const [keyword, setKeyword] = React.useState('')
  const [category, setCategory] = React.useState('')
  const [status, setStatus] = React.useState('')
  const [draftCategory, setDraftCategory] = React.useState('')
  const [draftStatus, setDraftStatus] = React.useState('')
  const [filterVisible, setFilterVisible] = React.useState(false)
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(20)
  const [selectedKeys, setSelectedKeys] = React.useState([])

  const [createVisible, setCreateVisible] = React.useState(false)
  const [deleteTarget, setDeleteTarget] = React.useState(null)
  const [batchDeleteVisible, setBatchDeleteVisible] = React.useState(false)
  const [form, setForm] = React.useState({ name: '', category: '', owner: '', priority: '中', reason: '' })
  const [errors, setErrors] = React.useState({})

  const filtered = rows.filter((r) => {
    const kw = keyword.trim().toLowerCase()
    const hitKw = !kw || r.name.toLowerCase().includes(kw) || r.id.toLowerCase().includes(kw)
    return hitKw && (!category || r.category === category) && (!status || r.status === status)
  })
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)
  const hasActiveFilter = Boolean(category || status)
  const activePrimary = PRIMARY_TABS.find((t) => t.key === primaryTab) || PRIMARY_TABS[0]

  const openFilter = (visible) => {
    if (visible) {
      setDraftCategory(category)
      setDraftStatus(status)
    }
    setFilterVisible(visible)
  }

  const applyFilter = () => {
    setCategory(draftCategory)
    setStatus(draftStatus)
    setPage(1)
    setFilterVisible(false)
  }

  const resetFilter = () => {
    setDraftCategory('')
    setDraftStatus('')
    setCategory('')
    setStatus('')
    setPage(1)
  }

  const openCreate = () => {
    setForm({ name: '', category: '', owner: '', priority: '中', reason: '' })
    setErrors({})
    setCreateVisible(true)
  }

  const submitCreate = () => {
    const next = {}
    if (!form.name.trim()) next.name = '请输入变更名称'
    if (!form.category) next.category = '请选择变更分类'
    if (!form.owner) next.owner = '请选择负责人'
    setErrors(next)
    if (Object.keys(next).length) return

    const nextNo = String(rows.length + 27).padStart(3, '0')
    const row = {
      id: `CHG-2026-${nextNo}`,
      name: form.name.trim(),
      category: form.category,
      owner: form.owner,
      status: 'pending',
      priority: form.priority,
      project: 'X 系列控制器',
      scope: '待补充（占位）',
      reason: form.reason.trim() || '占位：变更原因待补充',
      updatedAt: '2026-12-24 10:00',
    }
    setRows((prev) => [row, ...prev])
    setCreateVisible(false)
    setKeyword('')
    setCategory('')
    setStatus('')
    setPage(1)
    Message.success(`已新建变更 ${row.id}（占位）`)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    setRows((prev) => prev.filter((r) => r.id !== deleteTarget.id))
    setSelectedKeys((prev) => prev.filter((k) => k !== deleteTarget.id))
    Message.success(`已删除 ${deleteTarget.id}（占位）`)
    setDeleteTarget(null)
    setPage(1)
  }

  const confirmBatchDelete = () => {
    if (!selectedKeys.length) return
    setRows((prev) => prev.filter((r) => !selectedKeys.includes(r.id)))
    Message.success(`已删除 ${selectedKeys.length} 条变更（占位）`)
    setSelectedKeys([])
    setBatchDeleteVisible(false)
    setPage(1)
  }

  const columns = [
    {
      title: '序号',
      dataIndex: 'seq',
      width: 64,
      render: (_, record) => {
        const idx = paged.findIndex((r) => r.id === record.id)
        return <span className="hd-num">{String((page - 1) * pageSize + idx + 1).padStart(2, '0')}</span>
      },
    },
    {
      title: '变更编号',
      dataIndex: 'id',
      width: 142,
      render: (v) => <span className="hd-num">{v}</span>,
    },
    {
      title: '变更名称',
      dataIndex: 'name',
      ellipsis: true,
      render: (v) => <span title={v}>{v}</span>,
    },
    {
      title: '分类',
      dataIndex: 'category',
      width: 112,
      render: (v) => <StatusTag tone="brand">{v}</StatusTag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (v) => <ChangeStatusTag status={v} />,
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      width: 136,
    },
    {
      title: '更新时间',
      dataIndex: 'updatedAt',
      width: 164,
      render: (v) => <span className="hd-text-weak hd-num">{v}</span>,
    },
    {
      title: '操作',
      dataIndex: 'op',
      width: 152,
      render: (_, record) => (
        <div className="hd-row-actions">
          <button type="button" className="hd-text-link" onClick={() => onNavigate?.('detail')}>详情</button>
          <button type="button" className="hd-text-link" onClick={() => onNavigate?.('form')}>编辑</button>
          <button type="button" className="hd-text-link hd-text-link--danger" onClick={() => setDeleteTarget(record)}>删除</button>
        </div>
      ),
    },
  ]

  const filterPanel = (
    <div className="hd-filter-panel">
      <div className="hd-filter-grid">
        <div className="hd-filter-field">
          <span className="hd-filter-field__label">变更分类</span>
          <div className="hd-filter-field__control">
            <Select
              allowClear
              aria-label="按分类筛选"
              placeholder="请选择"
              style={{ width: '100%' }}
              value={draftCategory || undefined}
              onChange={(v) => setDraftCategory(v || '')}
              options={CATEGORIES.map((c) => ({ label: c, value: c }))}
            />
          </div>
        </div>
        <div className="hd-filter-field">
          <span className="hd-filter-field__label">处理状态</span>
          <div className="hd-filter-field__control">
            <Select
              allowClear
              aria-label="按状态筛选"
              placeholder="请选择"
              style={{ width: '100%' }}
              value={draftStatus || undefined}
              onChange={(v) => setDraftStatus(v || '')}
              options={STATUS_OPTIONS}
            />
          </div>
        </div>
      </div>
      <div className="hd-filter-actions">
        <Button onClick={() => setFilterVisible(false)}>关闭</Button>
        <Button onClick={resetFilter}>重置</Button>
        <Button type="primary" onClick={applyFilter}>查询</Button>
      </div>
    </div>
  )

  return (
    <>
      <PlaceholderBanner />
      <PageTabs
        title="变更管理（占位）"
        onBack={() => Message.info('返回上一级为占位功能')}
        onEdit={() => Message.info('编辑标题为占位功能')}
        tabs={PRIMARY_TABS}
        activeTab={primaryTab}
        onChange={(key) => setPrimaryTab(key)}
        subTabs={SUB_TABS}
        activeSubTab={status}
        onChangeSub={(key) => {
          setStatus(key)
          setPage(1)
        }}
      />

      {primaryTab !== 'detail' ? (
        <div className="hd-card hd-tab-placeholder">
          <div className="hd-empty">
            <div className="hd-empty__title">{activePrimary.label}信息（占位）</div>
            <div className="hd-empty__desc">该主视图用于演示两级页签切换，业务内容待补充（占位）</div>
          </div>
        </div>
      ) : (
        <>
          <Toolbar>
            <div className="hd-toolbar__left">
              <Button type="primary" icon={<IconPlus />} onClick={openCreate}>新增</Button>
              <Button
                icon={<IconDelete />}
                disabled={!selectedKeys.length}
                onClick={() => setBatchDeleteVisible(true)}
              >
                批量删除{selectedKeys.length ? `（${selectedKeys.length}）` : ''}
              </Button>
              <Button icon={<IconUpload />} onClick={() => Message.info('导入为占位功能')}>导入</Button>
              <Button icon={<IconExport />} onClick={() => Message.info('已导出当前列表（占位）')}>导出</Button>
            </div>
            <div className="hd-toolbar__right">
              <Input
                allowClear
                aria-label="搜索变更名称或编号"
                placeholder="请输入变更名称/编号搜索"
                style={{ width: 240 }}
                suffix={<IconSearch />}
                value={keyword}
                onChange={(v) => {
                  setKeyword(v)
                  setPage(1)
                }}
              />
              <Popover
                trigger="click"
                position="br"
                popupVisible={filterVisible}
                onVisibleChange={openFilter}
                content={filterPanel}
              >
                <Button
                  icon={<IconFilter />}
                  type={hasActiveFilter || filterVisible ? 'outline' : 'default'}
                >
                  筛选
                </Button>
              </Popover>
              <button
                type="button"
                className="hd-icon-btn hd-icon-btn--bordered"
                aria-label="列设置"
                onClick={() => Message.info('列设置为占位功能')}
              >
                <IconSettings />
              </button>
            </div>
          </Toolbar>

          <TableCard>
            <Table
              border={false}
              borderCell={false}
              pagination={false}
              rowKey="id"
              columns={columns}
              data={paged}
              rowSelection={{
                selectedRowKeys: selectedKeys,
                onChange: (keys) => setSelectedKeys(keys),
              }}
              scroll={{ x: 1120 }}
              noDataElement={
                <div className="hd-empty">
                  <div className="hd-empty__title">暂无匹配的变更记录</div>
                  <div className="hd-empty__desc">可调整筛选条件，或新增一条变更（占位）</div>
                </div>
              }
            />
          </TableCard>

          <div className="hd-pagination-row">
            <span className="hd-pagination-total">共 {filtered.length} 条</span>
            <Pagination
              total={filtered.length}
              pageSize={pageSize}
              current={page}
              onChange={(p, ps) => {
                setPage(p)
                setPageSize(ps)
              }}
              sizeCanChange
              sizeOptions={[10, 20, 50]}
              showJumper
            />
          </div>
        </>
      )}

      <FormModal
        visible={createVisible}
        title="新增变更（占位）"
        width={600}
        okText="提交"
        onCancel={() => setCreateVisible(false)}
        onSubmit={submitCreate}
      >
        <div className="hd-form-grid">
          <div className="hd-form-grid__full">
            <label className="hd-field-label" htmlFor="create-name">
              <span className="hd-required">* </span>变更名称
            </label>
            <Input
              id="create-name"
              placeholder="请输入变更名称"
              value={form.name}
              onChange={(v) => setForm((f) => ({ ...f, name: v }))}
              status={errors.name ? 'error' : undefined}
            />
            {errors.name && <div className="hd-field-error">{errors.name}</div>}
          </div>
          <div>
            <label className="hd-field-label" htmlFor="create-category">
              <span className="hd-required">* </span>变更分类
            </label>
            <Select
              id="create-category"
              placeholder="请选择分类"
              style={{ width: '100%' }}
              value={form.category || undefined}
              onChange={(v) => setForm((f) => ({ ...f, category: v }))}
              options={CATEGORIES.map((c) => ({ label: c, value: c }))}
            />
            {errors.category && <div className="hd-field-error">{errors.category}</div>}
          </div>
          <div>
            <label className="hd-field-label" htmlFor="create-owner">
              <span className="hd-required">* </span>负责人
            </label>
            <Select
              id="create-owner"
              placeholder="请选择负责人"
              style={{ width: '100%' }}
              value={form.owner || undefined}
              onChange={(v) => setForm((f) => ({ ...f, owner: v }))}
              options={OWNERS.map((o) => ({ label: o, value: o }))}
            />
            {errors.owner && <div className="hd-field-error">{errors.owner}</div>}
          </div>
          <div>
            <label className="hd-field-label" htmlFor="create-priority">优先级</label>
            <Select
              id="create-priority"
              style={{ width: '100%' }}
              value={form.priority}
              onChange={(v) => setForm((f) => ({ ...f, priority: v }))}
              options={PRIORITIES.map((p) => ({ label: p, value: p }))}
            />
          </div>
          <div className="hd-form-grid__full">
            <label className="hd-field-label" htmlFor="create-reason">变更原因（占位）</label>
            <Input.TextArea
              id="create-reason"
              placeholder="简要说明变更背景与原因（占位）"
              autoSize={{ minRows: 3, maxRows: 5 }}
              value={form.reason}
              onChange={(v) => setForm((f) => ({ ...f, reason: v }))}
            />
          </div>
        </div>
      </FormModal>

      <FormModal
        visible={!!deleteTarget}
        title="删除变更"
        width={400}
        okText="删除"
        okDanger
        onCancel={() => setDeleteTarget(null)}
        onSubmit={confirmDelete}
      >
        <p className="hd-modal-text">
          确定删除「{deleteTarget?.name}」（{deleteTarget?.id}）吗？删除后不可恢复（占位）。
        </p>
      </FormModal>

      <FormModal
        visible={batchDeleteVisible}
        title="批量删除变更"
        width={400}
        okText="确认删除"
        okDanger
        onCancel={() => setBatchDeleteVisible(false)}
        onSubmit={confirmBatchDelete}
      >
        <p className="hd-modal-text">
          确定删除已选中的 {selectedKeys.length} 条变更吗？删除后不可恢复（占位）。
        </p>
      </FormModal>
    </>
  )
}
