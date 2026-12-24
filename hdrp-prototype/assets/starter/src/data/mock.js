// 占位数据：业务语义未提供，仅用于评审原型演示，不代表真实业务规则
// ⚠️ 状态枚举采用原型统一口径：待处理 / 审批中 / 已通过 / 已驳回 / 草稿
export const STATUS_MAP = {
  draft: { label: '草稿', tone: 'info' },
  pending: { label: '待处理', tone: 'default' },
  running: { label: '审批中', tone: 'warning' },
  approved: { label: '已通过', tone: 'success' },
  rejected: { label: '已驳回', tone: 'danger' },
}

export const CATEGORIES = ['需求变更', '设计变更', '计划变更', '物料变更']
export const OWNERS = ['王工（占位）', '李工（占位）', '赵工（占位）', '评审用户（占位）']
export const PRIORITIES = ['高', '中', '低']

// 26~13 号用于演示分页（默认 10 条/页，可切换 10/20/50）
const EXTRA_CHANGES = [
  { id: 'CHG-2026-026', name: '主控板丝印信息校对（占位）', category: '设计变更', owner: '王工（占位）', status: 'approved', priority: '低', project: 'X 系列控制器', updatedAt: '2026-12-23 16:20', scope: '硬件设计', reason: '校对主控板丝印版本号与批次信息（占位）。' },
  { id: 'CHG-2026-025', name: '外壳喷涂工艺调整（占位）', category: '物料变更', owner: '赵工（占位）', status: 'pending', priority: '中', project: 'Y 系列终端', updatedAt: '2026-12-23 11:05', scope: '结构件、外观', reason: '调整喷涂工艺以改善外观一致性（占位）。' },
  { id: 'CHG-2026-024', name: '样机评审节点前移（占位）', category: '计划变更', owner: '李工（占位）', status: 'running', priority: '高', project: 'Z 系列模组', updatedAt: '2026-12-23 09:40', scope: '项目计划', reason: '客户要求提前演示样机，评审节点前移一周（占位）。' },
  { id: 'CHG-2026-023', name: '温升测试条件补充（占位）', category: '需求变更', owner: '评审用户（占位）', status: 'draft', priority: '中', project: 'X 系列控制器', updatedAt: '2026-12-22 17:15', scope: '测试用例', reason: '补充高温工况下的温升测试条件（占位）。' },
  { id: 'CHG-2026-022', name: '连接线束长度优化（占位）', category: '设计变更', owner: '王工（占位）', status: 'approved', priority: '中', project: 'Y 系列终端', updatedAt: '2026-12-22 15:30', scope: '线束、装配', reason: '缩短线束长度以降低装配难度（占位）。' },
  { id: 'CHG-2026-021', name: '螺钉规格统一（占位）', category: '物料变更', owner: '赵工（占位）', status: 'running', priority: '低', project: 'Z 系列模组', updatedAt: '2026-12-22 10:12', scope: '结构件', reason: '统一整机螺钉规格，减少物料种类（占位）。' },
  { id: 'CHG-2026-020', name: '试制批次数量调整（占位）', category: '计划变更', owner: '李工（占位）', status: 'rejected', priority: '中', project: 'X 系列控制器', updatedAt: '2026-12-21 17:05', scope: '试制计划', reason: '试制批次由 20 台调整为 30 台（占位）。' },
  { id: 'CHG-2026-019', name: '界面提示语优化（占位）', category: '需求变更', owner: '评审用户（占位）', status: 'pending', priority: '低', project: 'Y 系列终端', updatedAt: '2026-12-21 14:20', scope: '交互文案', reason: '统一报错与提示文案口径（占位）。' },
  { id: 'CHG-2026-018', name: '散热风道复核（占位）', category: '设计变更', owner: '王工（占位）', status: 'running', priority: '高', project: 'X 系列控制器', updatedAt: '2026-12-21 09:35', scope: '热设计', reason: '复核整机散热风道与风扇选型（占位）。' },
  { id: 'CHG-2026-017', name: '包装缓冲材料替换（占位）', category: '物料变更', owner: '赵工（占位）', status: 'pending', priority: '低', project: 'Z 系列模组', updatedAt: '2026-12-20 16:42', scope: '包装、成本', reason: '替换为可回收缓冲材料（占位）。' },
  { id: 'CHG-2026-016', name: '验证阶段排期调整（占位）', category: '计划变更', owner: '李工（占位）', status: 'approved', priority: '中', project: 'Y 系列终端', updatedAt: '2026-12-20 13:18', scope: '验证计划', reason: '可靠性验证与认证测试串行改并行（占位）。' },
  { id: 'CHG-2026-015', name: '接口协议版本升级（占位）', category: '需求变更', owner: '评审用户（占位）', status: 'rejected', priority: '高', project: 'Z 系列模组', updatedAt: '2026-12-20 10:05', scope: '协议、测试用例', reason: '通信接口协议升级到新版本（占位）。' },
  { id: 'CHG-2026-014', name: '标识标签排版调整（占位）', category: '设计变更', owner: '王工（占位）', status: 'approved', priority: '低', project: 'Y 系列终端', updatedAt: '2026-12-19 16:30', scope: '外观标识', reason: '调整铭牌与警示标签排版（占位）。' },
  { id: 'CHG-2026-013', name: '备件清单补充（占位）', category: '物料变更', owner: '赵工（占位）', status: 'draft', priority: '低', project: 'X 系列控制器', updatedAt: '2026-12-19 11:12', scope: '交付件', reason: '补充随机备件清单与包装要求（占位）。' },
]

