import { NavVO, otherUrl } from '@/common/nav'

import { tableNavConfig } from './modules/table'

export const navConfigList: NavVO[] = [
  { title: '切换 v4.x 旧版文档', icon: 'vxe-icon-swap', linkUrl: '/v4_old', linkTarget: '_self' },
  {
    i18nKey: 'app.aside.menu.demoTitle',
    icon: 'vxe-icon-click-button',
    isExpand: true,
    children: [
      { i18nKey: 'app.aside.menu.demoList', routerLink: { name: 'DemoListPreview' } },
      { i18nKey: 'app.aside.menu.demoProduct', routerLink: { name: 'DemoProductPreview' } },
      { i18nKey: 'app.aside.menu.demoRealTime', routerLink: { name: 'DemoRealTimeReview' } },
      { i18nKey: 'app.aside.menu.demoCompare', routerLink: { name: 'DemoComparePreview' } },
      { i18nKey: 'app.aside.menu.demoTree', routerLink: { name: 'DemoTreePreview' } },
      { i18nKey: 'app.aside.menu.demoCrud', routerLink: { name: 'DemoCrudPreview' } },
      { i18nKey: 'plugins.base.nav.demoGroupSummary', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_pivot_table_table_custom_agg_drag_values' }, query: { previewPath: '%2FextendPivotTable%2Fgrid%2Fcustom%2FaggDragValues' } } },
      { i18nKey: 'plugins.base.nav.demoClip', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_cell_area_demo_clip' }, query: { previewPath: '%2FextendCellArea%2Fdemo%2Fclip' } } },
      { i18nKey: 'plugins.base.nav.demoChart', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_cell_area_demo_chart' }, query: { previewPath: '%2FextendCellArea%2Fdemo%2Fchart' } } },
      { i18nKey: 'plugins.base.nav.demoExcel', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_cell_area_demo_excel' }, query: { previewPath: '%2FextendCellArea%2Fdemo%2Fexcel' } } }
    ]
  },
  {
    i18nKey: 'app.aside.menu.guide',
    icon: 'vxe-icon-rich-text',
    isExpand: true,
    children: [
      {
        i18nKey: 'app.aside.menu.fullInsrall',
        children: [
          { i18nKey: 'app.aside.menu.globalInstall', routerLink: { name: 'StartUIInstall' } },
          { i18nKey: 'app.aside.menu.lazyUseGlobal', routerLink: { name: 'StartUIUseGlobal' } },
          { i18nKey: 'app.aside.menu.lazyUseImport', routerLink: { name: 'StartUIUseImport' } },
          { i18nKey: 'app.aside.menu.useGlobalCDN', routerLink: { name: 'StartUICDN' } },
          { i18nKey: 'app.aside.menu.useTableSingleCDN', routerLink: { name: 'StartTableSingleCDN' } }
          // { title: '后台管理系统模板', isTemplate: true, linkUrl: 'https://vxeui.com/admin-template/', linkTarget: '_blank' }
        ]
      },
      {
        i18nKey: 'app.aside.menu.useTableInsrall',
        children: [
          { i18nKey: 'app.aside.menu.globalInstall', routerLink: { name: 'StartTableInstall' } },
          { i18nKey: 'app.aside.menu.lazyUseGlobal', routerLink: { name: 'StartTableUseGlobal' } },
          { i18nKey: 'app.aside.menu.lazyUseImport', routerLink: { name: 'StartTableUseImport' } },
          { i18nKey: 'app.aside.menu.useGlobalCDN', routerLink: { name: 'StartTableCDN' } },
          { i18nKey: 'app.aside.menu.useTableSingleCDN', routerLink: { name: 'StartTableSingleCDN' } }
          // { title: '使用第三方 UI 库', isPlugin: true, linkUrl: `${otherUrl}/#/plugin-render-element/grid/edit/el-input`, linkTarget: '_blank' }
        ]
      },
      {
        i18nKey: 'app.aside.menu.useGanttInsrall',
        children: [
          { i18nKey: 'app.aside.menu.globalInstall', routerLink: { name: 'StartGanttInstall' } },
          // { i18nKey: 'app.aside.menu.lazyUseGlobal', routerLink: { name: 'StartGanttUseGlobal' } },
          // { i18nKey: 'app.aside.menu.lazyUseImport', routerLink: { name: 'StartGanttUseImport' } },
          { i18nKey: 'app.aside.menu.useGlobalCDN', routerLink: { name: 'StartGanttCDN' } }
        ]
      },
      {
        i18nKey: 'app.aside.menu.useDesignInsrall',
        children: [
          { i18nKey: 'app.aside.menu.globalInstall', routerLink: { name: 'StartDesignInstall' } },
          // { i18nKey: 'app.aside.menu.lazyUseGlobal', routerLink: { name: 'StartDesignUseGlobal' } },
          // { i18nKey: 'app.aside.menu.lazyUseImport', routerLink: { name: 'StartDesignUseImport' } },
          { i18nKey: 'app.aside.menu.useGlobalCDN', routerLink: { name: 'StartDesignCDN' } }
          // { title: '使用第三方 UI 库', isPlugin: true, linkUrl: `${otherUrl}/#/plugin-render-element/form-design/renderView`, linkTarget: '_blank' },
          // { title: '可视化设计器模板', isTemplate: true, linkUrl: 'https://vxeui.com/design-template/', linkTarget: '_blank' }
        ]
      },
      { i18nKey: 'app.aside.menu.globalConfig', routerLink: { name: 'StartConfig' } },
      { i18nKey: 'app.aside.menu.globalTheme', routerLink: { name: 'StartTheme' } },
      { i18nKey: 'app.aside.menu.globalIcon', routerLink: { name: 'StartIcons' } },
      { i18nKey: 'app.aside.menu.globalZIndex', routerLink: { name: 'StartUseZIndex' } },
      {
        i18nKey: 'app.aside.menu.i18n',
        children: [
          { i18nKey: 'app.aside.menu.configI18n', routerLink: { name: 'StartI18n' } },
          { i18nKey: 'app.aside.menu.configTranslate', routerLink: { name: 'StartTranslate' } },
          { i18nKey: 'app.aside.menu.configI18nCDN', routerLink: { name: 'StartI18nCDN' } }
        ]
      },
      { i18nKey: 'app.aside.menu.globalPermission', routerLink: { name: 'StartPermission' } },
      { i18nKey: 'app.aside.menu.globalSkill', routerLink: { name: 'StartSkill' } },
      { i18nKey: 'app.aside.menu.globalScrollbar', routerLink: { name: 'StartScrollbar' } }
    ]
  },
  {
    i18nKey: 'app.aside.menu.tools',
    icon: 'vxe-icon-tools',
    children: [
      { i18nKey: 'app.aside.menu.clipboard', routerLink: { name: 'ToolClipboard' } },
      { i18nKey: 'app.aside.menu.functions', linkUrl: 'https://util.vxeui.com', linkTarget: '_blank' }
    ]
  },
  ...(tableNavConfig.children || []),
  {
    title: 'API',
    icon: 'vxe-icon-doc-search',
    isExpand: true,
    children: []
  }
]
