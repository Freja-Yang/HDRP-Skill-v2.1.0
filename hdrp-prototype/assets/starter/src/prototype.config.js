// 原型配置：PM 需求确定后，主要改这里与对应页面 / 数据文件
// 结构对齐 Figma《数字化研发平台典型页面》：左侧菜单支持多级分组，顶部自动生成页面标签栏
import ListPage from './pages/ListPage.jsx'
import FormPage from './pages/FormPage.jsx'
import DetailPage from './pages/DetailPage.jsx'
import ApprovalPage from './pages/ApprovalPage.jsx'
import OverlayPage from './pages/OverlayPage.jsx'

export const APP_CONFIG = {
  title: '数字化研发平台',
  logo: 'Hisense',
  user: '评审用户',
  avatar: '用',
}

// 只保留本次原型需要的页面；key 唯一；有 children 的项渲染为可展开分组
// icon 可选值：home / dashboard / project / list / form / detail / approval / overlay / settings（见 AppShell.jsx）
export const PROTOTYPE_PAGES = [
  {
    key: 'group-project',
    label: '项目管理',
    icon: 'project',
    children: [
      { key: 'list', label: '变更列表', icon: 'list', component: ListPage },
      { key: 'form', label: '编辑变更', icon: 'form', component: FormPage },
      { key: 'detail', label: '变更详情', icon: 'detail', component: DetailPage },
      { key: 'approval', label: '变更审批', icon: 'approval', component: ApprovalPage },
      { key: 'overlay', label: '弹窗与浮层', icon: 'overlay', component: OverlayPage },
    ],
  },
]

export const DEFAULT_PAGE = 'list'

// 未实现的占位菜单：字符串或 { label, icon, children: [] }；children 可继续嵌套
// 点击叶子项提示「原型未实现该页面」；菜单结构与 Figma 典型页面一致
export const PLACEHOLDER_NAV = [
  { label: '首页', icon: 'home' },
  {
    label: 'NCD管理',
    icon: 'dashboard',
    children: [
      {
        label: 'N库-用户需求管理',
        children: ['N库用户视图', 'N库需求视图'],
      },
      {
        label: 'N库-系统需求管理',
        children: ['N库系统视图', 'N库系统需求视图'],
      },
    ],
  },
  { label: '需求管理', icon: 'list', children: ['需求列表', '需求评审'] },
  { label: '评审管理', icon: 'approval', children: ['评审任务', '评审记录'] },
  { label: '系统管理', icon: 'settings' },
]