const BASE_CHANGES = [
  { id: 'CHG-2026-012', name: '主控板供电方案调整（占位）', category: '设计变更', owner: '王工（占位）', status: 'running', priority: '高', project: 'X 系列控制器', updatedAt: '2026-12-22 14:30', scope: '硬件设计、可靠性验证', reason: '原供电方案在高温工况下余量不足，需调整电源模块选型与散热布局。' },
  { id: 'CHG-2026-011', name: '样机试制计划顺延（占位）', category: '计划变更', owner: '李工（占位）', status: 'approved', priority: '中', project: 'X 系列控制器', updatedAt: '2026-12-21 10:15', scope: '项目计划、试制排产', reason: '关键物料到货周期变化，试制节点顺延一周。' },
  { id: 'CHG-2026-010', name: '外壳材质替换评估（占位）', category: '物料变更', owner: '赵工（占位）', status: 'pending', priority: '中', project: 'Y 系列终端', updatedAt: '2026-12-20 16:48', scope: '结构件、成本', reason: '评估替代材质对成本与外观的影响。' },
  { id: 'CHG-2026-009', name: '验收指标口径调整（占位）', category: '需求变更', owner: '评审用户（占位）', status: 'rejected', priority: '高', project: 'Y 系列终端', updatedAt: '2026-12-19 09:20', scope: '需求规格、测试用例', reason: '调整验收指标口径，需同步修订测试用例。' },
  { id: 'CHG-2026-008', name: '连接器选型升级（占位）', category: '设计变更', owner: '王工（占位）', status: 'approved', priority: '低', project: 'Z 系列模组', updatedAt: '2026-12-18 17:05', scope: '硬件设计', reason: '现有连接器供货周期较长，切换为通用型号。' },
  { id: 'CHG-2026-007', name: '测试工装复用方案（占位）', category: '计划变更', owner: '李工（占位）', status: 'draft', priority: '低', project: 'Z 系列模组', updatedAt: '2026-12-18 11:32', scope: '测试计划', reason: '复用既有测试工装，减少新增投入。' },
  { id: 'CHG-2026-006', name: '包装标签信息补充（占位）', category: '物料变更', owner: '赵工（占位）', status: 'pending', priority: '低', project: 'X 系列控制器', updatedAt: '2026-12-17 15:10', scope: '包装、交付件', reason: '补充包装标签中的追溯信息。' },
  { id: 'CHG-2026-005', name: '散热片尺寸优化（占位）', category: '设计变更', owner: '王工（占位）', status: 'running', priority: '中', project: 'Y 系列终端', updatedAt: '2026-12-16 13:45', scope: '结构设计、热设计', reason: '优化散热片尺寸以降低整机重量。' },
  { id: 'CHG-2026-004', name: '里程碑评审频次调整（占位）', category: '计划变更', owner: '评审用户（占位）', status: 'approved', priority: '低', project: 'Z 系列模组', updatedAt: '2026-12-15 09:50', scope: '项目管理', reason: '将里程碑评审调整为双周一次。' },
  { id: 'CHG-2026-003', name: '需求优先级重排（占位）', category: '需求变更', owner: '李工（占位）', status: 'pending', priority: '中', project: 'X 系列控制器', updatedAt: '2026-12-14 16:20', scope: '需求列表', reason: '根据客户反馈重排需求优先级。' },
]

export const CHANGES = [...EXTRA_CHANGES, ...BASE_CHANGES]

// 详情页关联数据（占位）
export const RELATED_ITEMS = [
  { id: 'DOC-2026-031', name: '供电方案设计说明（占位）', type: '设计文档', version: 'V1.2', owner: '王工（占位）', updatedAt: '2026-12-22 11:20' },
  { id: 'TSK-2026-118', name: '电源模块选型验证（占位）', type: '验证任务', version: 'V1.0', owner: '李工（占位）', updatedAt: '2026-12-22 15:05' },
  { id: 'DOC-2026-029', name: '可靠性测试计划（占位）', type: '测试文档', version: 'V2.0', owner: '赵工（占位）', updatedAt: '2026-12-21 09:40' },
  { id: 'TSK-2026-112', name: '散热布局复核（占位）', type: '评审任务', version: 'V1.1', owner: '王工（占位）', updatedAt: '2026-12-20 14:12' },
]

// 详情页操作记录（占位）
export const DETAIL_TIMELINE = [
  { time: '2026-12-22 14:30', title: '提交变更申请', desc: '评审用户（占位）提交了变更申请，进入部门审批', tone: 'brand' },
  { time: '2026-12-22 16:05', title: '部门审批通过', desc: '王工（占位）：方案可行，同意进入下一节点', tone: 'success' },
  { time: '2026-12-23 09:15', title: '技术评审中', desc: '当前节点：技术评审（占位）', tone: 'warning' },
  { time: '待处理', title: '归档', desc: '待技术评审完成后归档（占位）', tone: 'default' },
]

// 审批页流程（占位）
export const APPROVAL_STEPS = [
  { title: '提交申请', time: '2026-12-22 14:30', desc: '评审用户（占位）', tone: 'success' },
  { title: '部门审批', time: '2026-12-22 16:05', desc: '王工（占位）：同意', tone: 'success' },
  { title: '技术评审', time: '当前节点', desc: '等待评审用户（占位）处理', tone: 'brand' },
  { title: '完成', time: '待处理', desc: '评审通过后归档（占位）', tone: 'default' },
]
