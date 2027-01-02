import { NavVO, otherUrl, vxeVersion } from '@/common/nav'
import { gridNavConfig } from './grid'

export const tableNavConfig: NavVO = {
  // 表格
  i18nKey: 'app.compNames.table',
  icon: 'vxe-icon-table',
  children: [
    {
      // Table 基础表格
      i18nKey: 'app.compMenu.tableTableTitle',
      icon: 'vxe-icon-table',
      children: [
        { title: 'Table API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'table' } }, keywords: 'vxe-table' },
        { title: 'Colgroup API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'colgroup' } } },
        { title: 'Column API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'column' } } },
        { title: 'Toolbar API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'toolbar' } } },
        {
          // 基础功能
          i18nKey: 'app.compMenu.tableBasicFeatures',
          children: [
            // 基础
            { i18nKey: 'app.compMenu.tableBaseBasic', routerLink: { name: 'ComponentTableBaseBasic' } },
            // 尺寸大小
            { i18nKey: 'app.compMenu.tableBaseSize', routerLink: { name: 'ComponentTableBaseSize' }, keywords: 'size' },
            // 行主键
            { i18nKey: 'app.compMenu.tableBaseRowKey', routerLink: { name: 'ComponentTableBaseRowKey' }, keywords: 'key-field' },
            // 数据类型
            { i18nKey: 'app.compMenu.tableBaseData', routerLink: { name: 'ComponentTableBaseData' }, keywords: 'data' },
            // 表尾数据
            { i18nKey: 'app.compMenu.tableBaseFooter', routerLink: { name: 'ComponentTableBaseFooter' }, keywords: 'show-footer,footer-data' },
            // 空数据提示
            { i18nKey: 'app.compMenu.tableBaseEmpty', routerLink: { name: 'ComponentTableBaseEmpty' }, keywords: 'empty-text' },
            // 边框
            { i18nKey: 'app.compMenu.tableBaseBorder', routerLink: { name: 'ComponentTableBaseBorder' }, keywords: 'border' },
            // 圆角
            { i18nKey: 'app.compMenu.tableBaseRound', routerLink: { name: 'ComponentTableBaseRound' }, keywords: 'round' },
            // { i18nKey: 'app.aside.menu.tablePadding', routerLink: { name: 'ComponentTableBasePadding' } },
            // 对齐方式
            { i18nKey: 'app.compMenu.tableBaseAlign', routerLink: { name: 'ComponentTableBaseAlign' }, keywords: '对齐,align' },
            // 隐藏列
            { i18nKey: 'app.compMenu.tableBaseVisible', routerLink: { name: 'ComponentTableBaseVisible' }, keywords: '显示,隐藏,visible' },
            // 设置列宽
            { i18nKey: 'app.compMenu.tableBaseWidth', routerLink: { name: 'ComponentTableBaseWidth' }, keywords: '宽度,列宽' },
            // 设置最小列宽
            { i18nKey: 'app.compMenu.tableBaseMinWidth', routerLink: { name: 'ComponentTableBaseMinWidth' }, keywords: '最小宽度,最小列宽' },
            // 设置最大列宽
            { i18nKey: 'app.compMenu.tableBaseMaxWidth', routerLink: { name: 'ComponentTableBaseMaxWidth' }, keywords: '最大宽度,最大列宽' },
            // 自适应列宽
            { i18nKey: 'app.compMenu.tableBaseAutoWidth', routerLink: { name: 'ComponentTableBaseAutoWidth' }, keywords: '宽度,自适应列宽,width,auto' },
            // 自适应单元格高度
            { i18nKey: 'app.compMenu.tableBaseAutoBreak', routerLink: { name: 'ComponentTableBaseAutoBreak' } },
            // 溢出隐藏
            { i18nKey: 'app.compMenu.tableBaseOverflow', routerLink: { name: 'ComponentTableBaseOverflow' }, keywords: 'show-overflow,show-header-overflow,show-footer-overflow' },
            // 文本提示
            { i18nKey: 'app.compMenu.tableBaseTooltip', routerLink: { name: 'ComponentTableBaseTooltip' }, keywords: 'tooltip' },
            // { i18nKey: 'app.aside.menu.tableScrollStyle', routerLink: { name: 'ComponentTableBaseScrollStyle' } },
            // 斑马线样式
            { i18nKey: 'app.compMenu.tableBaseStripe', routerLink: { name: 'ComponentTableBaseStripe' }, keywords: 'stripe' },
            // 单元格样式
            { i18nKey: 'app.compMenu.tableBaseStyle', routerLink: { name: 'ComponentTableBaseStyle' }, keywords: 'cell-class-name,row-class-name' },
            // 动态样式
            { i18nKey: 'app.compMenu.tableBaseDynamicStyle', routerLink: { name: 'ComponentTableBaseDynamicStyle' }, keywords: 'cell-style,row-style' },
            // 隐藏表头
            { i18nKey: 'app.compMenu.tableBaseHeader', routerLink: { name: 'ComponentTableBaseHeader' }, keywords: 'show-header' },
            // 高亮列
            { i18nKey: 'app.compMenu.tableBaseCurrentColumn', routerLink: { name: 'ComponentTableBaseCurrentColumn' }, keywords: 'isCurrent' },
            // 高亮行
            { i18nKey: 'app.compMenu.tableBaseCurrentRow', routerLink: { name: 'ComponentTableBaseCurrentRow' }, keywords: 'isCurrent' },
            // 拖拽调整列宽
            { i18nKey: 'app.compMenu.tableBaseHeaderResizable', routerLink: { name: 'ComponentTableBaseHeaderResizable' }, keywords: 'resizable' },
            // 表格最小高度
            { i18nKey: 'app.compMenu.tableBaseHeaderMinHeight', routerLink: { name: 'ComponentTableBaseHeaderMinHeight' }, keywords: 'min-height' },
            // 表格高度
            { i18nKey: 'app.compMenu.tableBaseHeight', routerLink: { name: 'ComponentTableBaseHeight' }, keywords: 'height' },
            // 表格最大高度
            { i18nKey: 'app.compMenu.tableBaseMaxHeight', routerLink: { name: 'ComponentTableBaseMaxHeight' }, keywords: 'max-height' },
            // 表格响应式高度
            { i18nKey: 'app.compMenu.tableBaseAutoHeight', routerLink: { name: 'ComponentTableBaseAutoHeight' }, keywords: '自适应高度,sync-resize,auto-resize' },
            // 设置列高
            { i18nKey: 'app.compMenu.tableBaseColumnHeight', routerLink: { name: 'ComponentTableBaseColumnHeight' }, keywords: 'height' },
            // 设置行高
            { i18nKey: 'app.compMenu.tableBaseRowHeight', routerLink: { name: 'ComponentTableBaseRowHeight' }, keywords: 'height' },
            // 冻结列
            { i18nKey: 'app.compMenu.tableBaseFixed', routerLink: { name: 'ComponentTableBaseFixed' }, keywords: 'fixed' },
            // 冻结表头和列
            { i18nKey: 'app.compMenu.tableBaseFixedFull', routerLink: { name: 'ComponentTableBaseFixedFull' }, keywords: 'fixed,height' },
            // 分组表头
            { i18nKey: 'app.compMenu.tableBaseGroup', routerLink: { name: 'ComponentTableBaseGroup' }, keywords: 'colgroup' },
            // 排序
            { i18nKey: 'app.compMenu.tableBaseSort', routerLink: { name: 'ComponentTableBaseSort' }, keywords: 'sortable' },
            // 筛选
            { i18nKey: 'app.compMenu.tableBaseFilter', routerLink: { name: 'ComponentTableBaseFilter' }, keywords: 'filters' },
            // 加载中
            { i18nKey: 'app.compMenu.tableBaseLoading', routerLink: { name: 'ComponentTableBaseLoading' }, keywords: 'loading' },
            // 格式化内容
            { i18nKey: 'app.compMenu.tableBaseFormat', routerLink: { name: 'ComponentTableBaseFormat' }, keywords: 'formatter' },
            // 序号
            { i18nKey: 'app.compMenu.tableBaseSeq', routerLink: { name: 'ComponentTableBaseSeq' }, keywords: 'seq' },
            // 单选框
            { i18nKey: 'app.compMenu.tableBaseRadio', routerLink: { name: 'ComponentTableBaseRadio' }, keywords: 'radio' },
            // 复选框
            { i18nKey: 'app.compMenu.tableBaseSelection', routerLink: { name: 'ComponentTableBaseSelection' }, keywords: 'checkbox' },
            // 标题前缀图标
            { i18nKey: 'app.compMenu.tableBaseTitlePrefix', routerLink: { name: 'ComponentTableBaseTitlePrefix' }, keywords: 'title-prefix' },
            // 标题后缀图标
            { i18nKey: 'app.compMenu.tableBaseTitleSuffix', routerLink: { name: 'ComponentTableBaseTitleSuffix' }, keywords: 'title-suffix' },
            // HTML 类型
            { i18nKey: 'app.compMenu.tableBaseHtml', routerLink: { name: 'ComponentTableBaseHtml' }, keywords: 'html' },
            // 权限码
            { i18nKey: 'app.compMenu.tableBasePermissionCode', routerLink: { name: 'ComponentTableBasePermissionCode' } },
            // 完整案例
            { i18nKey: 'app.compMenu.tableBaseFull', routerLink: { name: 'ComponentTableBaseFull' } }
          ]
        },
        {
          // 单元格合并
          i18nKey: 'app.compMenu.tableCellMerge',
          children: [
            // 将多行进行合并
            { i18nKey: 'app.compMenu.tableMergeRow', routerLink: { name: 'ComponentTableMergeRow' } },
            // 将多列进行合并
            { i18nKey: 'app.compMenu.tableMergeColumn', routerLink: { name: 'ComponentTableMergeColumn' } },
            // 合并行与列
            { i18nKey: 'app.compMenu.tableMergeAll', routerLink: { name: 'ComponentTableMergeAll' } },
            // 表尾合并
            { i18nKey: 'app.compMenu.tableMergeFooter', routerLink: { name: 'ComponentTableMergeFooter' } },
            // 实现横向合并树
            { i18nKey: 'app.compMenu.tableMergeHorizontal', routerLink: { name: 'ComponentTableMergeHorizontal' } },
            // 快捷键合并
            { i18nKey: 'app.compMenu.tableShortcutMerge', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_merge' }, query: { previewPath: '%2FextendCellArea%2Ftable%2Fbase%2Fmerge' } } }
          ]
        },
        {
          // 表尾数据
          i18nKey: 'app.compMenu.tableFooterData',
          children: [
            // 是否启用表尾
            { i18nKey: 'app.compMenu.tableFooterShowFooter', routerLink: { name: 'ComponentTableFooterShowFooter' } },
            // 标准结构
            { i18nKey: 'app.compMenu.tableFooterFooterData', routerLink: { name: 'ComponentTableFooterFooterData' } },
            // 自定义数据方法
            { i18nKey: 'app.compMenu.tableFooterFooterMethod', routerLink: { name: 'ComponentTableFooterFooterMethod' } },
            // 格式化表尾内容
            { i18nKey: 'app.compMenu.tableFooterFooterFormat', routerLink: { name: 'ComponentTableFooterFooterFormat' } },
            // 自定义插槽模板
            { i18nKey: 'app.compMenu.tableFooterTemplate', routerLink: { name: 'ComponentTableFooterTemplate' } }
          ]
        },
        {
          // 单选框
          i18nKey: 'app.compMenu.tableRadio',
          children: [
            // 高亮选择行
            { i18nKey: 'app.compMenu.tableRadioHighlight', routerLink: { name: 'ComponentTableRadioHighlight' } },
            // 禁用
            { i18nKey: 'app.compMenu.tableRadioCheckMethod', routerLink: { name: 'ComponentTableRadioCheckMethod' } },
            // 显示隐藏
            { i18nKey: 'app.compMenu.tableRadioVisibleMethod', routerLink: { name: 'ComponentTableRadioVisibleMethod' } },
            // 自定义模板
            { i18nKey: 'app.compMenu.tableRadioTemplate', routerLink: { name: 'ComponentTableRadioTemplate' } }
          ]
        },
        {
          // 复选框
          i18nKey: 'app.compMenu.tableCheckbox',
          children: [
            // 高亮选择行
            { i18nKey: 'app.compMenu.tableCheckboxHighlight', routerLink: { name: 'ComponentTableCheckboxHighlight' } },
            // 绑定字段
            { i18nKey: 'app.compMenu.tableCheckboxField', routerLink: { name: 'ComponentTableCheckboxField' } },
            // 禁用
            { i18nKey: 'app.compMenu.tableCheckboxCheckMethod', routerLink: { name: 'ComponentTableCheckboxCheckMethod' } },
            // 显示隐藏
            { i18nKey: 'app.compMenu.tableCheckboxVisibleMethod', routerLink: { name: 'ComponentTableCheckboxVisibleMethod' } },
            // 鼠标滑动范围选择
            { i18nKey: 'app.compMenu.tableCheckboxRange', routerLink: { name: 'ComponentTableCheckboxRange' } },
            // 按键批量范围选择
            { i18nKey: 'app.compMenu.tableCheckboxBatch', routerLink: { name: 'ComponentTableCheckboxBatch' } },
            // 自定义模板
            { i18nKey: 'app.compMenu.tableCheckboxTemplate', routerLink: { name: 'ComponentTableCheckboxTemplate' } },
            // 单元格选择-复选框
            { i18nKey: 'app.compMenu.tableCellSelectCheckbox', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_checkbox' }, query: { previewPath: '%2FextendCellArea%2Ftable%2Fbase%2Fcheckbox' } } }
          ]
        },
        {
          // 排序
          i18nKey: 'app.compMenu.tableSort',
          children: [
            // 数据排序
            { i18nKey: 'app.compMenu.tableSortBase', routerLink: { name: 'ComponentTableSortBase' } },
            // 多字段排序
            { i18nKey: 'app.compMenu.tableSortMultiple', routerLink: { name: 'ComponentTableSortMultiple' } },
            // 触发方式
            { i18nKey: 'app.compMenu.tableSortTrigger', routerLink: { name: 'ComponentTableSortTrigger' } },
            // 自定义轮询
            { i18nKey: 'app.compMenu.tableSortOrders', routerLink: { name: 'ComponentTableSortOrders' } },
            // 按钮控制
            { i18nKey: 'app.compMenu.tableSortAllowBtn', routerLink: { name: 'ComponentTableSortAllowBtn' } },
            // 设置默认排序
            { i18nKey: 'app.compMenu.tableSortDefaultSort', routerLink: { name: 'ComponentTableSortDefaultSort' } },
            // 设置值的类型
            { i18nKey: 'app.compMenu.tableSortSortType', routerLink: { name: 'ComponentTableSortSortType' } },
            // 自定义排序方法
            { i18nKey: 'app.compMenu.tableSortSortMethod', routerLink: { name: 'ComponentTableSortSortMethod' } },
            // 服务端排序
            { i18nKey: 'app.compMenu.tableSortRemote', routerLink: { name: 'ComponentTableSortRemote' } },
            // 手动操作排序
            { i18nKey: 'app.compMenu.tableSortSetSort', routerLink: { name: 'ComponentTableSortSetSort' } }
          ]
        },
        {
          // 列宽调整
          i18nKey: 'app.compMenu.tableColumnWidthResize',
          children: [
            // 拖拽模式
            { i18nKey: 'app.compMenu.tableColResizableMode', routerLink: { name: 'ComponentTableColResizableMode' } },
            // 分组列头
            { i18nKey: 'app.compMenu.tableColResizableGroup', routerLink: { name: 'ComponentTableColResizableGroup' } },
            // 冻结列
            { i18nKey: 'app.compMenu.tableColResizableFixed', routerLink: { name: 'ComponentTableColResizableFixed' } }
          ]
        },
        {
          // 列拖拽
          i18nKey: 'app.compMenu.tableColumnDrag',
          children: [
            // 拖拽调整列顺序
            { i18nKey: 'app.compMenu.tableColDragSort', routerLink: { name: 'ComponentTableColDragSort' } },
            // 冻结列
            { i18nKey: 'app.compMenu.tableColDragFixed', routerLink: { name: 'ComponentTableColDragFixed' } },
            // 自定义图标
            { i18nKey: 'app.compMenu.tableColDragIcon', routerLink: { name: 'ComponentTableColDragIcon' } },
            // 拖拽辅助样式
            { i18nKey: 'app.compMenu.tableColDragShowGuidesStatus', routerLink: { name: 'ComponentTableColDragShowGuidesStatus' } },
            // 分组表头
            { i18nKey: 'app.compMenu.tableColDragGroup', routerLink: { name: 'ComponentTableColDragGroup' } },
            // 触发方式
            { i18nKey: 'app.compMenu.tableColDragTrigger', routerLink: { name: 'ComponentTableColDragTrigger' } },
            // 拖拽事件
            { i18nKey: 'app.compMenu.tableColDragEvents', routerLink: { name: 'ComponentTableColDragEvents' } },
            // 禁用按钮
            { i18nKey: 'app.compMenu.tableColDragDisabledMethod', routerLink: { name: 'ComponentTableColDragDisabledMethod' } },
            // 按钮可视
            { i18nKey: 'app.compMenu.tableColDragVisibleMethod', routerLink: { name: 'ComponentTableColDragVisibleMethod' } },
            // 拖拽拦截
            { i18nKey: 'app.compMenu.tableColDragDragMethod', routerLink: { name: 'ComponentTableColDragDragMethod' } }
          ]
        },
        {
          // 行高调整
          i18nKey: 'app.compMenu.tableRowHeightResize',
          children: [
            // 行高拖拽
            { i18nKey: 'app.compMenu.tableRowResizableBase', routerLink: { name: 'ComponentTableRowResizableBase' } },
            // 冻结列
            { i18nKey: 'app.compMenu.tableRowResizableFixed', routerLink: { name: 'ComponentTableRowResizableFixed' } },
            // 树结构
            { i18nKey: 'app.compMenu.tableRowResizableTree', routerLink: { name: 'ComponentTableRowResizableTree' } },
            // 拖拽按钮位置
            { i18nKey: 'app.compMenu.tableRowResizableRowResize', routerLink: { name: 'ComponentTableRowResizableRowResize' } },
            // 手动操作行高
            { i18nKey: 'app.compMenu.tableRowResizableManual', routerLink: { name: 'ComponentTableRowResizableManual' } }
          ]
        },
        {
          // 行拖拽
          i18nKey: 'app.compMenu.tableRowDrag',
          children: [
            // 拖拽调整行顺序
            { i18nKey: 'app.compMenu.tableRowDragSort', routerLink: { name: 'ComponentTableRowDragSort' } },
            // 冻结列
            { i18nKey: 'app.compMenu.tableRowDragFixed', routerLink: { name: 'ComponentTableRowDragFixed' } },
            // 自定义图标
            { i18nKey: 'app.compMenu.tableRowDragIcon', routerLink: { name: 'ComponentTableRowDragIcon' } },
            // 拖拽辅助样式
            { i18nKey: 'app.compMenu.tableRowDragShowGuidesStatus', routerLink: { name: 'ComponentTableRowDragShowGuidesStatus' } },
            // 触发方式
            { i18nKey: 'app.compMenu.tableRowDragTrigger', routerLink: { name: 'ComponentTableRowDragTrigger' } },
            {
              // 树结构
              i18nKey: 'app.compMenu.tableTree',
              children: [
                // 树拖拽
                { i18nKey: 'app.compMenu.tableRowDragTreeBase', routerLink: { name: 'ComponentTableRowDragTreeBase' } },
                // 跨层级拖拽
                { i18nKey: 'app.compMenu.tableRowDragTreeCossDrag', routerLink: { name: 'ComponentTableRowDragTreeCossDrag' } },
                // 自己拖拽给自己子级
                { i18nKey: 'app.compMenu.tableRowDragTreeSelfToChildDrag', routerLink: { name: 'ComponentTableRowDragTreeSelfToChildDrag' } },
                // 拖拽成子级
                { i18nKey: 'app.compMenu.tableRowDragTreeToChildDrag', routerLink: { name: 'ComponentTableRowDragTreeToChildDrag' } },
                // 拖拽辅助样式
                { i18nKey: 'app.compMenu.tableRowDragTreeShowGuidesStatus', routerLink: { name: 'ComponentTableRowDragTreeShowGuidesStatus' } },
                // 拖拽二次确认
                { i18nKey: 'app.compMenu.tableRowDragTreeDragMethod', routerLink: { name: 'ComponentTableRowDragTreeDragMethod' } },
                // 懒加载
                { i18nKey: 'app.compMenu.tableRowDragTreeLazy', routerLink: { name: 'ComponentTableRowDragTreeLazy' } }
              ]
            },
            // 拖拽事件
            { i18nKey: 'app.compMenu.tableRowDragEvents', routerLink: { name: 'ComponentTableRowDragEvents' } },
            // 禁用按钮
            { i18nKey: 'app.compMenu.tableRowDragDisabledMethod', routerLink: { name: 'ComponentTableRowDragDisabledMethod' } },
            // 按钮可视
            { i18nKey: 'app.compMenu.tableRowDragVisibleMethod', routerLink: { name: 'ComponentTableRowDragVisibleMethod' } },
            // 拖拽拦截
            { i18nKey: 'app.compMenu.tableRowDragDragMethod', routerLink: { name: 'ComponentTableRowDragDragMethod' } }
          ]
        },
        {
          // 筛选
          i18nKey: 'app.compMenu.tableFilter',
          children: [
            // 数据筛选
            { i18nKey: 'app.compMenu.tableFilterBase', routerLink: { name: 'ComponentTableFilterBase' } },
            // 服务端筛选
            { i18nKey: 'app.compMenu.tableFilterRemote', routerLink: { name: 'ComponentTableFilterRemote' } },
            // 树结构
            { i18nKey: 'app.compMenu.tableFilterTree', routerLink: { name: 'ComponentTableFilterTree' } },
            // 手动弹出
            { i18nKey: 'app.compMenu.tableFilterManual', routerLink: { name: 'ComponentTableFilterManual' } },
            // 手动筛选
            { i18nKey: 'app.compMenu.tableFilterSetFilter', routerLink: { name: 'ComponentTableFilterSetFilter' } },
            {
              // 浮动筛选
              i18nKey: 'app.compMenu.tableFloatingFilter',
              children: [
                { title: 'VxeInput', routerLink: { name: 'ComponentTableFilterFloatingVxeInput' } },
                { title: 'VxeNumberInput', routerLink: { name: 'ComponentTableFilterFloatingVxeNumberInput' } },
                { title: 'VxeSelect', routerLink: { name: 'ComponentTableFilterFloatingVxeSelect' } },
                { title: 'VxeDatePicker', routerLink: { name: 'ComponentTableFilterFloatingVxeDatePicker' } },
                // 完整筛选
                { i18nKey: 'app.compMenu.tableFilterFloatingFull', routerLink: { name: 'ComponentTableFilterFloatingFull' } },
                // 自定义插槽模板
                { i18nKey: 'app.compMenu.tableFilterFloatingTemplate', routerLink: { name: 'ComponentTableFilterFloatingTemplate' } }
              ]
            },
            // 输入筛选
            { i18nKey: 'app.compMenu.tableInputFilter', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'filters_complex_input_table_complex_string_filter' }, query: { previewPath: '%2FfiltersComplexInput%2Ftable%2Fcomplex%2FstringFilter' } } },
            // 组合筛选
            { i18nKey: 'app.compMenu.tableCombinationFilter', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'filters_combination_table_combination_string_filter' }, query: { previewPath: '%2FfiltersCombination%2Ftable%2Fcombination%2FstringFilter' } } }
          ]
        },
        {
          // 行分组
          i18nKey: 'app.compMenu.tableRowGroup',
          children: [
            // 行分组
            { i18nKey: 'app.compMenu.tableRowGroupBasic', routerLink: { name: 'ComponentTableRowGroupBasic' } },
            // 按多字个列进行分组
            { i18nKey: 'app.compMenu.tableRowGroupGroupFields', routerLink: { name: 'ComponentTableRowGroupGroupFields' } },
            // 显示分组统计
            { i18nKey: 'app.compMenu.tableRowGroupTotal', routerLink: { name: 'ComponentTableRowGroupTotal' } },
            // 显示多列合计
            { i18nKey: 'app.compMenu.tableRowGroupCount', routerLink: { name: 'ComponentTableRowGroupCount' } },
            // 自定义合并
            { i18nKey: 'app.compMenu.tableRowGroupSpanMethod', routerLink: { name: 'ComponentTableRowGroupSpanMethod' } },
            // 手动操作
            { i18nKey: 'app.compMenu.tableRowGroupHandleSet', routerLink: { name: 'ComponentTableRowGroupHandleSet' } },
            {
              // 自定义插槽模板
              i18nKey: 'app.compMenu.tableCustomSlotTemplate',
              children: [
                // 自定义分组列内容模板
                { i18nKey: 'app.compMenu.tableRowGroupTemplateGroupContent', routerLink: { name: 'ComponentTableRowGroupTemplateGroupContent' } }
                // { i18nKey: 'app.aside.menu.tableCustomGroupColumnAggregateTemplate', routerLink: { name: 'ComponentTableRowGroupTemplateGroupValues' } }
              ]
            },
            // 分组汇总
            { i18nKey: 'app.compMenu.tableGroupSummary', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_pivot_table_table_aggregation_row_group_summary' }, query: { previewPath: '%2FextendPivotTable%2Ftable%2Faggregation%2FrowGroupSummary' } } }
          ]
        },
        {
          // 展开行
          i18nKey: 'app.compMenu.tableExpandRow',
          children: [
            // 基础使用
            { i18nKey: 'app.compMenu.tableExpandBasic', routerLink: { name: 'ComponentTableExpandBasic' } },
            // 展开容器内间距
            { i18nKey: 'app.compMenu.tableExpandPadding', routerLink: { name: 'ComponentTableExpandPadding' } },
            // 自定义图标
            { i18nKey: 'app.compMenu.tableExpandIcon', routerLink: { name: 'ComponentTableExpandIcon' } },
            // 展开容器高度
            { i18nKey: 'app.compMenu.tableExpandHeight', routerLink: { name: 'ComponentTableExpandHeight' } },
            // 使用冻结列
            { i18nKey: 'app.compMenu.tableExpandFixed', routerLink: { name: 'ComponentTableExpandFixed' } },
            // 触发方式
            { i18nKey: 'app.compMenu.tableExpandTrigger', routerLink: { name: 'ComponentTableExpandTrigger' } },
            // 懒加载
            { i18nKey: 'app.compMenu.tableExpandLazy', routerLink: { name: 'ComponentTableExpandLazy' } },
            // 展开按钮的显示隐藏
            { i18nKey: 'app.compMenu.tableExpandVisibleMethod', routerLink: { name: 'ComponentTableExpandVisibleMethod' } },
            // 展开与关闭的控制
            { i18nKey: 'app.compMenu.tableExpandToggleMethod', routerLink: { name: 'ComponentTableExpandToggleMethod' } },
            // 实现展开子表格
            { i18nKey: 'app.compMenu.tableExpandChildTable', routerLink: { name: 'ComponentTableExpandChildTable' } }
          ]
        },
        {
          // 右键菜单
          i18nKey: 'app.compMenu.tableContextMenu',
          children: [
            // 表头菜单
            { i18nKey: 'app.compMenu.tableMenuHeader', routerLink: { name: 'ComponentTableMenuHeader' } },
            // 单元格菜单
            { i18nKey: 'app.compMenu.tableMenuBody', routerLink: { name: 'ComponentTableMenuBody' } },
            // 表尾菜单
            { i18nKey: 'app.compMenu.tableMenuFooter', routerLink: { name: 'ComponentTableMenuFooter' } },
            // 自定义前缀
            { i18nKey: 'app.compMenu.tableMenuPrefixConfig', routerLink: { name: 'ComponentTableMenuPrefixConfig' } },
            // 自定义后缀
            { i18nKey: 'app.compMenu.tableMenuSuffixConfig', routerLink: { name: 'ComponentTableMenuSuffixConfig' } },
            // 完整右键菜单
            { i18nKey: 'app.compMenu.tableMenuFull', routerLink: { name: 'ComponentTableMenuFull' } },
            // 同步权限控制
            { i18nKey: 'app.compMenu.tableMenuPrivilege', routerLink: { name: 'ComponentTableMenuPrivilege' } },
            // 权限码
            { i18nKey: 'app.compMenu.tableMenuPermissionCode', routerLink: { name: 'ComponentTableMenuPermissionCode' } },
            // 便捷配置 Code 插件
            { i18nKey: 'app.compMenu.tableConvenientCodePlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-menu/table/full` }
          ]
        },
        {
          // 查询表单
          i18nKey: 'app.compMenu.tableQueryForm',
          children: [
            // 集成表单
            { i18nKey: 'app.compMenu.tableFormFormData', routerLink: { name: 'ComponentTableFormFormData' } },
            // 带折叠的查询表单
            { i18nKey: 'app.compMenu.tableFormCollapse', routerLink: { name: 'ComponentTableFormCollapse' } }
          ]
        },
        {
          // 工具栏
          i18nKey: 'app.compMenu.tableToolbar',
          children: [
            // 左侧按钮
            { i18nKey: 'app.compMenu.tableToolbarButtons', routerLink: { name: 'ComponentTableToolbarButtons' } },
            // 右侧按钮
            { i18nKey: 'app.compMenu.tableToolbarTools', routerLink: { name: 'ComponentTableToolbarTools' } },
            // 刷新功能
            { i18nKey: 'app.compMenu.tableToolbarRefresh', routerLink: { name: 'ComponentTableToolbarRefresh' } },
            // 打印功能
            { i18nKey: 'app.compMenu.tableToolbarPrint', routerLink: { name: 'ComponentTableToolbarPrint' } },
            // 导入功能
            { i18nKey: 'app.compMenu.tableToolbarImport', routerLink: { name: 'ComponentTableToolbarImport' } },
            // 导出功能
            { i18nKey: 'app.compMenu.tableToolbarExport', routerLink: { name: 'ComponentTableToolbarExport' } },
            // 个性化设置
            { i18nKey: 'app.compMenu.tableToolbarCustom', routerLink: { name: 'ComponentTableToolbarCustom' } },
            {
              // 自定义插槽模板
              i18nKey: 'app.compMenu.tableCustomSlotTemplate',
              children: [
                // 自定义左侧模板
                { i18nKey: 'app.compMenu.tableToolbarTemplateButtons', routerLink: { name: 'ComponentTableToolbarTemplateButtons' } },
                // 自定义左侧前缀模板
                { i18nKey: 'app.compMenu.tableToolbarTemplateButtonPrefix', routerLink: { name: 'ComponentTableToolbarTemplateButtonPrefix' } },
                // 自定义左侧后缀模板
                { i18nKey: 'app.compMenu.tableToolbarTemplateButtonSuffix', routerLink: { name: 'ComponentTableToolbarTemplateButtonSuffix' } },
                // 自定义右侧模板
                { i18nKey: 'app.compMenu.tableToolbarTemplateTools', routerLink: { name: 'ComponentTableToolbarTemplateTools' } },
                // 自定义右侧前缀模板
                { i18nKey: 'app.compMenu.tableToolbarTemplateToolPrefix', routerLink: { name: 'ComponentTableToolbarTemplateToolPrefix' } },
                // 自定义右侧后缀模板
                { i18nKey: 'app.compMenu.tableToolbarTemplateToolSuffix', routerLink: { name: 'ComponentTableToolbarTemplateToolSuffix' } }
              ]
            }
          ]
        },
        {
          // 个性化设置
          i18nKey: 'app.compMenu.tablePersonalization',
          children: [
            // 关联工具栏
            { i18nKey: 'app.compMenu.tableCustomToolbar', routerLink: { name: 'ComponentTableCustomToolbar' } },
            // 窗口模式
            { i18nKey: 'app.compMenu.tableCustomModal', routerLink: { name: 'ComponentTableCustomModal' } },
            // 抽屉模式
            { i18nKey: 'app.compMenu.tableCustomDrawer', routerLink: { name: 'ComponentTableCustomDrawer' } },
            // 弹出层展示模式
            { i18nKey: 'app.compMenu.tableCustomMaxHeight', routerLink: { name: 'ComponentTableCustomMaxHeight' } },
            // 实现显示/隐藏列
            { i18nKey: 'app.compMenu.tableCustomManual', routerLink: { name: 'ComponentTableCustomManual' } },
            // 默认隐藏列
            { i18nKey: 'app.compMenu.tableCustomDefHide', routerLink: { name: 'ComponentTableCustomDefHide' } },
            // 禁用操作操作
            { i18nKey: 'app.compMenu.tableCustomCheckMethod', routerLink: { name: 'ComponentTableCustomCheckMethod' } },
            // 显示/隐藏操作列
            { i18nKey: 'app.compMenu.tableCustomVisibleMethod', routerLink: { name: 'ComponentTableCustomVisibleMethod' } },
            // 允许调整列显示隐藏
            { i18nKey: 'app.compMenu.tableCustomVisible', routerLink: { name: 'ComponentTableCustomVisible' } },
            // 允许调整列冻结
            { i18nKey: 'app.compMenu.tableCustomFixed', routerLink: { name: 'ComponentTableCustomFixed' } },
            // 允许调整列宽
            { i18nKey: 'app.compMenu.tableCustomResizable', routerLink: { name: 'ComponentTableCustomResizable' } },
            // 允许拖拽列顺序
            { i18nKey: 'app.compMenu.tableCustomSort', routerLink: { name: 'ComponentTableCustomSort' } },
            // 允许拖拽分组
            { i18nKey: 'app.compMenu.tableAllowDragGroup', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_pivot_table_table_custom_allow_group' }, query: { previewPath: '%2FextendPivotTable%2Ftable%2Fcustom%2FallowGroup' } } },
            // 允许拖拽聚合函数
            { i18nKey: 'app.compMenu.tableAllowDragAggregateFunction', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_pivot_table_table_custom_agg_drag_values' }, query: { previewPath: '%2FextendPivotTable%2Ftable%2Fcustom%2FaggDragValues' } } },
            // 冻结列最大数量限制
            { i18nKey: 'app.compMenu.tableCustomFixedMax', routerLink: { name: 'ComponentTableCustomFixedMax' } },
            // 自定义触发按钮
            { i18nKey: 'app.compMenu.tableCustomCustomBtn', routerLink: { name: 'ComponentTableCustomCustomBtn' } },
            // 自定义弹出位置
            { i18nKey: 'app.compMenu.tableCustomPlacement', routerLink: { name: 'ComponentTableCustomPlacement' } },
            // 事件监听
            { i18nKey: 'app.compMenu.tableCustomEvents', routerLink: { name: 'ComponentTableCustomEvents' } },
            // 实时更新
            { i18nKey: 'app.compMenu.tableCustomImmediate', routerLink: { name: 'ComponentTableCustomImmediate' } },
            // 本地保存列设置
            { i18nKey: 'app.compMenu.tableCustomStorage', routerLink: { name: 'ComponentTableCustomStorage' } },
            // 本地保存聚合函数列设置
            { i18nKey: 'app.compMenu.tableLocalSaveAggregateColumnSettings', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_pivot_table_table_custom_agg_storage' }, query: { previewPath: '%2FextendPivotTable%2Ftable%2Fcustom%2Fstorage' } } },
            // 自定义服务端保存
            { i18nKey: 'app.compMenu.tableCustomRemote', routerLink: { name: 'ComponentTableCustomRemote' } },
            // 实现服务端保存与恢复
            { i18nKey: 'app.compMenu.tableCustomRemoteFull', routerLink: { name: 'ComponentTableCustomRemoteFull' } }
          ]
        },
        {
          // 数据分页
          i18nKey: 'app.compMenu.tableDataPagination',
          children: [
            // 实现前端分页
            { i18nKey: 'app.compMenu.tablePagerMockPage', routerLink: { name: 'ComponentTablePagerMockPage' } },
            // 自定义布局
            { i18nKey: 'app.compMenu.tablePagerLayouts', routerLink: { name: 'ComponentTablePagerLayouts' } },
            // 自定义序号
            { i18nKey: 'app.compMenu.tablePagerStart', routerLink: { name: 'ComponentTablePagerStart' } }
          ]
        },
        {
          // 树结构
          i18nKey: 'app.compMenu.tableTree',
          children: [
            // 基础使用
            { i18nKey: 'app.compMenu.tableTreeBasic', routerLink: { name: 'ComponentTableTreeBasic' } },
            // 平级结构
            { i18nKey: 'app.compMenu.tableTreeLeveling', routerLink: { name: 'ComponentTableTreeLeveling' } },
            // 层级结构
            { i18nKey: 'app.compMenu.tableTreeHierarchy', routerLink: { name: 'ComponentTableTreeHierarchy' } },
            // 斑马线样式
            { i18nKey: 'app.compMenu.tableTreeStripe', routerLink: { name: 'ComponentTableTreeStripe' } },
            // 序号模式
            { i18nKey: 'app.compMenu.tableTreeSeqMode', routerLink: { name: 'ComponentTableTreeSeqMode' } },
            // 自定义图标
            { i18nKey: 'app.compMenu.tableTreeIcon', routerLink: { name: 'ComponentTableTreeIcon' } },
            // 显示连接线
            {
              // 显示连接线
              i18nKey: 'app.compMenu.tableShowConnectionLine',
              children: [
                // 连接线
                { i18nKey: 'app.compMenu.tableTreeLineShowLine', routerLink: { name: 'ComponentTableTreeLineShowLine' } },
                // 节点缩进
                { i18nKey: 'app.compMenu.tableTreeLineIndent', routerLink: { name: 'ComponentTableTreeLineIndent' } },
                // 线类型
                { i18nKey: 'app.compMenu.tableTreeLineType', routerLink: { name: 'ComponentTableTreeLineType' } },
                // 线颜色
                { i18nKey: 'app.compMenu.tableTreeLineColor', routerLink: { name: 'ComponentTableTreeLineColor' } }
              ]
            },
            // 表格最大高度
            { i18nKey: 'app.compMenu.tableTreeMaxHeight', routerLink: { name: 'ComponentTableTreeMaxHeight' } },
            // 手风琴效果
            { i18nKey: 'app.compMenu.tableTreeAccordion', routerLink: { name: 'ComponentTableTreeAccordion' } },
            // 高亮行
            { i18nKey: 'app.compMenu.tableTreeCurrentRow', routerLink: { name: 'ComponentTableTreeCurrentRow' } },
            // 高亮列
            { i18nKey: 'app.compMenu.tableTreeCurrentColumn', routerLink: { name: 'ComponentTableTreeCurrentColumn' } },
            // 单选框
            { i18nKey: 'app.compMenu.tableTreeRadio', routerLink: { name: 'ComponentTableTreeRadio' } },
            // 复选框
            { i18nKey: 'app.compMenu.tableTreeCheckbox', routerLink: { name: 'ComponentTableTreeCheckbox' } },
            // 树形排序
            { i18nKey: 'app.compMenu.tableTreeSort', routerLink: { name: 'ComponentTableTreeSort' } },
            // 树形筛选
            { i18nKey: 'app.compMenu.tableTreeFilter', routerLink: { name: 'ComponentTableTreeFilter' } },
            // 冻结列
            { i18nKey: 'app.compMenu.tableTreeFixed', routerLink: { name: 'ComponentTableTreeFixed' } },
            // 右键菜单
            { i18nKey: 'app.compMenu.tableTreeMenu', routerLink: { name: 'ComponentTableTreeMenu' } },
            // 懒加载
            { i18nKey: 'app.compMenu.tableTreeLazy', routerLink: { name: 'ComponentTableTreeLazy' } },
            // 懒加载 - 可编辑
            { i18nKey: 'app.compMenu.tableTreeLazyEdit', routerLink: { name: 'ComponentTableTreeLazyEdit' } },
            // 同时使用展开行
            { i18nKey: 'app.compMenu.tableTreeExpand', routerLink: { name: 'ComponentTableTreeExpand' } },
            // 同时使用展开行 - 懒加载
            { i18nKey: 'app.compMenu.tableTreeExpandLazy', routerLink: { name: 'ComponentTableTreeExpandLazy' } },
            // 多树节点列表
            { i18nKey: 'app.compMenu.tableTreeMultiNode', routerLink: { name: 'ComponentTableTreeMultiNode' } },
            // { i18nKey: 'app.aside.menu.tableImplementDataGrouping', routerLink: { name: 'ComponentTableTreeGroup' } },
            // 单元格选取
            { i18nKey: 'app.compMenu.tableCellSelection', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_tree' }, query: { previewPath: '%2FextendCellArea%2Ftable%2Ftree%2FareaTree' } } }
          ]
        },
        {
          // 权限码
          i18nKey: 'app.compMenu.tablePermissionCode',
          children: [
            // 列权限
            { i18nKey: 'app.compMenu.tablePermissionColumn', routerLink: { name: 'ComponentTablePermissionColumn' } },
            // 右键菜单权限
            { i18nKey: 'app.compMenu.tablePermissionMenu', routerLink: { name: 'ComponentTablePermissionMenu' } }
          ]
        },
        {
          // 单元格 - 渲染 - 配置式
          i18nKey: 'app.compMenu.tableCellRenderConfig',
          children: [
            // VxeSwitch 开关
            { i18nKey: 'app.compMenu.tableCellRenderVxeSwitch', routerLink: { name: 'ComponentTableCellRenderVxeSwitch' } },
            // VxeRadioGroup 单选组
            { i18nKey: 'app.compMenu.tableCellRenderVxeRadioGroup', routerLink: { name: 'ComponentTableCellRenderVxeRadioGroup' } },
            // VxeCheckbox 复选框
            { i18nKey: 'app.compMenu.tableCellRenderVxeCheckbox', routerLink: { name: 'ComponentTableCellRenderVxeCheckbox' } },
            // VxeCheckboxGroup 复选组
            { i18nKey: 'app.compMenu.tableCellRenderVxeCheckboxGroup', routerLink: { name: 'ComponentTableCellRenderVxeCheckboxGroup' } },
            // VxeButtonGroup 按钮组
            { i18nKey: 'app.compMenu.tableCellRenderVxeButtonGroup', routerLink: { name: 'ComponentTableCellRenderVxeButtonGroup' } },
            // VxeImage 图片
            { i18nKey: 'app.compMenu.tableCellRenderVxeImage', routerLink: { name: 'ComponentTableCellRenderVxeImage' } },
            // VxeImageGroup 图片组
            { i18nKey: 'app.compMenu.tableCellRenderVxeImageGroup', routerLink: { name: 'ComponentTableCellRenderVxeImageGroup' } },
            // VxeTextEllipsis 文本溢出省略
            { i18nKey: 'app.compMenu.tableCellRenderVxeTextEllipsis', routerLink: { name: 'ComponentTableCellRenderVxeTextEllipsis' } },
            // VxeRate 评分
            { i18nKey: 'app.compMenu.tableCellRenderVxeRate', routerLink: { name: 'ComponentTableCellRenderVxeRate' } },
            // VxeSlider 滑块
            { i18nKey: 'app.compMenu.tableCellRenderVxeSlider', routerLink: { name: 'ComponentTableCellRenderVxeSlider' } },
            // VxeUpload 上传
            { i18nKey: 'app.compMenu.tableCellRenderVxeUpload', routerLink: { name: 'ComponentTableCellRenderVxeUpload' } },
            // FormatNumberInput 格式化数值
            { i18nKey: 'app.compMenu.tableCellRenderFormatNumberInput', routerLink: { name: 'ComponentTableCellRenderFormatNumberInput' } },
            // FormatSelect 格式化列表选项
            { i18nKey: 'app.compMenu.tableCellRenderFormatOption', routerLink: { name: 'ComponentTableCellRenderFormatOption' } },
            // FormatTreeSelect 格式化树选项
            { i18nKey: 'app.compMenu.tableCellRenderFormatTree', routerLink: { name: 'ComponentTableCellRenderFormatTree' } },
            // 实现自定义渲染器
            { i18nKey: 'app.compMenu.globalRendererTableDefaultReApi', routerLink: { name: 'GlobalRendererTableDefaultReApi' } },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.tableIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/table/cell/el-switch`, linkTarget: '_blank' }
          ]
        },
        {
          // 单元格 - 渲染 - 插槽式
          i18nKey: 'app.compMenu.tableCellRenderSlot',
          children: [
            // VxeTag 标签
            { i18nKey: 'app.compMenu.tableCellTemplateVxeTag', routerLink: { name: 'ComponentTableCellTemplateVxeTag' } },
            // VxeSwitch 开关
            { i18nKey: 'app.compMenu.tableCellTemplateVxeSwitch', routerLink: { name: 'ComponentTableCellTemplateVxeSwitch' } },
            // VxeRadioGroup 单选组
            { i18nKey: 'app.compMenu.tableCellTemplateVxeRadioGroup', routerLink: { name: 'ComponentTableCellTemplateVxeRadioGroup' } },
            // VxeCheckbox 复选框
            { i18nKey: 'app.compMenu.tableCellTemplateVxeCheckbox', routerLink: { name: 'ComponentTableCellTemplateVxeCheckbox' } },
            // VxeCheckboxGroup 复选组
            { i18nKey: 'app.compMenu.tableCellTemplateVxeCheckboxGroup', routerLink: { name: 'ComponentTableCellTemplateVxeCheckboxGroup' } },
            // VxeButton 按钮
            { i18nKey: 'app.compMenu.tableCellTemplateVxeButton', routerLink: { name: 'ComponentTableCellTemplateVxeButton' } },
            // VxeImage 图片
            { i18nKey: 'app.compMenu.tableCellTemplateVxeImage', routerLink: { name: 'ComponentTableCellTemplateVxeImage' } },
            // VxeImageGroup 图片组
            { i18nKey: 'app.compMenu.tableCellTemplateVxeImageGroup', routerLink: { name: 'ComponentTableCellTemplateVxeImageGroup' } },
            // VxeTextEllipsis 文本溢出省略
            { i18nKey: 'app.compMenu.tableCellTemplateVxeTextEllipsis', routerLink: { name: 'ComponentTableCellTemplateVxeTextEllipsis' } },
            // VxeInput 单行输入框
            { i18nKey: 'app.compMenu.tableCellTemplateVxeInput', routerLink: { name: 'ComponentTableCellTemplateVxeInput' } },
            // VxeTextarea 文本域
            { i18nKey: 'app.compMenu.tableCellTemplateVxeTextarea', routerLink: { name: 'ComponentTableCellTemplateVxeTextarea' } },
            // VxeRate 评分
            { i18nKey: 'app.compMenu.tableCellTemplateVxeRate', routerLink: { name: 'ComponentTableCellTemplateVxeRate' } },
            // VxeSlider 滑块
            { i18nKey: 'app.compMenu.tableCellTemplateVxeSlider', routerLink: { name: 'ComponentTableCellTemplateVxeSlider' } },
            // VxeUpload 上传
            { i18nKey: 'app.compMenu.tableCellTemplateVxeUpload', routerLink: { name: 'ComponentTableCellTemplateVxeUpload' } },
            // VxeModal 弹窗
            { i18nKey: 'app.compMenu.tableCellTemplateVxeModal', routerLink: { name: 'ComponentTableCellTemplateVxeModal' } },
            // VxeDrawer 抽屉
            { i18nKey: 'app.compMenu.tableCellTemplateVxeDrawer', routerLink: { name: 'ComponentTableCellTemplateVxeDrawer' } },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.tableIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/table/cell/el-switch`, linkTarget: '_blank' },
            // 实现全部单元格可编辑
            { i18nKey: 'app.compMenu.tableCellTemplateAllEdit', routerLink: { name: 'ComponentTableCellTemplateAllEdit' } }
          ]
        },
        {
          // 可编辑
          i18nKey: 'app.compMenu.tableEditable',
          children: [
            // 手动编辑
            { i18nKey: 'app.compMenu.tableEditManual', routerLink: { name: 'ComponentTableEditManual' } },
            // 单击编辑
            { i18nKey: 'app.compMenu.tableEditClick', routerLink: { name: 'ComponentTableEditClick' } },
            // 双击编辑
            { i18nKey: 'app.compMenu.tableEditDblclick', routerLink: { name: 'ComponentTableEditDblclick' } },
            // 编辑与聚焦
            { i18nKey: 'app.compMenu.tableEditAutoFocus', routerLink: { name: 'ComponentTableEditAutoFocus' } },
            // 自动选中
            { i18nKey: 'app.compMenu.tableEditSelect', routerLink: { name: 'ComponentTableEditSelect' } },
            // 关闭自动清除编辑状态
            { i18nKey: 'app.compMenu.tableEditAutoClear', routerLink: { name: 'ComponentTableEditAutoClear' } },
            // 编辑状态
            { i18nKey: 'app.compMenu.tableEditStatus', routerLink: { name: 'ComponentTableEditStatus' } },
            // 空值占位符
            { i18nKey: 'app.compMenu.tableEditCellPlaceholder', routerLink: { name: 'ComponentTableEditCellPlaceholder' } },
            // { i18nKey: 'app.aside.menu.tableUpdateData', routerLink: { name: 'ComponentTableEditUpdate' } },
            // { i18nKey: 'app.aside.menu.tableInsertData', routerLink: { name: 'ComponentTableEditInsert' } },
            // { i18nKey: 'app.aside.menu.tableRemoveData', routerLink: { name: 'ComponentTableEditRemove' } },
            // { i18nKey: 'app.aside.menu.tableMarkAsDeleted', routerLink: { name: 'ComponentTableEditPending' } },
            // { i18nKey: 'app.aside.menu.tableRestoreData', routerLink: { name: 'ComponentTableEditRevert' } },
            {
              // 临时数据 - 内置增删改
              i18nKey: 'app.compMenu.tableTempDataBuiltinCrud',
              children: [
                // 新增
                { i18nKey: 'app.compMenu.tableEditHandleTempInsert', routerLink: { name: 'ComponentTableEditHandleTempInsert' } },
                // 删除
                { i18nKey: 'app.compMenu.tableEditHandleTempRemove', routerLink: { name: 'ComponentTableEditHandleTempRemove' } },
                // 标记
                { i18nKey: 'app.compMenu.tableEditHandleTempPending', routerLink: { name: 'ComponentTableEditHandleTempPending' } },
                // 修改
                { i18nKey: 'app.compMenu.tableEditHandleTempUpdate', routerLink: { name: 'ComponentTableEditHandleTempUpdate' } },
                // 恢复
                { i18nKey: 'app.compMenu.tableEditHandleTempRevert', routerLink: { name: 'ComponentTableEditHandleTempRevert' } }
              ]
            },
            {
              // 同步数据源 - 自定义实现增删改
              i18nKey: 'app.compMenu.tableSyncDataSourceCustomCrud',
              children: [
                // 新增
                { i18nKey: 'app.compMenu.tableEditHandleOriginalInsert', routerLink: { name: 'ComponentTableEditHandleOriginalInsert' } },
                // 删除
                { i18nKey: 'app.compMenu.tableEditHandleOriginalRemove', routerLink: { name: 'ComponentTableEditHandleOriginalRemove' } },
                // 修改
                { i18nKey: 'app.compMenu.tableEditHandleOriginalUpdate', routerLink: { name: 'ComponentTableEditHandleOriginalUpdate' } }
              ]
            },
            // 禁用单元格编辑
            { i18nKey: 'app.compMenu.tableEditCellDisable', routerLink: { name: 'ComponentTableEditCellDisable' } },
            // 禁用行编辑
            { i18nKey: 'app.compMenu.tableEditRowDisable', routerLink: { name: 'ComponentTableEditRowDisable' } },
            // 单元格校验
            { i18nKey: 'app.compMenu.tableEditCellValid', routerLink: { name: 'ComponentTableEditCellValid' } },
            // 行校验
            { i18nKey: 'app.compMenu.tableEditRowValid', routerLink: { name: 'ComponentTableEditRowValid' } },
            // 树结构
            { i18nKey: 'app.compMenu.tableEditTree', routerLink: { name: 'ComponentTableEditTree' } },
            // 使用合并行与列
            { i18nKey: 'app.compMenu.tableEditSpan', routerLink: { name: 'ComponentTableEditSpan' } },
            // 使用右键菜单
            { i18nKey: 'app.compMenu.tableEditMenu', routerLink: { name: 'ComponentTableEditMenu' } },
            // 设置行高
            { i18nKey: 'app.compMenu.tableEditRowHeight', routerLink: { name: 'ComponentTableEditRowHeight' } },
            // 负数自动标红
            { i18nKey: 'app.compMenu.tableEditShowNegativeStatus', routerLink: { name: 'ComponentTableEditShowNegativeStatus' } },
            // 实现附件列表
            { i18nKey: 'app.compMenu.tableEditFileList', routerLink: { name: 'ComponentTableEditFileList' } },
            // 实现弹窗编辑表单
            { i18nKey: 'app.compMenu.tableEditModalForm', routerLink: { name: 'ComponentTableEditModalForm' } },
            // 实现弹窗选择数据
            { i18nKey: 'app.compMenu.tableEditModalSelect', routerLink: { name: 'ComponentTableEditModalSelect' } },
            // 实现抽屉编辑表单
            { i18nKey: 'app.compMenu.tableEditDrawerForm', routerLink: { name: 'ComponentTableEditDrawerForm' } },
            // 实现抽屉选择数据
            { i18nKey: 'app.compMenu.tableEditDrawerSelect', routerLink: { name: 'ComponentTableEditDrawerSelect' } },
            // 实现每行独立下拉选项
            { i18nKey: 'app.compMenu.tableEditSelectRowOption', routerLink: { name: 'ComponentTableEditSelectRowOption' } },
            // 实现每行唯一下拉选项
            { i18nKey: 'app.compMenu.tableEditUniqueSelect', routerLink: { name: 'ComponentTableEditUniqueSelect' } },
            // 实现多行文本编辑
            { i18nKey: 'app.compMenu.tableEditMultiLineText', routerLink: { name: 'ComponentTableEditMultiLineText' } },
            // 实现联动禁用
            { i18nKey: 'app.compMenu.tableEditLinkageDisabled', routerLink: { name: 'ComponentTableEditLinkageDisabled' } },
            // 实现多列下拉联动
            { i18nKey: 'app.compMenu.tableEditCascadingSelect', routerLink: { name: 'ComponentTableEditCascadingSelect' } },
            // 实现行字段的合计
            { i18nKey: 'app.compMenu.tableEditRowImmediately', routerLink: { name: 'ComponentTableEditRowImmediately' } },
            // 实现表尾实时合计
            { i18nKey: 'app.compMenu.tableEditFooterImmediately', routerLink: { name: 'ComponentTableEditFooterImmediately' } },
            // 实现单元格实时保存
            { i18nKey: 'app.compMenu.tableEditRealtimeSave', routerLink: { name: 'ComponentTableEditRealtimeSave' } },
            // 自定义实现编辑
            { i18nKey: 'app.compMenu.tableEditCustomMultiRow', routerLink: { name: 'ComponentTableEditCustomMultiRow' } },
            // 复制与粘贴
            { i18nKey: 'app.compMenu.tableCopyAndPaste', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'areaClip' }, query: { previewPath: '%2FextendCellArea%2Ftable%2Fclip%2Fbase' } } },
            // 渲染图表
            { i18nKey: 'app.compMenu.tableRenderChart', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'areaBasicsEcharts' }, query: { previewPath: '%2FextendCellArea%2Fplugin%2Fplugin-render-echarts%2Ftable%2FareaBase' } } }
          ]
        },
        {
          // 可编辑 - 渲染 - 配置式
          i18nKey: 'app.compMenu.tableEditableRenderConfig',
          children: [
            // input 原生-输入框
            { i18nKey: 'app.compMenu.tableEditRenderInput', routerLink: { name: 'ComponentTableEditRenderInput' } },
            // select 原生-下拉框
            { i18nKey: 'app.compMenu.tableEditRenderSelect', routerLink: { name: 'ComponentTableEditRenderSelect' } },
            // VxeInput 单行输入框
            { i18nKey: 'app.compMenu.tableEditRenderVxeInput', routerLink: { name: 'ComponentTableEditRenderVxeInput' } },
            // VxeNumberInput 数值输入
            { i18nKey: 'app.compMenu.tableEditRenderVxeNumberInput', routerLink: { name: 'ComponentTableEditRenderVxeNumberInput' } },
            // VxeIconPicker 图标选择
            { i18nKey: 'app.compMenu.tableEditRenderVxeIconPicker', routerLink: { name: 'ComponentTableEditRenderVxeIconPicker' } },
            // VxeColorPicker 颜色选择
            { i18nKey: 'app.compMenu.tableEditRenderVxeColorPicker', routerLink: { name: 'ComponentTableEditRenderVxeColorPicker' } },
            // VxeDatePicker 日期选择
            { i18nKey: 'app.compMenu.tableEditRenderVxeDatePicker', routerLink: { name: 'ComponentTableEditRenderVxeDatePicker' } },
            // VxeDateRangePicker 日期范围选择
            { i18nKey: 'app.compMenu.tableEditRenderVxeDateRangePicker', routerLink: { name: 'ComponentTableEditRenderVxeDateRangePicker' } },
            // VxeSelect 下拉选择
            { i18nKey: 'app.compMenu.tableEditRenderVxeSelect', routerLink: { name: 'ComponentTableEditRenderVxeSelect' } },
            // VxeTreeSelect 下拉树选择
            { i18nKey: 'app.compMenu.tableEditRenderVxeTreeSelect', routerLink: { name: 'ComponentTableEditRenderVxeTreeSelect' } },
            // VxeCascader 级联选择
            { i18nKey: 'app.compMenu.tableEditRenderVxeCascader', routerLink: { name: 'ComponentTableEditRenderVxeCascader' } },
            // VxeTableSelect 下拉表格选择
            { i18nKey: 'app.compMenu.tableEditRenderVxeTableSelect', routerLink: { name: 'ComponentTableEditRenderVxeTableSelect' } },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.tableIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/table/edit/el-input`, linkTarget: '_blank' },
            // 事件监听
            { i18nKey: 'app.compMenu.tableEditRenderEvents', routerLink: { name: 'ComponentTableEditRenderEvents' } }
          ]
        },
        {
          // 可编辑 - 渲染 - 插槽式
          i18nKey: 'app.compMenu.tableEditableRenderSlot',
          children: [
            // VxeButton 按钮
            { i18nKey: 'app.compMenu.tableEditTemplateVxeButton', routerLink: { name: 'ComponentTableEditTemplateVxeButton' } },
            // VxeInput 单行输入框
            { i18nKey: 'app.compMenu.tableEditTemplateVxeInput', routerLink: { name: 'ComponentTableEditTemplateVxeInput' } },
            // VxeNumberInput 数值输入
            { i18nKey: 'app.compMenu.tableEditTemplateVxeNumberInput', routerLink: { name: 'ComponentTableEditTemplateVxeNumberInput' } },
            // VxeIconPicker 图标选择
            { i18nKey: 'app.compMenu.tableEditTemplateVxeIconPicker', routerLink: { name: 'ComponentTableEditTemplateVxeIconPicker' } },
            // VxeDatePicker 日期选择
            { i18nKey: 'app.compMenu.tableEditTemplateVxeDatePicker', routerLink: { name: 'ComponentTableEditTemplateVxeDatePicker' } },
            // VxeDateRangePicker 日期范围选择
            { i18nKey: 'app.compMenu.tableEditTemplateVxeDateRangePicker', routerLink: { name: 'ComponentTableEditTemplateVxeDateRangePicker' } },
            // VxeSelect 下拉选择
            { i18nKey: 'app.compMenu.tableEditTemplateVxeSelect', routerLink: { name: 'ComponentTableEditTemplateVxeSelect' } },
            // VxeTreeSelect 下拉树选择
            { i18nKey: 'app.compMenu.tableEditTemplateVxeTreeSelect', routerLink: { name: 'ComponentTableEditTemplateVxeTreeSelect' } },
            // VxeCascader 级联选择
            { i18nKey: 'app.compMenu.tableEditTemplateVxeCascader', routerLink: { name: 'ComponentTableEditTemplateVxeCascader' } },
            // VxeTableSelect 下拉表格选择
            { i18nKey: 'app.compMenu.tableEditTemplateVxeTableSelect', routerLink: { name: 'ComponentTableEditTemplateVxeTableSelect' } },
            // VxePulldown 下拉容器
            { i18nKey: 'app.compMenu.tableEditTemplateVxePulldown', routerLink: { name: 'ComponentTableEditTemplateVxePulldown' } },
            // VxeModal 弹窗
            { i18nKey: 'app.compMenu.tableEditTemplateVxeModal', routerLink: { name: 'ComponentTableEditTemplateVxeModal' } },
            // VxeDrawer 抽屉
            { i18nKey: 'app.compMenu.tableEditTemplateVxeDrawer', routerLink: { name: 'ComponentTableEditTemplateVxeDrawer' } },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.tableIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/table/edit/el-input`, linkTarget: '_blank' }
          ]
        },
        {
          // 数据校验
          i18nKey: 'app.compMenu.tableDataValidation',
          children: [
            // 校验规则配置
            { i18nKey: 'app.compMenu.tableValidateRules', routerLink: { name: 'ComponentTableValidateRules' } },
            // 字符串校验规则
            { i18nKey: 'app.compMenu.tableValidateString', routerLink: { name: 'ComponentTableValidateString' } },
            // 数值校验规则
            { i18nKey: 'app.compMenu.tableValidateNumber', routerLink: { name: 'ComponentTableValidateNumber' } },
            // 正则校验规则
            { i18nKey: 'app.compMenu.tableValidateRegexp', routerLink: { name: 'ComponentTableValidateRegexp' } },
            // 数组校验规则
            { i18nKey: 'app.compMenu.tableValidateArray', routerLink: { name: 'ComponentTableValidateArray' } },
            // 多关联字段校验规则
            { i18nKey: 'app.compMenu.tableValidateField', routerLink: { name: 'ComponentTableValidateField' } },
            // 自定义校验规则
            { i18nKey: 'app.compMenu.tableValidateCustom', routerLink: { name: 'ComponentTableValidateCustom' } },
            // 校验模式
            { i18nKey: 'app.compMenu.tableValidateMode', routerLink: { name: 'ComponentTableValidateMode' } },
            // 校验指定单元格
            { i18nKey: 'app.compMenu.tableValidateValidateField', routerLink: { name: 'ComponentTableValidateValidateField' } },
            // 错误提示样式
            { i18nKey: 'app.compMenu.tableValidateTheme', routerLink: { name: 'ComponentTableValidateTheme' } },
            // 自动清除校验
            { i18nKey: 'app.compMenu.tableValidateAutoClear', routerLink: { name: 'ComponentTableValidateAutoClear' } },
            // 复制粘贴与数据校验
            { i18nKey: 'app.compMenu.tableCopyPasteAndValidation', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_edit_valid' }, query: { previewPath: '%2FextendCellArea%2Ftable%2Fedit%2Fvalid' } } },
            {
              // 自定义插槽模板
              i18nKey: 'app.compMenu.tableCustomSlotTemplate',
              children: [
                // 自定义编辑模板
                { i18nKey: 'app.compMenu.tableValidateTemplateEdit', routerLink: { name: 'ComponentTableValidateTemplateEdit' } },
                // 自定义错误提示模板
                { i18nKey: 'app.compMenu.tableValidateTemplateValid', routerLink: { name: 'ComponentTableValidateTemplateValid' } }
              ]
            }
          ]
        },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.tableCustomSlotTemplate',
          children: [
            // 自定义单元格模板
            { i18nKey: 'app.compMenu.tableTemplateDefault', routerLink: { name: 'ComponentTableTemplateDefault' } },
            // 自定义表头模板
            { i18nKey: 'app.compMenu.tableTemplateHeader', routerLink: { name: 'ComponentTableTemplateHeader' } },
            // 自定义表尾模板
            { i18nKey: 'app.compMenu.tableTemplateFooter', routerLink: { name: 'ComponentTableTemplateFooter' } },
            // 自定义表头标题模板
            { i18nKey: 'app.compMenu.tableTemplateTitle', routerLink: { name: 'ComponentTableTemplateTitle' } },
            // 自定义单元格提示模板
            { i18nKey: 'app.compMenu.tableTemplateTooltip', routerLink: { name: 'ComponentTableTemplateTooltip' } },
            // 自定义排序按钮模板
            { i18nKey: 'app.compMenu.tableTemplateSort', routerLink: { name: 'ComponentTableTemplateSort' } },
            // 自定义复选框模板
            { i18nKey: 'app.compMenu.tableTemplateCheckbox', routerLink: { name: 'ComponentTableTemplateCheckbox' } },
            // 自定义单选框模板
            { i18nKey: 'app.compMenu.tableTemplateRadio', routerLink: { name: 'ComponentTableTemplateRadio' } },
            // 自定义展开行模板
            { i18nKey: 'app.compMenu.tableTemplateContent', routerLink: { name: 'ComponentTableTemplateContent' } },
            // 自定义筛选模板
            { i18nKey: 'app.compMenu.tableTemplateFilter', routerLink: { name: 'ComponentTableTemplateFilter' } },
            // 自定义编辑模板
            { i18nKey: 'app.compMenu.tableTemplateEdit', routerLink: { name: 'ComponentTableTemplateEdit' } }
          ]
        },
        {
          // 按键导航
          i18nKey: 'app.compMenu.tableKeyboardNavigation',
          children: [
            // 单元格选中
            { i18nKey: 'app.compMenu.tableKeyboardSelected', routerLink: { name: 'ComponentTableKeyboardSelected' } },
            // 按键操作
            { i18nKey: 'app.compMenu.tableKeyboardKeyboard', routerLink: { name: 'ComponentTableKeyboardKeyboard' } },
            // 回车自动新增一行
            { i18nKey: 'app.compMenu.tableKeyboardEnterAppend', routerLink: { name: 'ComponentTableKeyboardEnterAppend' } },
            // 可编辑按键操作
            { i18nKey: 'app.compMenu.tableKeyboardEdit', routerLink: { name: 'ComponentTableKeyboardEdit' } },
            // 设置为追加式编辑
            { i18nKey: 'app.compMenu.tableKeyboardEditMethod', routerLink: { name: 'ComponentTableKeyboardEditMethod' } },
            // 树结构按键操作
            { i18nKey: 'app.compMenu.tableKeyboardTree', routerLink: { name: 'ComponentTableKeyboardTree' } },
            // 树结构可编辑
            { i18nKey: 'app.compMenu.tableKeyboardTreeEdit', routerLink: { name: 'ComponentTableKeyboardTreeEdit' } },
            // 撤销与重做
            { i18nKey: 'app.compMenu.tableKeyboardUndoRedo', routerLink: { name: 'ComponentTableKeyboardUndoRedo' } },
            // 右键菜单-全键盘
            { i18nKey: 'app.compMenu.tableContextMenuFullKeyboard', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_menu' }, query: { previewPath: '%2FextendCellArea%2Fplugin%2Fplugin-menu%2Ftable%2FareaBase' } } },
            // 单元格选择-全键盘
            { i18nKey: 'app.compMenu.tableCellSelectFullKeyboard', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_keypad' }, query: { previewPath: '%2FextendCellArea%2Ftable%2Fkeypad%2Fkeypad' } } }
          ]
        },
        {
          // 导出数据
          i18nKey: 'app.compMenu.tableExportData',
          children: [
            // 导出数据
            { i18nKey: 'app.compMenu.tableExportBase', routerLink: { name: 'ComponentTableExportBase' } },
            // 导出 TXT 格式
            { i18nKey: 'app.compMenu.tableExportTxt', routerLink: { name: 'ComponentTableExportTxt' } },
            // 导出 XML 格式
            { i18nKey: 'app.compMenu.tableExportXml', routerLink: { name: 'ComponentTableExportXml' } },
            // 导出 HTML 格式
            { i18nKey: 'app.compMenu.tableExportHtml', routerLink: { name: 'ComponentTableExportHtml' } },
            // 导出 CSV 格式
            { i18nKey: 'app.compMenu.tableExportCsv', routerLink: { name: 'ComponentTableExportCsv' } },
            // 导出 XLSX 格式
            { i18nKey: 'app.compMenu.tableExportXlsx', isPlugin: true, linkUrl: `${otherUrl}#/plugin-export-xlsx/table/export`, linkTarget: '_blank' },
            // 导出 PDF 格式
            { i18nKey: 'app.compMenu.tableExportPdf', isPlugin: true, linkUrl: `${otherUrl}#/plugin-export-pdf/table/export`, linkTarget: '_blank' },
            // 指定数据
            { i18nKey: 'app.compMenu.tableSpecifyData', routerLink: { name: 'ComponentTableExportData' } },
            // 格式化单元格内容
            { i18nKey: 'app.compMenu.tableExportExportMethod', routerLink: { name: 'ComponentTableExportExportMethod' } },
            // 指定默认列
            { i18nKey: 'app.compMenu.tableExportColumns', routerLink: { name: 'ComponentTableExportColumns' } },
            // 高级导出
            { i18nKey: 'app.compMenu.tableExportAdvanced', routerLink: { name: 'ComponentTableExportAdvanced' } }
          ]
        },
        {
          // 导入数据
          i18nKey: 'app.compMenu.tableImportData',
          children: [
            // 导入数据
            { i18nKey: 'app.compMenu.tableImportBase', routerLink: { name: 'ComponentTableImportBase' } },
            // 导入 XLSX 格式
            { i18nKey: 'app.compMenu.tableImportXlsx', isPlugin: true, linkUrl: `${otherUrl}#/plugin-export-xlsx/table/import`, linkTarget: '_blank' },
            // 高级导入
            { i18nKey: 'app.compMenu.tableImportAdvanced', routerLink: { name: 'ComponentTableImportAdvanced' } }
          ]
        },
        {
          // 打印表格
          i18nKey: 'app.compMenu.tablePrintTable',
          children: [
            // 打印表格
            { i18nKey: 'app.compMenu.tablePrintBase', routerLink: { name: 'ComponentTablePrintBase' } },
            // 高级打印
            { i18nKey: 'app.compMenu.tablePrintAdvanced', routerLink: { name: 'ComponentTablePrintAdvanced' } },
            // 实现将表格切割为多页打印
            { i18nKey: 'app.compMenu.tablePrintPage', routerLink: { name: 'ComponentTablePrintPage' } },
            // 实现打印多张表格
            { i18nKey: 'app.compMenu.tablePrintMultilist', routerLink: { name: 'ComponentTablePrintMultilist' } },
            // 实现打印出货单
            { i18nKey: 'app.compMenu.tablePrintOrder', routerLink: { name: 'ComponentTablePrintOrder' } }
          ]
        },
        {
          // 虚拟滚动（超大数据量表格）
          i18nKey: 'app.compMenu.tableVirtualScrollLargeData',
          children: [
            // 纵向虚拟滚动
            { i18nKey: 'app.compMenu.tableScrollVertical', routerLink: { name: 'ComponentTableScrollVertical' } },
            // 横向虚拟滚动
            { i18nKey: 'app.compMenu.tableScrollHorizontal', routerLink: { name: 'ComponentTableScrollHorizontal' } },
            // 纵向和横向
            { i18nKey: 'app.compMenu.tableScrollHV', routerLink: { name: 'ComponentTableScrollHV' }, keywords: 'loadData,reloadData' },
            // 函数式加载数据
            { i18nKey: 'app.compMenu.tableScrollLoadData', routerLink: { name: 'ComponentTableScrollLoadData' }, keywords: 'loadData,reloadData' },
            // 冻结列 + 复杂渲染
            { i18nKey: 'app.compMenu.tableScrollFixed', routerLink: { name: 'ComponentTableScrollFixed' } },
            // { i18nKey: 'app.aside.menu.tableScrollModeComplexRender', routerLink: { name: 'ComponentTableScrollMode' } },
            // 设置行高
            { i18nKey: 'app.compMenu.tableScrollRowHeight', routerLink: { name: 'ComponentTableScrollRowHeight' } },
            // 自适应行高
            { i18nKey: 'app.compMenu.tableScrollAutoRowHeight', routerLink: { name: 'ComponentTableScrollAutoRowHeight' }, keywords: '自适应行高,自适应高度,auto-height' },
            // 自适应行高 + 纵向和横向
            { i18nKey: 'app.compMenu.tableScrollAutoRowVH', routerLink: { name: 'ComponentTableScrollAutoRowVH' }, keywords: '自适应行高,自适应高度,auto-height' },
            // 自适应行高 + 复杂渲染
            { i18nKey: 'app.compMenu.tableScrollAutoRowFixed', routerLink: { name: 'ComponentTableScrollAutoRowFixed' }, keywords: '自适应行高,自适应高度,auto-height' },
            // 使用分组表头
            { i18nKey: 'app.compMenu.tableScrollGroup', routerLink: { name: 'ComponentTableScrollGroup' } },
            // 按键导航
            { i18nKey: 'app.compMenu.tableScrollKeyboard', routerLink: { name: 'ComponentTableScrollKeyboard' } },
            // 单元格合并
            { i18nKey: 'app.compMenu.tableScrollMerge', routerLink: { name: 'ComponentTableScrollMerge' } },
            // 树形 + 纵向
            { i18nKey: 'app.compMenu.tableScrollTree', routerLink: { name: 'ComponentTableScrollTree' } },
            // 树形 + 纵向和横向
            { i18nKey: 'app.compMenu.tableScrollHVTree', routerLink: { name: 'ComponentTableScrollHVTree' } },
            // 可编辑 + 横向
            { i18nKey: 'app.compMenu.tableScrollEdit', routerLink: { name: 'ComponentTableScrollEdit' } },
            // 可编辑 + 纵向和横向
            { i18nKey: 'app.compMenu.tableScrollHVEdit', routerLink: { name: 'ComponentTableScrollHVEdit' } }
          ]
        },
        {
          // 表格搜索
          i18nKey: 'app.compMenu.tableTableSearch',
          children: [
            // 实现表格搜索
            { i18nKey: 'app.compMenu.tableSearchList', routerLink: { name: 'ComponentTableSearchList' } },
            // 实现树形表格搜索
            { i18nKey: 'app.compMenu.tableSearchTree', routerLink: { name: 'ComponentTableSearchTree' } },
            // 查找与替换
            { i18nKey: 'app.compMenu.tableFindAndReplace', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_fnr' }, query: { previewPath: '%2FextendCellArea%2Ftable%2Fexcel%2Ffnr' } } }
          ]
        },
        {
          // 滚动条
          i18nKey: 'app.compMenu.tableScrollbar',
          children: [
            {
              // 原生滚动条
              i18nKey: 'app.compMenu.tableNativeScrollbar',
              children: [
                // 滚动条宽度
                { i18nKey: 'app.compMenu.tableScrollbarNativeBarStyle', routerLink: { name: 'ComponentTableScrollbarNativeBarStyle' } },
                // 滚动条位置
                { i18nKey: 'app.compMenu.tableScrollbarNativeBarPos', routerLink: { name: 'ComponentTableScrollbarNativeBarPos' } }
              ]
            },
            {
              // 虚拟滚动条
              i18nKey: 'app.compMenu.tableVirtualScrollbar',
              children: [
                // 使用滚动条
                { i18nKey: 'app.compMenu.tableScrollbarUseScrollbarScrollbar', routerLink: { name: 'ComponentTableScrollbarUseScrollbarScrollbar' } },
                // 滚动条宽度
                { i18nKey: 'app.compMenu.tableScrollbarUseScrollbarBarWidth', routerLink: { name: 'ComponentTableScrollbarUseScrollbarBarWidth' } },
                // 滚动条颜色
                { i18nKey: 'app.compMenu.tableScrollbarUseScrollbarBarColor', routerLink: { name: 'ComponentTableScrollbarUseScrollbarBarColor' } },
                // 显示位置
                { i18nKey: 'app.compMenu.tableScrollbarUseScrollbarPosition', routerLink: { name: 'ComponentTableScrollbarUseScrollbarPosition' } },
                // 自动隐藏
                { i18nKey: 'app.compMenu.tableScrollbarUseScrollbarAutoHide', routerLink: { name: 'ComponentTableScrollbarUseScrollbarAutoHide' } }
              ]
            }
          ]
        },
        {
          // 事件监听
          i18nKey: 'app.compMenu.tableEventListen',
          children: [
            // 准备就绪
            { i18nKey: 'app.compMenu.tableEventsReady', routerLink: { name: 'ComponentTableEventsReady' } },
            // 数据加载事件
            { i18nKey: 'app.compMenu.tableEventsRendered', routerLink: { name: 'ComponentTableEventsRendered' } },
            // 点击/双击事件
            { i18nKey: 'app.compMenu.tableEventsClick', routerLink: { name: 'ComponentTableEventsClick' } },
            // 滚动事件
            { i18nKey: 'app.compMenu.tableEventsScroll', routerLink: { name: 'ComponentTableEventsScroll' } }
          ]
        },
        {
          // 功能示例
          i18nKey: 'app.compMenu.tableFeatureExamples',
          children: [
            // 实现多行文本溢出省略
            { i18nKey: 'app.compMenu.tableOtherLineEllipsis', routerLink: { name: 'ComponentTableOtherLineEllipsis' } },
            // 在页签中使用
            { i18nKey: 'app.compMenu.tableOtherTabs', routerLink: { name: 'ComponentTableOtherTabs' } },
            // 实现折叠列
            { i18nKey: 'app.compMenu.tableOtherCollapseColumn', routerLink: { name: 'ComponentTableOtherCollapseColumn' } },
            // 实现记账凭证
            { i18nKey: 'app.compMenu.tableOtherBookkeepingVoucher', routerLink: { name: 'ComponentTableOtherBookkeepingVoucher' } },
            // 实现左边树和右边表格
            { i18nKey: 'app.compMenu.tableOtherLeftRight', routerLink: { name: 'ComponentTableOtherLeftRight' } }
          ]
        }
      ]
    },
    gridNavConfig,
    {
      // 扩展插件库
      i18nKey: 'app.compMenu.tableOtherPlugin',
      icon: 'vxe-icon-more',
      children: [
        // 单元格图表插件
        { i18nKey: 'app.compMenu.tableCellChartPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-chart/table/bar`, linkTarget: '_blank' },
        // 右键菜单插件
        { i18nKey: 'app.compMenu.tableContextMenuPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-menu/table/full`, linkTarget: '_blank' },
        // 数据校验插件
        { i18nKey: 'app.compMenu.tableValidationPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-validator/table/base`, linkTarget: '_blank' },
        // 导出 XLSX 插件
        { i18nKey: 'app.compMenu.tableExportXlsxPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-export-xlsx/table/export`, linkTarget: '_blank' },
        // 导出 PDF 插件
        { i18nKey: 'app.compMenu.tableExportPdfPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-export-pdf/table/export`, linkTarget: '_blank' },
        // 甘特图扩展
        { i18nKey: 'app.compMenu.tableExportGantt', linkUrl: `https://gantt.vxeui.com/v${vxeVersion}/`, linkTarget: '_blank' },
        // 更多第三方扩展插件
        { i18nKey: 'app.compMenu.tableMoreThirdPartyPlugins', isPlugin: true, linkUrl: `${otherUrl}`, linkTarget: '_blank' }
      ]
    },
    {
      // Css 变量
      i18nKey: 'app.compMenu.tableVar',
      icon: 'vxe-icon-style',
      children: [
        // 字体大小
        { i18nKey: 'app.compMenu.cssVarTableFontSize', routerLink: { name: 'CssVarTableFontSize' } },
        // 字体颜色
        { i18nKey: 'app.compMenu.cssVarTableFontColor', routerLink: { name: 'CssVarTableFontColor' } },
        // 单元格边框
        { i18nKey: 'app.compMenu.cssVarTableBorder', routerLink: { name: 'CssVarTableBorder' } },
        // 表格背景色
        { i18nKey: 'app.compMenu.cssVarTableBackground', routerLink: { name: 'CssVarTableBackground' } },
        // 斑马线条纹背景色
        { i18nKey: 'app.compMenu.cssVarTableStripe', routerLink: { name: 'CssVarTableStripe' } },
        // 圆角
        { i18nKey: 'app.compMenu.cssVarTableRound', routerLink: { name: 'CssVarTableRound' } },
        // 行与列上移背景色
        { i18nKey: 'app.compMenu.cssVarTableRowColHover', routerLink: { name: 'CssVarTableRowColHover' } },
        // 当前行与列背景色
        { i18nKey: 'app.compMenu.cssVarTableRowColCurrent', routerLink: { name: 'CssVarTableRowColCurrent' } },
        // 单元格默认高度
        { i18nKey: 'app.compMenu.cssVarTableRowHeight', routerLink: { name: 'CssVarTableRowHeight' } },
        // 滚动条样式
        { i18nKey: 'app.compMenu.cssVarTableScrollbar', routerLink: { name: 'CssVarTableScrollbar' } },
        // 校验提示框
        { i18nKey: 'app.compMenu.cssVarTableValid', routerLink: { name: 'CssVarTableValid' } }
      ]
    },
    {
      // 单元格 - 格式化（全局复用）
      i18nKey: 'app.compMenu.tableGlobalFormats',
      icon: 'vxe-icon-code',
      children: [
        { title: 'API', routerLink: { name: 'GlobalFormatsTableAPI' } },
        // 单元格
        { i18nKey: 'app.compMenu.globalFormatsTableBase', routerLink: { name: 'GlobalFormatsTableBase' } }
      ]
    },
    {
      // 右键菜单（全局复用）
      i18nKey: 'app.compMenu.tableGlobalMenus',
      icon: 'vxe-icon-menu',
      children: [
        { title: 'API', routerLink: { name: 'GlobalMenusTableAPI' } },
        // 右键菜单
        { i18nKey: 'app.compMenu.globalMenusTableBase', routerLink: { name: 'GlobalMenusTableBase' } },
        // 便捷配置 Code 插件
        { i18nKey: 'app.compMenu.tableConvenientCodePlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-menu/table/full`, linkTarget: '_blank' }
      ]
    },
    {
      // 工具栏指令（全局复用）
      i18nKey: 'app.compMenu.tableGlobalCommands',
      icon: 'vxe-icon-tree-select',
      children: [
        { title: 'API', routerLink: { name: 'GlobalCommandsTableAPI' } },
        // 工具栏
        { i18nKey: 'app.compMenu.globalCommandsTableBase', routerLink: { name: 'GlobalCommandsTableBase' } }
      ]
    },
    {
      // 校验（全局复用）
      i18nKey: 'app.compMenu.tableGlobalValidators',
      icon: 'vxe-icon-warning-circle',
      children: [
        { title: 'API', routerLink: { name: 'GlobalValidatorsTableAPI' } },
        // 单元格校验
        { i18nKey: 'app.compMenu.globalValidatorsTableBase', routerLink: { name: 'GlobalValidatorsTableBase' } },
        // 便捷校验配置插件
        { i18nKey: 'app.compMenu.tableConvenientValidationConfigPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-validator/table/base`, linkTarget: '_blank' }
      ]
    },
    {
      // 渲染器（高阶复用）
      i18nKey: 'app.compMenu.tableGlobalRenderer',
      icon: 'vxe-icon-code',
      children: [
        { title: 'API', routerLink: { name: 'GlobalRendererTableAPI' } },
        {
          // 单元格
          i18nKey: 'app.compMenu.tableCell',
          children: [
            { title: 'API', routerLink: { name: 'GlobalRendererTableDefaultApi' }, keywords: 'cell-render' },
            // 实现单元格超链接
            { i18nKey: 'app.compMenu.globalRendererTableDefaultMyLink', routerLink: { name: 'GlobalRendererTableDefaultMyLink' }, keywords: 'cell-render' },
            // 实现单元格图片预览
            { i18nKey: 'app.compMenu.globalRendererTableDefaultMyImg', routerLink: { name: 'GlobalRendererTableDefaultMyImg' }, keywords: 'cell-render' },
            // 实现单元格金额格式化
            { i18nKey: 'app.compMenu.globalRendererTableDefaultMyAmount', routerLink: { name: 'GlobalRendererTableDefaultMyAmount' }, keywords: 'cell-render' },
            // 实现表头超链接
            { i18nKey: 'app.compMenu.globalRendererTableDefaultMyHeaderLink', routerLink: { name: 'GlobalRendererTableDefaultMyHeaderLink' }, keywords: 'cell-render' },
            // 实现表尾金额格式化
            { i18nKey: 'app.compMenu.globalRendererTableDefaultMyFooterAmount', routerLink: { name: 'GlobalRendererTableDefaultMyFooterAmount' }, keywords: 'cell-render' },
            // 实现完整金额格式化
            { i18nKey: 'app.compMenu.globalRendererTableDefaultMyFullAmount', routerLink: { name: 'GlobalRendererTableDefaultMyFullAmount' }, keywords: 'cell-render' },
            // 实现通用操作按钮
            { i18nKey: 'app.compMenu.globalRendererTableDefaultMyCellBtn', routerLink: { name: 'GlobalRendererTableDefaultMyCellBtn' }, keywords: 'cell-render' },
            // 同时使用 formatter
            { i18nKey: 'app.compMenu.globalRendererTableDefaultMyCellStyle', routerLink: { name: 'GlobalRendererTableDefaultMyCellStyle' }, keywords: 'cell-render' },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.tableIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/table/cell/el-switch`, linkTarget: '_blank' }
          ]
        },
        {
          // 工具栏
          i18nKey: 'app.compMenu.tableToolbar',
          children: [
            // 实现左侧操作按钮
            { i18nKey: 'app.compMenu.globalRendererTableToolbarBtn', routerLink: { name: 'GlobalRendererTableToolbarBtn' }, keywords: 'button-render' },
            // 实现右侧工具按钮
            { i18nKey: 'app.compMenu.globalRendererTableToolbarTool', routerLink: { name: 'GlobalRendererTableToolbarTool' }, keywords: 'tool-render' }
          ]
        },
        {
          // 筛选
          i18nKey: 'app.compMenu.tableFilter',
          children: [
            // 实现一个输入筛选
            { i18nKey: 'app.compMenu.globalRendererTableFilterMyFilterInput', routerLink: { name: 'GlobalRendererTableFilterMyFilterInput' }, keywords: 'filter-render' },
            // 实现一个多条件筛选
            { i18nKey: 'app.compMenu.globalRendererTableFilterMyFilterComplex', routerLink: { name: 'GlobalRendererTableFilterMyFilterComplex' }, keywords: 'filter-render' },
            // 实现一个显示列表的筛选
            { i18nKey: 'app.compMenu.globalRendererTableFilterMyFilterContent', routerLink: { name: 'GlobalRendererTableFilterMyFilterContent' }, keywords: 'filter-render' },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.tableIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/table/filter/el-input`, linkTarget: '_blank', keywords: 'filter-render' },
            // 更多筛选插件
            { i18nKey: 'app.compMenu.tableMoreFilterPlugins', isEnterprise: true, linkUrl: 'https://vxetable.cn/plugins/', linkTarget: '_blank' }
          ]
        },
        {
          // 空数据提示
          i18nKey: 'app.compMenu.tableEmptyTip',
          children: [
            // 实现一个空数据显示文字
            { i18nKey: 'app.compMenu.globalRendererTableMyEmptyImg', routerLink: { name: 'GlobalRendererTableMyEmptyImg' }, keywords: 'empty-render' },
            // 实现一个空数据显示图片
            { i18nKey: 'app.compMenu.globalRendererTableMyEmptyText', routerLink: { name: 'GlobalRendererTableMyEmptyText' }, keywords: 'empty-render' }
          ]
        },
        {
          // 展开行
          i18nKey: 'app.compMenu.tableExpandRow',
          children: [
            // 实现一个展开列表
            { i18nKey: 'app.compMenu.globalRendererTableExpandMyExpandList', routerLink: { name: 'GlobalRendererTableExpandMyExpandList' }, keywords: 'content-render' },
            // 实现一个展开表格
            { i18nKey: 'app.compMenu.globalRendererTableExpandMyExpandTable', routerLink: { name: 'GlobalRendererTableExpandMyExpandTable' }, keywords: 'content-render' }
          ]
        },
        {
          // 可编辑
          i18nKey: 'app.compMenu.tableEditable',
          children: [
            // 实现一个金额输入
            { i18nKey: 'app.compMenu.globalRendererTableEditMyEditAmount', routerLink: { name: 'GlobalRendererTableEditMyEditAmount' }, keywords: 'edit-render' },
            // 实现一个下拉表格
            { i18nKey: 'app.compMenu.globalRendererTableEditMyEditPulldown', routerLink: { name: 'GlobalRendererTableEditMyEditPulldown' }, keywords: 'edit-render' },
            // 与 cell-render 组合使用
            { i18nKey: 'app.compMenu.globalRendererTableEditMixRender', routerLink: { name: 'GlobalRendererTableEditMixRender' }, keywords: 'edit-render' },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.tableIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/table/edit/el-input`, linkTarget: '_blank' }
          ]
        }
      ]
    },
    {
      // 事件拦截（高级用法）
      i18nKey: 'app.compMenu.tableGlobalInterceptor',
      icon: 'vxe-icon-no-drop',
      children: [
        { title: 'API', routerLink: { name: 'GlobalInterceptorTableAPI' } },
        // 可编辑 - 兼容性处理
        { i18nKey: 'app.compMenu.globalInterceptorTableBase', routerLink: { name: 'GlobalInterceptorTableBase' } }
      ]
    }
  ]
}
