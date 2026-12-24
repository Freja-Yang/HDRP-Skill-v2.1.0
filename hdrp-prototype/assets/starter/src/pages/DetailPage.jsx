import React from 'react'
import { Tabs, Table, Button, Message } from '@arco-design/web-react'
import PageHeader from '../components/PageHeader.jsx'
import PlaceholderBanner from '../components/PlaceholderBanner.jsx'
import SectionCard from '../components/SectionCard.jsx'
import TableCard from '../components/TableCard.jsx'
import { ChangeStatusTag, StatusTag } from '../components/StatusTag.jsx'
import { CHANGES, RELATED_ITEMS, DETAIL_TIMELINE } from '../data/mock.js'

const TabPane = Tabs.TabPane

function DescItem({ label, children, full = false }) {
  return (
    <div className={`hd-desc-item${full ? ' hd-desc-item--full' : ''}`}>
      <div className="hd-desc-item__label">{label}</div>
      <div className="hd-desc-item__value">{children}</div>
    </div>
  )
}

export default function DetailPage({ onNavigate }) {
  const [tab, setTab] = React.useState('basic')
  const data = CHANGES[0]

  const relatedColumns = [
    { title: '关联编号', dataIndex: 'id', width: 142, render: (v) => <span className="hd-num">{v}</span> },
    { title: '名称', dataIndex: 'name', ellipsis: true },
    { title: '类型', dataIndex: 'type', width: 112, render: (v) => <StatusTag tone="info">{v}</StatusTag> },
    { title: '版本', dataIndex: 'version', width: 80 },
    { title: '负责人', dataIndex: 'owner', width: 136 },
    { title: '更新时间', dataIndex: 'updatedAt', width: 164, render: (v) => <span className="hd-text-weak hd-num">{v}</span> },
  ]

  return (
    <>
      <PlaceholderBanner />
      <PageHeader
        title="变更详情（占位）"
        subtitle={`${data.id} · 以下详情、关联数据与记录均为占位内容`}
        onBack={() => onNavigate?.('list')}
        extra={
          <>
            <Button onClick={() => Message.success('已复制变更编号（占位）')}>复制编号</Button>
            <Button onClick={() => Message.info('已导出变更详情（占位）')}>导出</Button>
            <Button type="primary" onClick={() => onNavigate?.('approval')}>发起审批</Button>
          </>
        }
      />

      <SectionCard>
        <div className="hd-detail-title-row">
          <div>
            <h2 className="hd-detail-name">{data.name}</h2>
            <div className="hd-detail-meta">
              <span className="hd-num">{data.id}</span>
              <span className="hd-detail-divider" aria-hidden="true">·</span>
              <span>{data.project}</span>
              <ChangeStatusTag status={data.status} />
              <StatusTag tone="brand">{data.category}</StatusTag>
            </div>
          </div>
        </div>
        <div className="hd-kpi-grid">
          <div className="hd-kpi">
            <div className="hd-kpi__label">负责人</div>
            <div className="hd-kpi__value">{data.owner}</div>
          </div>
          <div className="hd-kpi">
            <div className="hd-kpi__label">优先级</div>
            <div className="hd-kpi__value">{data.priority}</div>
          </div>
          <div className="hd-kpi">
            <div className="hd-kpi__label">当前阶段</div>
            <div className="hd-kpi__value">技术评审（占位）</div>
          </div>
          <div className="hd-kpi">
            <div className="hd-kpi__label">最近更新</div>
            <div className="hd-kpi__value hd-num">{data.updatedAt}</div>
          </div>
        </div>
      </SectionCard>

      <SectionCard className="hd-tabs-card">
        <Tabs activeTab={tab} onChange={setTab} className="hd-tabs">
          <TabPane key="basic" title="基本信息">
            <div className="hd-desc-grid">
              <DescItem label="变更编号"><span className="hd-num">{data.id}</span></DescItem>
              <DescItem label="变更分类"><StatusTag tone="brand">{data.category}</StatusTag></DescItem>
              <DescItem label="关联项目">{data.project}</DescItem>
              <DescItem label="负责人">{data.owner}</DescItem>
              <DescItem label="优先级">{data.priority}</DescItem>
              <DescItem label="处理状态"><ChangeStatusTag status={data.status} /></DescItem>
              <DescItem label="变更范围" full>{data.scope}</DescItem>
              <DescItem label="变更原因" full>{data.reason}</DescItem>
              <DescItem label="附件" full>
                <div className="hd-attachment-row">
                  <span className="hd-attachment">供电方案设计说明_V1.2.pdf（占位）</span>
                  <Button size="mini" onClick={() => Message.info('原型不提供真实下载（占位）')}>下载</Button>
                </div>
              </DescItem>
            </div>
          </TabPane>

          <TabPane key="related" title={`关联数据（${RELATED_ITEMS.length}）`}>
            <div className="hd-tab-toolbar">
              <span className="hd-text-weak">关联文档与任务均为占位数据</span>
              <span className="hd-space" />
              <Button size="small" onClick={() => Message.info('已导出关联数据（占位）')}>导出</Button>
            </div>
            <TableCard>
              <Table
                border={false}
                borderCell={false}
                pagination={false}
                rowKey="id"
                columns={relatedColumns}
                data={RELATED_ITEMS}
                scroll={{ x: 860 }}
              />
            </TableCard>
          </TabPane>

          <TabPane key="history" title="操作记录">
            <ol className="hd-timeline">
              {DETAIL_TIMELINE.map((item) => (
                <li key={item.title} className="hd-timeline__item">
                  <span className={`hd-timeline__dot hd-timeline__dot--${item.tone}`} aria-hidden="true" />
                  <div className="hd-timeline__content">
                    <div className="hd-timeline__head">
                      <span className="hd-timeline__title">{item.title}</span>
                      <span className="hd-timeline__time hd-num">{item.time}</span>
                    </div>
                    <div className="hd-timeline__desc">{item.desc}</div>
                  </div>
                </li>
              ))}
            </ol>
          </TabPane>
        </Tabs>
      </SectionCard>
    </>
  )
}
