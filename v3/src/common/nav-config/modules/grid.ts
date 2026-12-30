import { NavVO, otherUrl } from '@/common/nav'

export const gridNavConfig: NavVO = {
  // 配置式表格
  i18nKey: 'app.compNames.grid',
  icon: 'vxe-icon-subtable',
  children: [
    { title: 'Grid API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'grid' } }, keywords: 'vxe-grid' },
    {
      // 基础功能
      i18nKey: 'app.compMenu.gridBasicFeatures',
      children: [
        // 基础
        { i18nKey: 'app.compMenu.gridBaseBasic', routerLink: { name: 'ComponentGridBaseBasic' } },
        // 尺寸大小
        { i18nKey: 'app.compMenu.gridBaseSize', routerLink: { name: 'ComponentGridBaseSize' } },
        // 行主键
        { i18nKey: 'app.compMenu.gridBaseRowKey', routerLink: { name: 'ComponentGridBaseRowKey' }, keywords: 'key-field' },
        // 数据类型
        { i18nKey: 'app.compMenu.gridBaseData', routerLink: { name: 'ComponentGridBaseData' } },
        // 加载数据
        { i18nKey: 'app.compMenu.gridBaseLoadData', routerLink: { name: 'ComponentGridBaseLoadData' } },
        // 表尾数据
        { i18nKey: 'app.compMenu.gridBaseFooter', routerLink: { name: 'ComponentGridBaseFooter' } },
        // 空数据提示
        { i18nKey: 'app.compMenu.gridBaseEmpty', routerLink: { name: 'ComponentGridBaseEmpty' } },
        // 边框
        { i18nKey: 'app.compMenu.gridBaseBorder', routerLink: { name: 'ComponentGridBaseBorder' } },
        // 圆角
        { i18nKey: 'app.compMenu.gridBaseRound', routerLink: { name: 'ComponentGridBaseRound' } },
        // 单元格边距
        { i18nKey: 'app.compMenu.gridBasePadding', routerLink: { name: 'ComponentGridBasePadding' } },
        // 对齐方式
        { i18nKey: 'app.compMenu.gridBaseAlign', routerLink: { name: 'ComponentGridBaseAlign' } },
        // 隐藏列
        { i18nKey: 'app.compMenu.gridBaseVisible', routerLink: { name: 'ComponentGridBaseVisible' } },
        // 设置列宽
        { i18nKey: 'app.compMenu.gridBaseWidth', routerLink: { name: 'ComponentGridBaseWidth' }, keywords: '宽度,列宽' },
        // 设置小列列宽
        { i18nKey: 'app.compMenu.gridBaseMinWidth', routerLink: { name: 'ComponentGridBaseMinWidth' }, keywords: '最小宽度,最小列宽' },
        // 设置最大列宽
        { i18nKey: 'app.compMenu.gridBaseMaxWidth', routerLink: { name: 'ComponentGridBaseMaxWidth' }, keywords: '最大宽度,最大列宽' },
        // 自适应列宽
        { i18nKey: 'app.compMenu.gridBaseAutoWidth', routerLink: { name: 'ComponentGridBaseAutoWidth' }, keywords: '宽度,根据内容,自适应列宽,width,auto' },
        // 自适应单元格高度
        { i18nKey: 'app.compMenu.gridBaseAutoBreak', routerLink: { name: 'ComponentGridBaseAutoBreak' } },
        // 溢出隐藏
        { i18nKey: 'app.compMenu.gridBaseOverflow', routerLink: { name: 'ComponentGridBaseOverflow' } },
        // 文本提示
        { i18nKey: 'app.compMenu.gridBaseTooltip', routerLink: { name: 'ComponentGridBaseTooltip' } },
        // 滚动条样式
        { i18nKey: 'app.compMenu.gridBaseScrollStyle', routerLink: { name: 'ComponentGridBaseScrollStyle' } },
        // 斑马线样式
        { i18nKey: 'app.compMenu.gridBaseStripe', routerLink: { name: 'ComponentGridBaseStripe' } },
        // 单元格样式
        { i18nKey: 'app.compMenu.gridBaseStyle', routerLink: { name: 'ComponentGridBaseStyle' } },
        // 动态样式
        { i18nKey: 'app.compMenu.gridBaseDynamicStyle', routerLink: { name: 'ComponentGridBaseDynamicStyle' } },
        // 隐藏表头
        { i18nKey: 'app.compMenu.gridBaseHeader', routerLink: { name: 'ComponentGridBaseHeader' } },
        // 高亮列
        { i18nKey: 'app.compMenu.gridBaseCurrentColumn', routerLink: { name: 'ComponentGridBaseCurrentColumn' } },
        // 高亮行
        { i18nKey: 'app.compMenu.gridBaseCurrentRow', routerLink: { name: 'ComponentGridBaseCurrentRow' } },
        // 拖拽调整列宽
        { i18nKey: 'app.compMenu.gridBaseHeaderResizableWidth', routerLink: { name: 'ComponentGridBaseHeaderResizableWidth' } },
        // 拖拽调整行高
        { i18nKey: 'app.compMenu.gridBaseHeaderResizableHeight', routerLink: { name: 'ComponentGridBaseHeaderResizableHeight' } },
        // 表格最小高度
        { i18nKey: 'app.compMenu.gridBaseHeaderMinHeight', routerLink: { name: 'ComponentGridBaseHeaderMinHeight' } },
        // 表格高度
        { i18nKey: 'app.compMenu.gridBaseHeight', routerLink: { name: 'ComponentGridBaseHeight' } },
        // 表格最大高度
        { i18nKey: 'app.compMenu.gridBaseMaxHeight', routerLink: { name: 'ComponentGridBaseMaxHeight' } },
        // 表格响应式高度
        { i18nKey: 'app.compMenu.gridBaseAutoHeight', routerLink: { name: 'ComponentGridBaseAutoHeight' } },
        // 设置列高
        { i18nKey: 'app.compMenu.gridBaseColumnHeight', routerLink: { name: 'ComponentGridBaseColumnHeight' } },
        // 设置行高
        { i18nKey: 'app.compMenu.gridBaseRowHeight', routerLink: { name: 'ComponentGridBaseRowHeight' } },
        // 冻结列
        { i18nKey: 'app.compMenu.gridBaseFixed', routerLink: { name: 'ComponentGridBaseFixed' } },
        // 冻结表头和列
        { i18nKey: 'app.compMenu.gridBaseFixedFull', routerLink: { name: 'ComponentGridBaseFixedFull' } },
        // 分组表头
        { i18nKey: 'app.compMenu.gridBaseGroup', routerLink: { name: 'ComponentGridBaseGroup' } },
        // 排序
        { i18nKey: 'app.compMenu.gridBaseSort', routerLink: { name: 'ComponentGridBaseSort' } },
        // 筛选
        { i18nKey: 'app.compMenu.gridBaseFilter', routerLink: { name: 'ComponentGridBaseFilter' } },
        // 加载中
        { i18nKey: 'app.compMenu.gridBaseLoading', routerLink: { name: 'ComponentGridBaseLoading' } },
        // 格式化内容
        { i18nKey: 'app.compMenu.gridBaseFormat', routerLink: { name: 'ComponentGridBaseFormat' } },
        // 序号
        { i18nKey: 'app.compMenu.gridBaseSeq', routerLink: { name: 'ComponentGridBaseSeq' } },
        // 单选框
        { i18nKey: 'app.compMenu.gridBaseRadio', routerLink: { name: 'ComponentGridBaseRadio' } },
        // 复选框
        { i18nKey: 'app.compMenu.gridBaseSelection', routerLink: { name: 'ComponentGridBaseSelection' } },
        // 标题前缀图标
        { i18nKey: 'app.compMenu.gridBaseTitlePrefix', routerLink: { name: 'ComponentGridBaseTitlePrefix' }, keywords: 'title-prefix' },
        // 标题后缀图标
        { i18nKey: 'app.compMenu.gridBaseTitleSuffix', routerLink: { name: 'ComponentGridBaseTitleSuffix' }, keywords: 'title-suffix' },
        // HTML 类型
        { i18nKey: 'app.compMenu.gridBaseHtml', routerLink: { name: 'ComponentGridBaseHtml' } },
        // 列配置
        { i18nKey: 'app.compMenu.gridBaseColumns', routerLink: { name: 'ComponentGridBaseColumns' } },
        // 权限码
        { i18nKey: 'app.compMenu.gridBasePermissionCode', routerLink: { name: 'ComponentGridBasePermissionCode' } },
        // 完整案例
        { i18nKey: 'app.compMenu.gridBaseFull', routerLink: { name: 'ComponentGridBaseFull' } },
        // 获取表格数据
        { i18nKey: 'app.compMenu.gridBaseGetData', routerLink: { name: 'ComponentGridBaseGetData' } },
        // 数据表格列
        { i18nKey: 'app.compMenu.gridBaseGetColumn', routerLink: { name: 'ComponentGridBaseGetColumn' } }
      ]
    },
    {
      // 单元格配置
      i18nKey: 'app.compMenu.gridCellConfig',
      children: [
        // 设置列宽
        { i18nKey: 'app.compMenu.gridCellWidth', routerLink: { name: 'ComponentGridCellWidth' }, keywords: '设置列宽，单元格宽度' },
        // 设置行高
        { i18nKey: 'app.compMenu.gridCellHeight', routerLink: { name: 'ComponentGridCellHeight' }, keywords: '设置单元格高度，设置行高度' },
        // 设置单元格边距
        { i18nKey: 'app.compMenu.gridCellPadding', routerLink: { name: 'ComponentGridCellPadding' }, keywords: '设置边距，单元格边距' },
        // 设置垂直对齐
        { i18nKey: 'app.compMenu.gridCellVerticalAlign', routerLink: { name: 'ComponentGridCellVerticalAlign' }, keywords: '设置单元格垂直对齐' }
      ]
    },
    {
      // 单元格提示
      i18nKey: 'app.compMenu.gridCellTip',
      children: [
        // 默认提示方式
        { i18nKey: 'app.compMenu.gridCellTipMode', routerLink: { name: 'ComponentGridCellTipMode' }, keywords: 'tooltip' },
        // 自定义单元格提示
        { i18nKey: 'app.compMenu.gridCellTipShowAll', routerLink: { name: 'ComponentGridCellTipShowAll' }, keywords: '工具提示，溢出提示' },
        // 自定义宽高
        { i18nKey: 'app.compMenu.gridCellTipWh', routerLink: { name: 'ComponentGridCellTipWh' }, keywords: '自定义工具提示' }
      ]
    },
    {
      // 单元格合并
      i18nKey: 'app.compMenu.gridCellMerge',
      children: [
        // 将多行进行合并
        { i18nKey: 'app.compMenu.gridMergeRow', routerLink: { name: 'ComponentGridMergeRow' } },
        // 将多列进行合并
        { i18nKey: 'app.compMenu.gridMergeColumn', routerLink: { name: 'ComponentGridMergeColumn' } },
        // 合并行与列
        { i18nKey: 'app.compMenu.gridMergeAll', routerLink: { name: 'ComponentGridMergeAll' } },
        // 表尾合并
        { i18nKey: 'app.compMenu.gridMergeFooter', routerLink: { name: 'ComponentGridMergeFooter' } },
        // 表头合并
        { i18nKey: 'app.compMenu.gridMergeHeader', routerLink: { name: 'ComponentGridMergeHeader' } },
        // 自定义合并行与列
        { i18nKey: 'app.compMenu.gridMergeSpanMethod', routerLink: { name: 'ComponentGridMergeSpanMethod' } },
        // 与排序同时使用
        { i18nKey: 'app.compMenu.gridMergeSort', routerLink: { name: 'ComponentGridMergeSort' } },
        // 与筛选同时使用
        { i18nKey: 'app.compMenu.gridMergeFilter', routerLink: { name: 'ComponentGridMergeFilter' } },
        // 实现横向合并树
        { i18nKey: 'app.compMenu.gridMergeHorizontal', routerLink: { name: 'ComponentGridMergeHorizontal' } },
        // 使用合并列来展示分类
        { i18nKey: 'app.compMenu.gridMergeVnGroup', routerLink: { name: 'ComponentGridMergeVnGroup' } },
        // 快捷键合并
        { i18nKey: 'app.compMenu.gridShortcutMerge', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_merge' }, query: { previewPath: '%2FextendCellArea%2Fgrid%2Fbase%2Fmerge' } } }
      ]
    },
    {
      // 表尾数据
      i18nKey: 'app.compMenu.gridFooterData',
      children: [
        // 是否启用表尾
        { i18nKey: 'app.compMenu.gridFooterShowFooter', routerLink: { name: 'ComponentGridFooterShowFooter' } },
        // 标准结构
        { i18nKey: 'app.compMenu.gridFooterFooterData', routerLink: { name: 'ComponentGridFooterFooterData' } },
        // 自定义数据方法
        { i18nKey: 'app.compMenu.gridFooterFooterMethod', routerLink: { name: 'ComponentGridFooterFooterMethod' } },
        // 格式化表尾内容
        { i18nKey: 'app.compMenu.gridFooterFooterFormat', routerLink: { name: 'ComponentGridFooterFooterFormat' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.gridFooterTemplate', routerLink: { name: 'ComponentGridFooterTemplate' } }
      ]
    },
    {
      // 单选框
      i18nKey: 'app.compMenu.gridRadio',
      children: [
        // 高亮选择行
        { i18nKey: 'app.compMenu.gridRadioHighlight', routerLink: { name: 'ComponentGridRadioHighlight' } },
        // 禁用
        { i18nKey: 'app.compMenu.gridRadioCheckMethod', routerLink: { name: 'ComponentGridRadioCheckMethod' } },
        // 显示隐藏
        { i18nKey: 'app.compMenu.gridRadioVisibleMethod', routerLink: { name: 'ComponentGridRadioVisibleMethod' } },
        // 触发方式
        { i18nKey: 'app.compMenu.gridRadioTrigger', routerLink: { name: 'ComponentGridRadioTrigger' } },
        // 可取消
        { i18nKey: 'app.compMenu.gridRadioStrict', routerLink: { name: 'ComponentGridRadioStrict' } },
        // 列头按钮
        { i18nKey: 'app.compMenu.gridRadioHeaderBtn', routerLink: { name: 'ComponentGridRadioHeaderBtn' } },
        // 自定义模板
        { i18nKey: 'app.compMenu.gridRadioTemplate', routerLink: { name: 'ComponentGridRadioTemplate' } }
      ]
    },
    {
      // 复选框
      i18nKey: 'app.compMenu.gridCheckbox',
      children: [
        // 高亮选择行
        { i18nKey: 'app.compMenu.gridCheckboxHighlight', routerLink: { name: 'ComponentGridCheckboxHighlight' } },
        // 绑定字段
        { i18nKey: 'app.compMenu.gridCheckboxField', routerLink: { name: 'ComponentGridCheckboxField' } },
        // 禁用
        { i18nKey: 'app.compMenu.gridCheckboxCheckMethod', routerLink: { name: 'ComponentGridCheckboxCheckMethod' } },
        // 显示隐藏
        { i18nKey: 'app.compMenu.gridCheckboxVisibleMethod', routerLink: { name: 'ComponentGridCheckboxVisibleMethod' } },
        // 触发方式
        { i18nKey: 'app.compMenu.gridCheckboxTrigger', routerLink: { name: 'ComponentGridCheckboxTrigger' } },
        // 显示已选数量
        { i18nKey: 'app.compMenu.gridCheckboxShowRecords', routerLink: { name: 'ComponentGridCheckboxShowRecords' } },
        // 分页保留选中状态
        { i18nKey: 'app.compMenu.gridCheckboxReserve', routerLink: { name: 'ComponentGridCheckboxReserve' } },
        // 分页显示保留选中状态
        { i18nKey: 'app.compMenu.gridCheckboxShowReserveStatus', routerLink: { name: 'ComponentGridCheckboxShowReserveStatus' } },
        // 鼠标滑动范围选择
        { i18nKey: 'app.compMenu.gridCheckboxRange', routerLink: { name: 'ComponentGridCheckboxRange' } },
        // 按键批量范围选择
        { i18nKey: 'app.compMenu.gridCheckboxBatch', routerLink: { name: 'ComponentGridCheckboxBatch' } },
        // 自定义模板
        { i18nKey: 'app.compMenu.gridCheckboxTemplate', routerLink: { name: 'ComponentGridCheckboxTemplate' } },
        // 自定义实现复选框
        { i18nKey: 'app.compMenu.gridCheckboxCustomChecked', routerLink: { name: 'ComponentGridCheckboxCustomChecked' } },
        // 单元格选择-复选框
        { i18nKey: 'app.compMenu.gridCellSelectCheckbox', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_checkbox' }, query: { previewPath: '%2FextendCellArea%2Fgrid%2Fbase%2Fcheckbox' } } }
      ]
    },
    {
      // 排序
      i18nKey: 'app.compMenu.gridSort',
      children: [
        // 数据排序
        { i18nKey: 'app.compMenu.gridSortBase', routerLink: { name: 'ComponentGridSortBase' } },
        // 多字段排序
        { i18nKey: 'app.compMenu.gridSortMultiple', routerLink: { name: 'ComponentGridSortMultiple' } },
        // 触发方式
        { i18nKey: 'app.compMenu.gridSortTrigger', routerLink: { name: 'ComponentGridSortTrigger' } },
        // 自定义轮询
        { i18nKey: 'app.compMenu.gridSortOrders', routerLink: { name: 'ComponentGridSortOrders' } },
        // 按钮控制
        { i18nKey: 'app.compMenu.gridSortAllowBtn', routerLink: { name: 'ComponentGridSortAllowBtn' } },
        // 设置默认排序
        { i18nKey: 'app.compMenu.gridSortDefaultSort', routerLink: { name: 'ComponentGridSortDefaultSort' } },
        // 设置值的类型
        { i18nKey: 'app.compMenu.gridSortSortType', routerLink: { name: 'ComponentGridSortSortType' } },
        // 排序图标
        { i18nKey: 'app.compMenu.gridSortIconVisibleMethod', routerLink: { name: 'ComponentGridSortIconVisibleMethod' } },
        // 树形排序
        { i18nKey: 'app.compMenu.gridSortTree', routerLink: { name: 'ComponentGridSortTree' } },
        // 自定义排序
        { i18nKey: 'app.compMenu.gridSortSortMethod', routerLink: { name: 'ComponentGridSortSortMethod' } },
        // 服务端排序
        { i18nKey: 'app.compMenu.gridSortRemote', routerLink: { name: 'ComponentGridSortRemote' } },
        // 手动操作排序
        { i18nKey: 'app.compMenu.gridSortSetSort', routerLink: { name: 'ComponentGridSortSetSort' } }
      ]
    },
    {
      // 高亮列
      i18nKey: 'app.compMenu.gridHighlightColumn',
      children: [
        // 当前列
        { i18nKey: 'app.compMenu.gridCurrentColumnBase', routerLink: { name: 'ComponentGridCurrentColumnBase' } },
        // 手动触发
        { i18nKey: 'app.compMenu.gridCurrentColumnTrigger', routerLink: { name: 'ComponentGridCurrentColumnTrigger' } },
        // 可取消
        { i18nKey: 'app.compMenu.gridCurrentColumnStrict', routerLink: { name: 'ComponentGridCurrentColumnStrict' } },
        // 拦截选中
        { i18nKey: 'app.compMenu.gridCurrentColumnBeforeSelectMethod', routerLink: { name: 'ComponentGridCurrentColumnBeforeSelectMethod' } }
      ]
    },
    {
      // 列宽调整
      i18nKey: 'app.compMenu.gridColumnWidthResize',
      children: [
        // 拖拽模式
        { i18nKey: 'app.compMenu.gridColResizableMode', routerLink: { name: 'ComponentGridColResizableMode' } },
        // 分组列头
        { i18nKey: 'app.compMenu.gridColResizableGroup', routerLink: { name: 'ComponentGridColResizableGroup' } },
        // 冻结列
        { i18nKey: 'app.compMenu.gridColResizableFixed', routerLink: { name: 'ComponentGridColResizableFixed' } },
        // 限制拖拽最小列宽
        { i18nKey: 'app.compMenu.gridColResizableMinWidth', routerLink: { name: 'ComponentGridColResizableMinWidth' } },
        // 限制拖拽最大列宽
        { i18nKey: 'app.compMenu.gridColResizableMaxWidth', routerLink: { name: 'ComponentGridColResizableMaxWidth' } },
        // 双击自适应列宽
        { i18nKey: 'app.compMenu.gridColResizableDblclickAutoWidth', routerLink: { name: 'ComponentGridColResizableDblclickAutoWidth' } },
        // 所有单元格可拖拽
        { i18nKey: 'app.compMenu.gridColResizableAllColumnDrag', routerLink: { name: 'ComponentGridColResizableAllColumnDrag' } },
        // 手动操作列宽
        { i18nKey: 'app.compMenu.gridColResizableManual', routerLink: { name: 'ComponentGridColResizableManual' } }
      ]
    },
    {
      // 列拖拽
      i18nKey: 'app.compMenu.gridColumnDrag',
      children: [
        // 拖拽调整列顺序
        { i18nKey: 'app.compMenu.gridColDragSort', routerLink: { name: 'ComponentGridColDragSort' } },
        // 冻结列
        { i18nKey: 'app.compMenu.gridColDragFixed', routerLink: { name: 'ComponentGridColDragFixed' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.gridColDragIcon', routerLink: { name: 'ComponentGridColDragIcon' } },
        // 拖拽辅助样式
        { i18nKey: 'app.compMenu.gridColDragShowGuidesStatus', routerLink: { name: 'ComponentGridColDragShowGuidesStatus' } },
        // 触发方式
        { i18nKey: 'app.compMenu.gridColDragTrigger', routerLink: { name: 'ComponentGridColDragTrigger' } },
        // 拖拽事件
        { i18nKey: 'app.compMenu.gridColDragEvents', routerLink: { name: 'ComponentGridColDragEvents' } },
        // 自定义提示
        { i18nKey: 'app.compMenu.gridColDragTooltipMethod', routerLink: { name: 'ComponentGridColDragTooltipMethod' } },
        // 禁用按钮
        { i18nKey: 'app.compMenu.gridColDragDisabledMethod', routerLink: { name: 'ComponentGridColDragDisabledMethod' } },
        // 按钮可视
        { i18nKey: 'app.compMenu.gridColDragVisibleMethod', routerLink: { name: 'ComponentGridColDragVisibleMethod' } },
        // 拖拽拦截
        { i18nKey: 'app.compMenu.gridColDragDragMethod', routerLink: { name: 'ComponentGridColDragDragMethod' } },
        {
          // 分组表头
          i18nKey: 'app.compMenu.gridGroupHeader',
          children: [
            // 分组拖拽
            { i18nKey: 'app.compMenu.gridColDragGroup', routerLink: { name: 'ComponentGridColDragGroup' } },
            // 同层级拖拽
            { i18nKey: 'app.compMenu.gridColDragPeerDrag', routerLink: { name: 'ComponentGridColDragPeerDrag' } },
            // 跨层级拖拽
            { i18nKey: 'app.compMenu.gridColDragCrossDrag', routerLink: { name: 'ComponentGridColDragCrossDrag' } },
            // 自己拖拽给自己子级
            { i18nKey: 'app.compMenu.gridColDragSelfToChildDrag', routerLink: { name: 'ComponentGridColDragSelfToChildDrag' } },
            // 拖拽成子级
            { i18nKey: 'app.compMenu.gridColDragToChildDrag', routerLink: { name: 'ComponentGridColDragToChildDrag' } },
            // 分组个性化设置
            { i18nKey: 'app.compMenu.gridColDragGroupCustom', routerLink: { name: 'ComponentGridColDragGroupCustom' } }
          ]
        },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义提示模板
            { i18nKey: 'app.compMenu.gridColDragTemplateTip', routerLink: { name: 'ComponentGridColDragTemplateTip' } }
          ]
        },
        // 手动移动
        { i18nKey: 'app.compMenu.gridColDragManual', routerLink: { name: 'ComponentGridColDragManual' } },
        // 个性化设置
        { i18nKey: 'app.compMenu.gridColDragCustom', routerLink: { name: 'ComponentGridColDragCustom' } },
        // 同时行与列拖拽
        { i18nKey: 'app.compMenu.gridColDragRowCol', routerLink: { name: 'ComponentGridColDragRowCol' } }
      ]
    },
    {
      // 高亮行
      i18nKey: 'app.compMenu.gridHighlightRow',
      children: [
        // 当前行
        { i18nKey: 'app.compMenu.gridCurrentRowBase', routerLink: { name: 'ComponentGridCurrentRowBase' } },
        // 手动触发
        { i18nKey: 'app.compMenu.gridCurrentRowTrigger', routerLink: { name: 'ComponentGridCurrentRowTrigger' } },
        // 可取消
        { i18nKey: 'app.compMenu.gridCurrentRowStrict', routerLink: { name: 'ComponentGridCurrentRowStrict' } },
        // 拦截选中
        { i18nKey: 'app.compMenu.gridCurrentRowBeforeSelectMethod', routerLink: { name: 'ComponentGridCurrentRowBeforeSelectMethod' } }
      ]
    },
    {
      // 行高调整
      i18nKey: 'app.compMenu.gridRowHeightResize',
      children: [
        // 行高拖拽
        { i18nKey: 'app.compMenu.gridRowResizableBase', routerLink: { name: 'ComponentGridRowResizableBase' } },
        // 冻结列
        { i18nKey: 'app.compMenu.gridRowResizableFixed', routerLink: { name: 'ComponentGridRowResizableFixed' } },
        // 树结构
        { i18nKey: 'app.compMenu.gridRowResizableTree', routerLink: { name: 'ComponentGridRowResizableTree' } },
        // 拖拽按钮位置
        { i18nKey: 'app.compMenu.gridRowResizableRowResize', routerLink: { name: 'ComponentGridRowResizableRowResize' } },
        // 手动操作行高
        { i18nKey: 'app.compMenu.gridRowResizableManual', routerLink: { name: 'ComponentGridRowResizableManual' } },
        // 双击自适应行高
        { i18nKey: 'app.compMenu.gridRowResizableDblclickAutoHeight', routerLink: { name: 'ComponentGridRowResizableDblclickAutoHeight' } },
        // 所有单元格可拖拽
        { i18nKey: 'app.compMenu.gridRowResizableAllRowDrag', routerLink: { name: 'ComponentGridRowResizableAllRowDrag' } },
        // 手动刷新行高
        { i18nKey: 'app.compMenu.gridRowResizableRecalcManual', routerLink: { name: 'ComponentGridRowResizableRecalcManual' } },
        // 实现自适应文本域
        { i18nKey: 'app.compMenu.gridRowResizableTextarea', routerLink: { name: 'ComponentGridRowResizableTextarea' } },
        // 实现默认行高与自适应行高
        { i18nKey: 'app.compMenu.gridRowResizableRowDragAutoHeight', routerLink: { name: 'ComponentGridRowResizableRowDragAutoHeight' } }
      ]
    },
    {
      // 行拖拽
      i18nKey: 'app.compMenu.gridRowDrag',
      children: [
        // 拖拽调整行顺序
        { i18nKey: 'app.compMenu.gridRowDragSort', routerLink: { name: 'ComponentGridRowDragSort' } },
        // 冻结列
        { i18nKey: 'app.compMenu.gridRowDragFixed', routerLink: { name: 'ComponentGridRowDragFixed' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.gridRowDragIcon', routerLink: { name: 'ComponentGridRowDragIcon' } },
        // 拖拽辅助样式
        { i18nKey: 'app.compMenu.gridRowDragShowGuidesStatus', routerLink: { name: 'ComponentGridRowDragShowGuidesStatus' } },
        // 触发方式
        { i18nKey: 'app.compMenu.gridRowDragTrigger', routerLink: { name: 'ComponentGridRowDragTrigger' } },
        // 拖拽事件
        { i18nKey: 'app.compMenu.gridRowDragEvents', routerLink: { name: 'ComponentGridRowDragEvents' } },
        // 自定义提示
        { i18nKey: 'app.compMenu.gridRowDragTooltipMethod', routerLink: { name: 'ComponentGridRowDragTooltipMethod' } },
        // 禁用按钮
        { i18nKey: 'app.compMenu.gridRowDragDisabledMethod', routerLink: { name: 'ComponentGridRowDragDisabledMethod' } },
        // 按钮可视
        { i18nKey: 'app.compMenu.gridRowDragVisibleMethod', routerLink: { name: 'ComponentGridRowDragVisibleMethod' } },
        // 拖拽拦截
        { i18nKey: 'app.compMenu.gridRowDragDragMethod', routerLink: { name: 'ComponentGridRowDragDragMethod' } },
        {
          // 树结构
          i18nKey: 'app.compMenu.gridTree',
          children: [
            // 树拖拽
            { i18nKey: 'app.compMenu.gridRowDragTreeBase', routerLink: { name: 'ComponentGridRowDragTreeBase' } },
            // 同层级拖拽
            { i18nKey: 'app.compMenu.gridRowDragTreePeerDrag', routerLink: { name: 'ComponentGridRowDragTreePeerDrag' } },
            // 跨层级拖拽
            { i18nKey: 'app.compMenu.gridRowDragTreeCossDrag', routerLink: { name: 'ComponentGridRowDragTreeCossDrag' } },
            // 自己拖拽给自己子级
            { i18nKey: 'app.compMenu.gridRowDragTreeSelfToChildDrag', routerLink: { name: 'ComponentGridRowDragTreeSelfToChildDrag' } },
            // 拖拽成子级
            { i18nKey: 'app.compMenu.gridRowDragTreeToChildDrag', routerLink: { name: 'ComponentGridRowDragTreeToChildDrag' } },
            // 拖拽辅助样式
            { i18nKey: 'app.compMenu.gridRowDragTreeShowGuidesStatus', routerLink: { name: 'ComponentGridRowDragTreeShowGuidesStatus' } },
            // 拖拽二次确认
            { i18nKey: 'app.compMenu.gridRowDragTreeDragMethod', routerLink: { name: 'ComponentGridRowDragTreeDragMethod' } },
            // 懒加载
            { i18nKey: 'app.compMenu.gridRowDragTreeLazy', routerLink: { name: 'ComponentGridRowDragTreeLazy' } },
            // 手动移动
            { i18nKey: 'app.compMenu.gridRowDragTreeManual', routerLink: { name: 'ComponentGridRowDragTreeManual' } },
            // 跨表拖拽
            { i18nKey: 'app.compMenu.gridRowDragTreeCossTable', routerLink: { name: 'ComponentGridRowDragTreeCossTable' } }
          ]
        },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义提示模板
            { i18nKey: 'app.compMenu.gridRowDragTemplateTip', routerLink: { name: 'ComponentGridRowDragTemplateTip' } }
          ]
        },
        // 手动移动
        { i18nKey: 'app.compMenu.gridRowDragManual', routerLink: { name: 'ComponentGridRowDragManual' } },
        // 跨表拖拽
        { i18nKey: 'app.compMenu.gridRowDragCossTable', routerLink: { name: 'ComponentGridRowDragCossTable' } }
      ]
    },
    {
      // 行分组
      i18nKey: 'app.compMenu.gridRowGroup',
      children: [
        // 行分组
        { i18nKey: 'app.compMenu.gridRowGroupBasic', routerLink: { name: 'ComponentGridRowGroupBasic' } },
        // 合并多个字段进行分组
        { i18nKey: 'app.compMenu.gridRowGroupMultiField', routerLink: { name: 'ComponentGridRowGroupMultiField' } },
        // 按多字个列进行分组
        { i18nKey: 'app.compMenu.gridRowGroupGroupFields', routerLink: { name: 'ComponentGridRowGroupGroupFields' } },
        {
          // 单选框
          i18nKey: 'app.compMenu.gridRadio',
          children: [
            // 单选框
            { i18nKey: 'app.compMenu.gridRowGroupRadioBse', routerLink: { name: 'ComponentGridRowGroupRadioBse' } },
            // 限制选中
            { i18nKey: 'app.compMenu.gridRowGroupRadioChecked', routerLink: { name: 'ComponentGridRowGroupRadioChecked' } }
          ]
        },
        {
          // 复选框
          i18nKey: 'app.compMenu.gridCheckbox',
          children: [
            // 复选框
            { i18nKey: 'app.compMenu.gridRowGroupCheckboxBase', routerLink: { name: 'ComponentGridRowGroupCheckboxBase' } },
            // 分组不关联
            { i18nKey: 'app.compMenu.gridRowGroupCheckboxCheckStrictly', routerLink: { name: 'ComponentGridRowGroupCheckboxCheckStrictly' } },
            // 分组不关联与全选
            { i18nKey: 'app.compMenu.gridRowGroupCheckboxStrictlyHeader', routerLink: { name: 'ComponentGridRowGroupCheckboxStrictlyHeader' } },
            // 限制选中
            { i18nKey: 'app.compMenu.gridRowGroupCheckboxChecked', routerLink: { name: 'ComponentGridRowGroupCheckboxChecked' } }
          ]
        },
        // 手风琴效果
        { i18nKey: 'app.compMenu.gridRowGroupAccordion', routerLink: { name: 'ComponentGridRowGroupAccordion' } },
        // 默认展开
        { i18nKey: 'app.compMenu.gridRowGroupExpandGroupFields', routerLink: { name: 'ComponentGridRowGroupExpandGroupFields' } },
        // 展示方式
        { i18nKey: 'app.compMenu.gridRowGroupGroupMode', routerLink: { name: 'ComponentGridRowGroupGroupMode' } },
        // 触发方式
        { i18nKey: 'app.compMenu.gridRowGroupTrigger', routerLink: { name: 'ComponentGridRowGroupTrigger' } },
        // 冻结列
        { i18nKey: 'app.compMenu.gridRowGroupFixed', routerLink: { name: 'ComponentGridRowGroupFixed' } },
        // 分组排序
        { i18nKey: 'app.compMenu.gridRowGroupSort', routerLink: { name: 'ComponentGridRowGroupSort' } },
        // 分组筛选
        { i18nKey: 'app.compMenu.gridRowGroupFilter', routerLink: { name: 'ComponentGridRowGroupFilter' } },
        // 同时使用展开行
        { i18nKey: 'app.compMenu.gridRowGroupExpand', routerLink: { name: 'ComponentGridRowGroupExpand' } },
        // 显示分组统计
        { i18nKey: 'app.compMenu.gridRowGroupTotal', routerLink: { name: 'ComponentGridRowGroupTotal' } },
        // 显示多列合计
        { i18nKey: 'app.compMenu.gridRowGroupCount', routerLink: { name: 'ComponentGridRowGroupCount' } },
        // 表尾合计
        { i18nKey: 'app.compMenu.gridRowGroupFooter', routerLink: { name: 'ComponentGridRowGroupFooter' } },
        // 自定义分组内容
        { i18nKey: 'app.compMenu.gridRowGroupContentMethod', routerLink: { name: 'ComponentGridRowGroupContentMethod' } },
        // 自定义合并
        { i18nKey: 'app.compMenu.gridRowGroupSpanMethod', routerLink: { name: 'ComponentGridRowGroupSpanMethod' } },
        // 手动设置分组
        { i18nKey: 'app.compMenu.gridRowGroupHandleSet', routerLink: { name: 'ComponentGridRowGroupHandleSet' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义分组列内容模板
            { i18nKey: 'app.compMenu.gridRowGroupTemplateGroupContent', routerLink: { name: 'ComponentGridRowGroupTemplateGroupContent' } },
            // 自定义分组列聚合数据模板
            { i18nKey: 'app.compMenu.gridRowGroupTemplateGroupValues', routerLink: { name: 'ComponentGridRowGroupTemplateGroupValues' } }
          ]
        },
        // 分组汇总
        { i18nKey: 'app.compMenu.gridGroupSummary', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_pivot_table_table_aggregation_row_group_summary' }, query: { previewPath: '%2FextendPivotTable%2Fgrid%2Faggregation%2FrowGroupSummary' } } },
        // 实现产品分组列表
        { i18nKey: 'app.compMenu.gridRowGroupProduct1', routerLink: { name: 'ComponentGridRowGroupProduct1' } }
      ]
    },
    {
      // 展开行
      i18nKey: 'app.compMenu.gridExpandRow',
      children: [
        // 基础使用
        { i18nKey: 'app.compMenu.gridExpandBasic', routerLink: { name: 'ComponentGridExpandBasic' } },
        // 展开容器内间距
        { i18nKey: 'app.compMenu.gridExpandPadding', routerLink: { name: 'ComponentGridExpandPadding' } },
        // 展开容器高度
        { i18nKey: 'app.compMenu.gridExpandHeight', routerLink: { name: 'ComponentGridExpandHeight' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.gridExpandIcon', routerLink: { name: 'ComponentGridExpandIcon' } },
        // 触发方式
        { i18nKey: 'app.compMenu.gridExpandTrigger', routerLink: { name: 'ComponentGridExpandTrigger' } },
        // 展开按钮的显示隐藏
        { i18nKey: 'app.compMenu.gridExpandVisibleMethod', routerLink: { name: 'ComponentGridExpandVisibleMethod' } },
        // 展开与关闭的控制
        { i18nKey: 'app.compMenu.gridExpandToggleMethod', routerLink: { name: 'ComponentGridExpandToggleMethod' } },
        // 序号列
        { i18nKey: 'app.compMenu.gridExpandCustomSeq', routerLink: { name: 'ComponentGridExpandCustomSeq' } },
        // 使用冻结列
        { i18nKey: 'app.compMenu.gridExpandFixed', routerLink: { name: 'ComponentGridExpandFixed' } },
        // 展开模式
        { i18nKey: 'app.compMenu.gridExpandMode', routerLink: { name: 'ComponentGridExpandMode' } },
        // 保持全部展开状态
        { i18nKey: 'app.compMenu.gridExpandKeepAll', routerLink: { name: 'ComponentGridExpandKeepAll' } },
        // 懒加载
        { i18nKey: 'app.compMenu.gridExpandLazy', routerLink: { name: 'ComponentGridExpandLazy' } },
        // 实现展开子表格
        { i18nKey: 'app.compMenu.gridExpandChildTable', routerLink: { name: 'ComponentGridExpandChildTable' } },
        // 实现弹窗选择到子表格
        { i18nKey: 'app.compMenu.gridExpandSelectModalTable', routerLink: { name: 'ComponentGridExpandSelectModalTable' } },
        // 实现联动复选框
        { i18nKey: 'app.compMenu.gridExpandVnTree', routerLink: { name: 'ComponentGridExpandVnTree' } },
        // 实现产品列表带明细
        { i18nKey: 'app.compMenu.gridExpandProduct1', routerLink: { name: 'ComponentGridExpandProduct1' } },
        // 实现产品明细列表
        { i18nKey: 'app.compMenu.gridExpandProduct2', routerLink: { name: 'ComponentGridExpandProduct2' } }
      ]
    },
    {
      // 筛选
      i18nKey: 'app.compMenu.gridFilter',
      children: [
        // 数据筛选
        { i18nKey: 'app.compMenu.gridFilterBase', routerLink: { name: 'ComponentGridFilterBase' } },
        // 实现表尾合计
        { i18nKey: 'app.compMenu.gridFilterFooter', routerLink: { name: 'ComponentGridFilterFooter' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.gridFilterIcon', routerLink: { name: 'ComponentGridFilterIcon' } },
        // 显示隐藏图标
        { i18nKey: 'app.compMenu.gridFilterIconVisibleMethod', routerLink: { name: 'ComponentGridFilterIconVisibleMethod' } },
        // 服务端筛选
        { i18nKey: 'app.compMenu.gridFilterRemote', routerLink: { name: 'ComponentGridFilterRemote' } },
        // 服务端分页筛选
        { i18nKey: 'app.compMenu.gridFilterPager', routerLink: { name: 'ComponentGridFilterPager' } },
        // 树结构
        { i18nKey: 'app.compMenu.gridFilterTree', routerLink: { name: 'ComponentGridFilterTree' } },
        // 手动弹出
        { i18nKey: 'app.compMenu.gridFilterManual', routerLink: { name: 'ComponentGridFilterManual' } },
        // 手动筛选
        { i18nKey: 'app.compMenu.gridFilterSetFilter', routerLink: { name: 'ComponentGridFilterSetFilter' } },
        {
          // 浮动筛选
          i18nKey: 'app.compMenu.gridFloatingFilter',
          children: [
            // VxeInput
            { i18nKey: 'app.compMenu.gridFilterFloatingVxeInput', routerLink: { name: 'ComponentGridFilterFloatingVxeInput' } },
            // VxeNumberInput
            { i18nKey: 'app.compMenu.gridFilterFloatingVxeNumberInput', routerLink: { name: 'ComponentGridFilterFloatingVxeNumberInput' } },
            // VxeSelect
            { i18nKey: 'app.compMenu.gridFilterFloatingVxeSelect', routerLink: { name: 'ComponentGridFilterFloatingVxeSelect' } },
            // VxeDatePicker
            { i18nKey: 'app.compMenu.gridFilterFloatingVxeDatePicker', routerLink: { name: 'ComponentGridFilterFloatingVxeDatePicker' } },
            // VxeDateRangePicker
            { i18nKey: 'app.compMenu.gridFilterFloatingVxeDateRangePicker', routerLink: { name: 'ComponentGridFilterFloatingVxeDateRangePicker' } },
            // VxeTreeSelect
            { i18nKey: 'app.compMenu.gridFilterFloatingVxeTreeSelect', routerLink: { name: 'ComponentGridFilterFloatingVxeTreeSelect' } },
            // 显示图标
            { i18nKey: 'app.compMenu.gridFilterFloatingShowIcon', routerLink: { name: 'ComponentGridFilterFloatingShowIcon' } },
            // 显示位置
            { i18nKey: 'app.compMenu.gridFilterFloatingPosition', routerLink: { name: 'ComponentGridFilterFloatingPosition' } },
            // 完整筛选
            { i18nKey: 'app.compMenu.gridFilterFloatingFull', routerLink: { name: 'ComponentGridFilterFloatingFull' } },
            // 分组表头
            { i18nKey: 'app.compMenu.gridFilterFloatingGroup', routerLink: { name: 'ComponentGridFilterFloatingGroup' } },
            // 服务端筛选
            { i18nKey: 'app.compMenu.gridFilterFloatingRemote', routerLink: { name: 'ComponentGridFilterFloatingRemote' } },
            // 自定义样式
            { i18nKey: 'app.compMenu.gridFilterFloatingClassName', routerLink: { name: 'ComponentGridFilterFloatingClassName' } },
            // 自定义插槽模板
            { i18nKey: 'app.compMenu.gridFilterFloatingTemplate', routerLink: { name: 'ComponentGridFilterFloatingTemplate' } }
          ]
        },
        // 挂载到 body 中
        { i18nKey: 'app.compMenu.gridFilterTransfer', routerLink: { name: 'ComponentGridFilterTransfer' } },
        // 最大高度
        { i18nKey: 'app.compMenu.gridFilterMaxHeight', routerLink: { name: 'ComponentGridFilterMaxHeight' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义筛选内容模板
            { i18nKey: 'app.compMenu.gridFilterTemplateFilter', routerLink: { name: 'ComponentGridFilterTemplateFilter' } }
          ]
        },
        // 输入筛选
        { i18nKey: 'app.compMenu.gridInputFilter', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'filters_complex_input_table_complex_string_filter' }, query: { previewPath: '%2FfiltersComplexInput%2Fgrid%2Fcomplex%2FstringFilter' } } },
        // 组合筛选
        { i18nKey: 'app.compMenu.gridCombinationFilter', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'filters_combination_table_combination_string_filter' }, query: { previewPath: '%2FfiltersCombination%2Fgrid%2Fcombination%2FstringFilter' } } }
      ]
    },
    {
      // 筛选 - 渲染 - 配置式
      i18nKey: 'app.compMenu.gridFilterRenderConfig',
      children: [
        // VxeInput
        { i18nKey: 'app.compMenu.gridFilterRenderVxeInput', routerLink: { name: 'ComponentGridFilterRenderVxeInput' } },
        // VxeNumberInput
        { i18nKey: 'app.compMenu.gridFilterRenderVxeNumberInput', routerLink: { name: 'ComponentGridFilterRenderVxeNumberInput' } },
        // VxeSelect
        { i18nKey: 'app.compMenu.gridFilterRenderVxeSelect', routerLink: { name: 'ComponentGridFilterRenderVxeSelect' } },
        // VxeDatePicker
        { i18nKey: 'app.compMenu.gridFilterRenderVxeDatePicker', routerLink: { name: 'ComponentGridFilterRenderVxeDatePicker' } },
        // 集成第三方扩展插件
        { i18nKey: 'app.compMenu.gridIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/grid/filter/el-input`, linkTarget: '_blank' }
      ]
    },
    {
      // 筛选 - 渲染 - 插槽式
      i18nKey: 'app.compMenu.gridFilterRenderSlot',
      children: [
        // VxeInput
        { i18nKey: 'app.compMenu.gridFilterTemplateVxeInput', routerLink: { name: 'ComponentGridFilterTemplateVxeInput' } },
        // VxeSelect
        { i18nKey: 'app.compMenu.gridFilterTemplateVxeSelect', routerLink: { name: 'ComponentGridFilterTemplateVxeSelect' } },
        // 集成第三方扩展插件
        { i18nKey: 'app.compMenu.gridIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/grid/filter/el-input`, linkTarget: '_blank' }
      ]
    },
    {
      // 右键菜单
      i18nKey: 'app.compMenu.gridContextMenu',
      children: [
        // 表头菜单
        { i18nKey: 'app.compMenu.gridMenuHeader', routerLink: { name: 'ComponentGridMenuHeader' } },
        // 单元格菜单
        { i18nKey: 'app.compMenu.gridMenuBody', routerLink: { name: 'ComponentGridMenuBody' } },
        // 表尾菜单
        { i18nKey: 'app.compMenu.gridMenuFooter', routerLink: { name: 'ComponentGridMenuFooter' } },
        // 自定义前缀
        { i18nKey: 'app.compMenu.gridMenuPrefixConfig', routerLink: { name: 'ComponentGridMenuPrefixConfig' } },
        // 自定义后缀
        { i18nKey: 'app.compMenu.gridMenuSuffixConfig', routerLink: { name: 'ComponentGridMenuSuffixConfig' } },
        // 完整右键菜单
        { i18nKey: 'app.compMenu.gridMenuFull', routerLink: { name: 'ComponentGridMenuFull' } },
        // 设置宽度
        { i18nKey: 'app.compMenu.gridMenuWidth', routerLink: { name: 'ComponentGridMenuWidth' } },
        // 自定义样式
        { i18nKey: 'app.compMenu.gridMenuClassName', routerLink: { name: 'ComponentGridMenuClassName' } },
        // 菜单权限控制
        { i18nKey: 'app.compMenu.gridMenuPrivilege', routerLink: { name: 'ComponentGridMenuPrivilege' } },
        // 加载中
        { i18nKey: 'app.compMenu.gridMenuLoading', routerLink: { name: 'ComponentGridMenuLoading' } },
        // 权限码
        { i18nKey: 'app.compMenu.gridMenuPermissionCode', routerLink: { name: 'ComponentGridMenuPermissionCode' } },
        // 便捷配置 Code 插件
        { i18nKey: 'app.compMenu.gridConvenientCodePlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-menu/grid/full`, linkTarget: '_blank' }
      ]
    },
    {
      // 查询表单
      i18nKey: 'app.compMenu.gridQueryForm',
      children: [
        // 查询表单
        { i18nKey: 'app.compMenu.gridFormSearch', routerLink: { name: 'ComponentGridFormSearch' } },
        // 表单的默认值
        { i18nKey: 'app.compMenu.gridFormFormData', routerLink: { name: 'ComponentGridFormFormData' } },
        // 带折叠的查询表单
        { i18nKey: 'app.compMenu.gridFormCollapse', routerLink: { name: 'ComponentGridFormCollapse' } },
        // 自定义项插槽模板
        { i18nKey: 'app.compMenu.gridFormItemTemplate', routerLink: { name: 'ComponentGridFormItemTemplate' } },
        // 自定义表单插槽模板
        { i18nKey: 'app.compMenu.gridFormTemplate', routerLink: { name: 'ComponentGridFormTemplate' } }
      ]
    },
    {
      // 工具栏
      i18nKey: 'app.compMenu.gridToolbar',
      children: [
        // 左侧按钮
        { i18nKey: 'app.compMenu.gridToolbarButtons', routerLink: { name: 'ComponentGridToolbarButtons' } },
        // 右侧按钮
        { i18nKey: 'app.compMenu.gridToolbarTools', routerLink: { name: 'ComponentGridToolbarTools' } },
        // 刷新列表
        { i18nKey: 'app.compMenu.gridToolbarRefresh', routerLink: { name: 'ComponentGridToolbarRefresh' } },
        // 打印功能
        { i18nKey: 'app.compMenu.gridToolbarPrint', routerLink: { name: 'ComponentGridToolbarPrint' } },
        // 最大化显示
        { i18nKey: 'app.compMenu.gridToolbarZoom', routerLink: { name: 'ComponentGridToolbarZoom' } },
        // 导入数据
        { i18nKey: 'app.compMenu.gridToolbarImport', routerLink: { name: 'ComponentGridToolbarImport' } },
        // 导出数据
        { i18nKey: 'app.compMenu.gridToolbarExport', routerLink: { name: 'ComponentGridToolbarExport' } },
        // 个性化设置
        { i18nKey: 'app.compMenu.gridToolbarCustom', routerLink: { name: 'ComponentGridToolbarCustom' } },
        // 完整功能
        { i18nKey: 'app.compMenu.gridToolbarFull', routerLink: { name: 'ComponentGridToolbarFull' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.gridToolbarIcon', routerLink: { name: 'ComponentGridToolbarIcon' } },
        // 自定义第三方图标
        { i18nKey: 'app.compMenu.gridCustomThirdPartyIcon', isPlugin: true, linkUrl: `${otherUrl}#/other-iconfont/font-class/toolbar/icons`, linkTarget: '_blank' },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.gridToolbarTemplateButtons', routerLink: { name: 'ComponentGridToolbarTemplateButtons' } },
            // 自定义左侧前缀模板
            { i18nKey: 'app.compMenu.gridToolbarTemplateButtonPrefix', routerLink: { name: 'ComponentGridToolbarTemplateButtonPrefix' } },
            // 自定义左侧后缀模板
            { i18nKey: 'app.compMenu.gridToolbarTemplateButtonSuffix', routerLink: { name: 'ComponentGridToolbarTemplateButtonSuffix' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.gridToolbarTemplateTools', routerLink: { name: 'ComponentGridToolbarTemplateTools' } },
            // 自定义右侧前缀模板
            { i18nKey: 'app.compMenu.gridToolbarTemplateToolPrefix', routerLink: { name: 'ComponentGridToolbarTemplateToolPrefix' } },
            // 自定义右侧后缀模板
            { i18nKey: 'app.compMenu.gridToolbarTemplateToolSuffix', routerLink: { name: 'ComponentGridToolbarTemplateToolSuffix' } }
          ]
        }
      ]
    },
    {
      // 个性化设置
      i18nKey: 'app.compMenu.gridPersonalization',
      children: [
        // 个性化设置
        { i18nKey: 'app.compMenu.gridCustomToolbar', routerLink: { name: 'ComponentGridCustomToolbar' } },
        // 窗口模式
        { i18nKey: 'app.compMenu.gridCustomModal', routerLink: { name: 'ComponentGridCustomModal' } },
        // 抽屉模式
        { i18nKey: 'app.compMenu.gridCustomDrawer', routerLink: { name: 'ComponentGridCustomDrawer' } },
        // 弹出层展示模式
        { i18nKey: 'app.compMenu.gridCustomMaxHeight', routerLink: { name: 'ComponentGridCustomMaxHeight' } },
        // 实现显示/隐藏列
        { i18nKey: 'app.compMenu.gridCustomManual', routerLink: { name: 'ComponentGridCustomManual' } },
        // 默认隐藏列
        { i18nKey: 'app.compMenu.gridCustomDefHide', routerLink: { name: 'ComponentGridCustomDefHide' } },
        // 禁用操作操作
        { i18nKey: 'app.compMenu.gridCustomCheckMethod', routerLink: { name: 'ComponentGridCustomCheckMethod' } },
        // 显示/隐藏操作列
        { i18nKey: 'app.compMenu.gridCustomVisibleMethod', routerLink: { name: 'ComponentGridCustomVisibleMethod' } },
        // 列宽限制
        { i18nKey: 'app.compMenu.gridCustomResizableWidth', routerLink: { name: 'ComponentGridCustomResizableWidth' } },
        // 允许调整列显示隐藏
        { i18nKey: 'app.compMenu.gridCustomVisible', routerLink: { name: 'ComponentGridCustomVisible' } },
        // 允许调整对齐方式
        { i18nKey: 'app.compMenu.gridCustomAlign', routerLink: { name: 'ComponentGridCustomAlign' } },
        // 允许调整表头对齐方式
        { i18nKey: 'app.compMenu.gridCustomHeaderAlign', routerLink: { name: 'ComponentGridCustomHeaderAlign' } },
        // 允许调整表尾对齐方式
        { i18nKey: 'app.compMenu.gridCustomFooterAlign', routerLink: { name: 'ComponentGridCustomFooterAlign' } },
        // 允许调整列冻结
        { i18nKey: 'app.compMenu.gridCustomFixed', routerLink: { name: 'ComponentGridCustomFixed' } },
        // 允许调整列宽
        { i18nKey: 'app.compMenu.gridCustomResizable', routerLink: { name: 'ComponentGridCustomResizable' } },
        // 允许拖拽列顺序
        { i18nKey: 'app.compMenu.gridCustomSort', routerLink: { name: 'ComponentGridCustomSort' } },
        // 允许拖拽分组
        { i18nKey: 'app.compMenu.gridAllowDragGroup', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_pivot_table_table_custom_allow_group' }, query: { previewPath: '%2FextendPivotTable%2Fgrid%2Fcustom%2FallowGroup' } } },
        // 允许拖拽聚合函数
        { i18nKey: 'app.compMenu.gridAllowDragAggregateFunction', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_pivot_table_table_custom_agg_drag_values' }, query: { previewPath: '%2FextendPivotTable%2Fgrid%2Fcustom%2FaggDragValues' } } },
        // 冻结列最大数量限制
        { i18nKey: 'app.compMenu.gridCustomFixedMax', routerLink: { name: 'ComponentGridCustomFixedMax' } },
        // 排序快捷操作按钮
        { i18nKey: 'app.compMenu.gridCustomMoveBtn', routerLink: { name: 'ComponentGridCustomMoveBtn' } },
        // 自定义触发按钮
        { i18nKey: 'app.compMenu.gridCustomCustomBtn', routerLink: { name: 'ComponentGridCustomCustomBtn' } },
        // 自定义弹出位置
        { i18nKey: 'app.compMenu.gridCustomPlacement', routerLink: { name: 'ComponentGridCustomPlacement' } },
        // 完整功能
        { i18nKey: 'app.compMenu.gridCustomFull', routerLink: { name: 'ComponentGridCustomFull' } },
        // 通过样式设置列宽
        { i18nKey: 'app.compMenu.gridCustomCssVar', routerLink: { name: 'ComponentGridCustomCssVar' } },
        // 事件监听
        { i18nKey: 'app.compMenu.gridCustomEvents', routerLink: { name: 'ComponentGridCustomEvents' } },
        // 实时更新
        { i18nKey: 'app.compMenu.gridCustomImmediate', routerLink: { name: 'ComponentGridCustomImmediate' } },
        // 本地保存列设置
        { i18nKey: 'app.compMenu.gridCustomStorage', routerLink: { name: 'ComponentGridCustomStorage' } },
        // 本地保存聚合函数列设置
        { i18nKey: 'app.compMenu.gridLocalSaveAggregateColumnSettings', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_pivot_table_table_custom_agg_storage' }, query: { previewPath: '%2FextendPivotTable%2Fgrid%2Fcustom%2Fstorage' } } },
        // 自定义服务端保存
        { i18nKey: 'app.compMenu.gridCustomRemote', routerLink: { name: 'ComponentGridCustomRemote' } },
        // 实现服务端保存与恢复
        { i18nKey: 'app.compMenu.gridCustomRemoteFull', routerLink: { name: 'ComponentGridCustomRemoteFull' } },
        // 自定义实现用户列设置
        { i18nKey: 'app.compMenu.gridCustomToCustomTmpl', routerLink: { name: 'ComponentGridCustomToCustomTmpl' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.gridCustomTemplateTop', routerLink: { name: 'ComponentGridCustomTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.gridCustomTemplateBottom', routerLink: { name: 'ComponentGridCustomTemplateBottom' } },
            // 自定义表头模板
            { i18nKey: 'app.compMenu.gridCustomTemplateHeader', routerLink: { name: 'ComponentGridCustomTemplateHeader' } },
            // 自定义表尾模板
            { i18nKey: 'app.compMenu.gridCustomTemplateFooter', routerLink: { name: 'ComponentGridCustomTemplateFooter' } },
            // 自定义默认模板
            { i18nKey: 'app.compMenu.gridCustomTemplateDefault', routerLink: { name: 'ComponentGridCustomTemplateDefault' } }
          ]
        },
        // 实现多模板
        { i18nKey: 'app.compMenu.gridCustomToMultiTmpl', routerLink: { name: 'ComponentGridCustomToMultiTmpl' } }
      ]
    },
    {
      // 数据分页
      i18nKey: 'app.compMenu.gridDataPagination',
      children: [
        // 实现后端分页
        { i18nKey: 'app.compMenu.gridPagerPage', routerLink: { name: 'ComponentGridPagerPage' }, keywords: '分页,page' },
        // 实现前端分页
        { i18nKey: 'app.compMenu.gridPagerMockPage', routerLink: { name: 'ComponentGridPagerMockPage' }, keywords: '分页,page' },
        // 自定义布局
        { i18nKey: 'app.compMenu.gridPagerLayouts', routerLink: { name: 'ComponentGridPagerLayouts' } },
        // 自定义序号
        { i18nKey: 'app.compMenu.gridPagerStart', routerLink: { name: 'ComponentGridPagerStart' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义分页模板
            { i18nKey: 'app.compMenu.gridPagerTemplatePager', routerLink: { name: 'ComponentGridPagerTemplatePager' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.gridPagerTemplateLeft', routerLink: { name: 'ComponentGridPagerTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.gridPagerTemplateRight', routerLink: { name: 'ComponentGridPagerTemplateRight' } },
            // 自定义功能模板
            { i18nKey: 'app.compMenu.gridPagerTemplateFunc', routerLink: { name: 'ComponentGridPagerTemplateFunc' } }
          ]
        }
      ]
    },
    {
      // 功能布局
      i18nKey: 'app.compMenu.gridFeatureLayout',
      children: [
        // 调整分页位置
        { i18nKey: 'app.compMenu.gridLayoutPager', routerLink: { name: 'ComponentGridLayoutPager' } },
        // 调整工具栏位置
        { i18nKey: 'app.compMenu.gridLayoutToolbar', routerLink: { name: 'ComponentGridLayoutToolbar' } }
      ]
    },
    {
      // 树结构
      i18nKey: 'app.compMenu.gridTree',
      children: [
        // 基础使用
        { i18nKey: 'app.compMenu.gridTreeBasic', routerLink: { name: 'ComponentGridTreeBasic' } },
        // 平级结构
        { i18nKey: 'app.compMenu.gridTreeLeveling', routerLink: { name: 'ComponentGridTreeLeveling' } },
        // 层级结构
        { i18nKey: 'app.compMenu.gridTreeHierarchy', routerLink: { name: 'ComponentGridTreeHierarchy' } },
        // 斑马线样式
        { i18nKey: 'app.compMenu.gridTreeStripe', routerLink: { name: 'ComponentGridTreeStripe' } },
        // 序号模式
        { i18nKey: 'app.compMenu.gridTreeSeqMode', routerLink: { name: 'ComponentGridTreeSeqMode' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.gridTreeIcon', routerLink: { name: 'ComponentGridTreeIcon' } },
        // 显示连接线
        {
          // 显示连接线
          i18nKey: 'app.compMenu.gridShowConnectionLine',
          children: [
            // 连接线
            { i18nKey: 'app.compMenu.gridTreeLineShowLine', routerLink: { name: 'ComponentGridTreeLineShowLine' } },
            // 节点缩进
            { i18nKey: 'app.compMenu.gridTreeLineIndent', routerLink: { name: 'ComponentGridTreeLineIndent' } },
            // 线宽度
            { i18nKey: 'app.compMenu.gridTreeLineWidth', routerLink: { name: 'ComponentGridTreeLineWidth' } },
            // 线类型
            { i18nKey: 'app.compMenu.gridTreeLineType', routerLink: { name: 'ComponentGridTreeLineType' } },
            // 线颜色
            { i18nKey: 'app.compMenu.gridTreeLineColor', routerLink: { name: 'ComponentGridTreeLineColor' } }
          ]
        },
        // 表格最大高度
        { i18nKey: 'app.compMenu.gridTreeMaxHeight', routerLink: { name: 'ComponentGridTreeMaxHeight' } },
        // 手风琴效果
        { i18nKey: 'app.compMenu.gridTreeAccordion', routerLink: { name: 'ComponentGridTreeAccordion' } },
        // 高亮行
        { i18nKey: 'app.compMenu.gridTreeCurrentRow', routerLink: { name: 'ComponentGridTreeCurrentRow' } },
        // 高亮列
        { i18nKey: 'app.compMenu.gridTreeCurrentColumn', routerLink: { name: 'ComponentGridTreeCurrentColumn' } },
        // 单选框
        { i18nKey: 'app.compMenu.gridTreeRadio', routerLink: { name: 'ComponentGridTreeRadio' } },
        {
          // 复选框
          i18nKey: 'app.compMenu.gridCheckbox',
          children: [
            // 基础
            { i18nKey: 'app.compMenu.gridTreeCheckboxBase', routerLink: { name: 'ComponentGridTreeCheckboxBase' } },
            // 默认选中
            { i18nKey: 'app.compMenu.gridTreeCheckboxDefaultCheck', routerLink: { name: 'ComponentGridTreeCheckboxDefaultCheck' } },
            // 显示字段内容
            { i18nKey: 'app.compMenu.gridTreeCheckboxLabelField', routerLink: { name: 'ComponentGridTreeCheckboxLabelField' } },
            // 父子不关联
            { i18nKey: 'app.compMenu.gridTreeCheckboxCheckStrictly', routerLink: { name: 'ComponentGridTreeCheckboxCheckStrictly' } },
            // 父子不关联与全选
            { i18nKey: 'app.compMenu.gridTreeCheckboxStrictlyHeader', routerLink: { name: 'ComponentGridTreeCheckboxStrictlyHeader' } },
            // 父子不关联与单向联动
            { i18nKey: 'app.compMenu.gridTreeCheckboxCascadeChild', routerLink: { name: 'ComponentGridTreeCheckboxCascadeChild' } }
          ]
        },
        // 排序
        { i18nKey: 'app.compMenu.gridTreeSort', routerLink: { name: 'ComponentGridTreeSort' } },
        // 筛选
        { i18nKey: 'app.compMenu.gridTreeFilter', routerLink: { name: 'ComponentGridTreeFilter' } },
        // 冻结列
        { i18nKey: 'app.compMenu.gridTreeFixed', routerLink: { name: 'ComponentGridTreeFixed' } },
        // 默认展开
        { i18nKey: 'app.compMenu.gridTreeExpandRowKeys', routerLink: { name: 'ComponentGridTreeExpandRowKeys' } },
        // 同时使用展开行
        { i18nKey: 'app.compMenu.gridTreeExpandRow', routerLink: { name: 'ComponentGridTreeExpandRow' } },
        // 同时使用展开行
        { i18nKey: 'app.compMenu.gridTreeExpand', routerLink: { name: 'ComponentGridTreeExpand' } },
        // 同时使用展开行 - 懒加载
        { i18nKey: 'app.compMenu.gridTreeExpandLazy', routerLink: { name: 'ComponentGridTreeExpandLazy' } },
        // 数据分组
        { i18nKey: 'app.compMenu.gridTreeGroup', routerLink: { name: 'ComponentGridTreeGroup' } },
        // 多字段分组
        { i18nKey: 'app.compMenu.gridTreeGroupFields', routerLink: { name: 'ComponentGridTreeGroupFields' } },
        // 自定义合并
        { i18nKey: 'app.compMenu.gridTreeSpanMethod', routerLink: { name: 'ComponentGridTreeSpanMethod' } },
        // 懒加载
        { i18nKey: 'app.compMenu.gridTreeLazy', routerLink: { name: 'ComponentGridTreeLazy' } },
        // 懒加载 - 可编辑
        { i18nKey: 'app.compMenu.gridTreeLazyEdit', routerLink: { name: 'ComponentGridTreeLazyEdit' } },
        // 右键菜单
        { i18nKey: 'app.compMenu.gridTreeMenu', routerLink: { name: 'ComponentGridTreeMenu' } },
        // 实现产品列表带明细
        { i18nKey: 'app.compMenu.gridTreeProduct1', routerLink: { name: 'ComponentGridTreeProduct1' } },
        // 多树节点列表
        { i18nKey: 'app.compMenu.gridTreeMultiNode', routerLink: { name: 'ComponentGridTreeMultiNode' } },
        // 单元格选取
        { i18nKey: 'app.compMenu.gridCellSelection', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_tree' }, query: { previewPath: '%2FextendCellArea%2Fgrid%2Ftree%2FareaTree' } } }
      ]
    },
    {
      // 权限码
      i18nKey: 'app.compMenu.gridPermissionCode',
      children: [
        // 列权限
        { i18nKey: 'app.compMenu.gridPermissionColumn', routerLink: { name: 'ComponentGridPermissionColumn' } },
        // 右键菜单权限
        { i18nKey: 'app.compMenu.gridPermissionMenu', routerLink: { name: 'ComponentGridPermissionMenu' } }
      ]
    },
    {
      // 单元格 - 渲染 - 配置式
      i18nKey: 'app.compMenu.gridCellRenderConfig',
      children: [
        // VxeText 文本
        { i18nKey: 'app.compMenu.gridCellRenderVxeText', routerLink: { name: 'ComponentGridCellRenderVxeText' } },
        // VxeLink 链接
        { i18nKey: 'app.compMenu.gridCellRenderVxeLink', routerLink: { name: 'ComponentGridCellRenderVxeLink' } },
        // VxeSwitch 开关
        { i18nKey: 'app.compMenu.gridCellRenderVxeSwitch', routerLink: { name: 'ComponentGridCellRenderVxeSwitch' } },
        // VxeRadioGroup 单选组
        { i18nKey: 'app.compMenu.gridCellRenderVxeRadioGroup', routerLink: { name: 'ComponentGridCellRenderVxeRadioGroup' } },
        // VxeCheckbox 复选框
        { i18nKey: 'app.compMenu.gridCellRenderVxeCheckbox', routerLink: { name: 'ComponentGridCellRenderVxeCheckbox' } },
        // VxeCheckboxGroup 复选组
        { i18nKey: 'app.compMenu.gridCellRenderVxeCheckboxGroup', routerLink: { name: 'ComponentGridCellRenderVxeCheckboxGroup' } },
        // VxeButton 按钮
        { i18nKey: 'app.compMenu.gridCellRenderVxeButton', routerLink: { name: 'ComponentGridCellRenderVxeButton' } },
        // VxeButtonGroup 按钮组
        { i18nKey: 'app.compMenu.gridCellRenderVxeButtonGroup', routerLink: { name: 'ComponentGridCellRenderVxeButtonGroup' } },
        // VxeImage 图片
        { i18nKey: 'app.compMenu.gridCellRenderVxeImage', routerLink: { name: 'ComponentGridCellRenderVxeImage' } },
        // VxeImageGroup 图片组
        { i18nKey: 'app.compMenu.gridCellRenderVxeImageGroup', routerLink: { name: 'ComponentGridCellRenderVxeImageGroup' } },
        // VxeTextEllipsis 多行文本溢出省略
        { i18nKey: 'app.compMenu.gridCellRenderVxeTextEllipsis', routerLink: { name: 'ComponentGridCellRenderVxeTextEllipsis' } },
        // VxeRate 评分
        { i18nKey: 'app.compMenu.gridCellRenderVxeRate', routerLink: { name: 'ComponentGridCellRenderVxeRate' } },
        // VxeSlider 滑块
        { i18nKey: 'app.compMenu.gridCellRenderVxeSlider', routerLink: { name: 'ComponentGridCellRenderVxeSlider' } },
        // VxeUpload 上传
        { i18nKey: 'app.compMenu.gridCellRenderVxeUpload', routerLink: { name: 'ComponentGridCellRenderVxeUpload' } },
        // FormatNumberInput 格式化数值
        { i18nKey: 'app.compMenu.gridCellRenderFormatNumberInput', routerLink: { name: 'ComponentGridCellRenderFormatNumberInput' } },
        // FormatSelect 格式化列表选项
        { i18nKey: 'app.compMenu.gridCellRenderFormatOption', routerLink: { name: 'ComponentGridCellRenderFormatOption' } },
        // FormatTreeSelect 格式化树选项
        { i18nKey: 'app.compMenu.gridCellRenderFormatTree', routerLink: { name: 'ComponentGridCellRenderFormatTree' } },
        // 实现自定义渲染器
        { i18nKey: 'app.compMenu.globalRendererTableDefaultReApi', routerLink: { name: 'GlobalRendererTableDefaultReApi' } },
        // 集成第三方扩展插件
        { i18nKey: 'app.compMenu.gridIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/grid/cell/el-switch`, linkTarget: '_blank' },
        // 实现全部单元格可编辑
        { i18nKey: 'app.compMenu.gridCellRenderAllEdit', routerLink: { name: 'ComponentGridCellRenderAllEdit' } }
      ]
    },
    {
      // 单元格 - 渲染 - 插槽式
      i18nKey: 'app.compMenu.gridCellRenderSlot',
      children: [
        // VxeText 文本
        { i18nKey: 'app.compMenu.gridCellTemplateVxeText', routerLink: { name: 'ComponentGridCellTemplateVxeText' } },
        // VxeLink 链接
        { i18nKey: 'app.compMenu.gridCellTemplateVxeLink', routerLink: { name: 'ComponentGridCellTemplateVxeLink' } },
        // VxeTag 标签
        { i18nKey: 'app.compMenu.gridCellTemplateVxeTag', routerLink: { name: 'ComponentGridCellTemplateVxeTag' } },
        // VxeSwitch 开关
        { i18nKey: 'app.compMenu.gridCellTemplateVxeSwitch', routerLink: { name: 'ComponentGridCellTemplateVxeSwitch' } },
        // VxeRadioGroup 单选组
        { i18nKey: 'app.compMenu.gridCellTemplateVxeRadioGroup', routerLink: { name: 'ComponentGridCellTemplateVxeRadioGroup' } },
        // VxeCheckbox 复选框
        { i18nKey: 'app.compMenu.gridCellTemplateVxeCheckbox', routerLink: { name: 'ComponentGridCellTemplateVxeCheckbox' } },
        // VxeCheckboxGroup 复选组
        { i18nKey: 'app.compMenu.gridCellTemplateVxeCheckboxGroup', routerLink: { name: 'ComponentGridCellTemplateVxeCheckboxGroup' } },
        // VxeInput 单行输入框
        { i18nKey: 'app.compMenu.gridCellTemplateVxeInput', routerLink: { name: 'ComponentGridCellTemplateVxeInput' } },
        // VxeTextarea 文本域
        { i18nKey: 'app.compMenu.gridCellTemplateVxeTextarea', routerLink: { name: 'ComponentGridCellTemplateVxeTextarea' } },
        // VxeButton 按钮
        { i18nKey: 'app.compMenu.gridCellTemplateVxeButton', routerLink: { name: 'ComponentGridCellTemplateVxeButton' } },
        // VxeButtonGroup 按钮组
        { i18nKey: 'app.compMenu.gridCellTemplateVxeButtonGroup', routerLink: { name: 'ComponentGridCellTemplateVxeButtonGroup' } },
        // VxeRate 评分
        { i18nKey: 'app.compMenu.gridCellTemplateVxeRate', routerLink: { name: 'ComponentGridCellTemplateVxeRate' } },
        // VxeSlider 滑块
        { i18nKey: 'app.compMenu.gridCellTemplateVxeSlider', routerLink: { name: 'ComponentGridCellTemplateVxeSlider' } },
        // VxeImage 图片
        { i18nKey: 'app.compMenu.gridCellTemplateVxeImage', routerLink: { name: 'ComponentGridCellTemplateVxeImage' } },
        // VxeImageGroup 图片组
        { i18nKey: 'app.compMenu.gridCellTemplateVxeImageGroup', routerLink: { name: 'ComponentGridCellTemplateVxeImageGroup' } },
        // VxeTextEllipsis 文本溢出省略
        { i18nKey: 'app.compMenu.gridCellTemplateVxeTextEllipsis', routerLink: { name: 'ComponentGridCellTemplateVxeTextEllipsis' } },
        // VxeUpload 上传
        { i18nKey: 'app.compMenu.gridCellTemplateVxeUpload', routerLink: { name: 'ComponentGridCellTemplateVxeUpload' } },
        // VxeModal 弹窗
        { i18nKey: 'app.compMenu.gridCellTemplateVxeModal', routerLink: { name: 'ComponentGridCellTemplateVxeModal' } },
        // VxeDrawer 抽屉
        { i18nKey: 'app.compMenu.gridCellTemplateVxeDrawer', routerLink: { name: 'ComponentGridCellTemplateVxeDrawer' } },
        // 集成第三方扩展插件
        { i18nKey: 'app.compMenu.gridIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/grid/cell/el-switch`, linkTarget: '_blank' },
        // 实现全部单元格可编辑
        { i18nKey: 'app.compMenu.gridCellTemplateAllEdit', routerLink: { name: 'ComponentGridCellTemplateAllEdit' } }
      ]
    },
    {
      // 可编辑
      i18nKey: 'app.compMenu.gridEditable',
      children: [
        // 单击编辑
        { i18nKey: 'app.compMenu.gridEditClick', routerLink: { name: 'ComponentGridEditClick' } },
        // 双击编辑
        { i18nKey: 'app.compMenu.gridEditDblclick', routerLink: { name: 'ComponentGridEditDblclick' } },
        // 手动编辑
        { i18nKey: 'app.compMenu.gridEditManual', routerLink: { name: 'ComponentGridEditManual' } },
        // 编辑模式
        { i18nKey: 'app.compMenu.gridEditMode', routerLink: { name: 'ComponentGridEditMode' } },
        // 自动清除编辑
        { i18nKey: 'app.compMenu.gridEditAutoClear', routerLink: { name: 'ComponentGridEditAutoClear' } },
        // 编辑与聚焦
        { i18nKey: 'app.compMenu.gridEditAutoFocus', routerLink: { name: 'ComponentGridEditAutoFocus' } },
        // 编辑状态
        { i18nKey: 'app.compMenu.gridEditStatus', routerLink: { name: 'ComponentGridEditStatus' } },
        // 空值占位符
        { i18nKey: 'app.compMenu.gridEditCellPlaceholder', routerLink: { name: 'ComponentGridEditCellPlaceholder' } },
        // 禁用单元格编辑
        { i18nKey: 'app.compMenu.gridEditCellDisable', routerLink: { name: 'ComponentGridEditCellDisable' } },
        // 禁用行编辑
        { i18nKey: 'app.compMenu.gridEditRowDisable', routerLink: { name: 'ComponentGridEditRowDisable' } },
        // 编辑之前拦截
        { i18nKey: 'app.compMenu.gridEditBeforeEdit', routerLink: { name: 'ComponentGridEditBeforeEdit' } },
        // 单元格校验
        { i18nKey: 'app.compMenu.gridEditCellValid', routerLink: { name: 'ComponentGridEditCellValid' } },
        // 行校验
        { i18nKey: 'app.compMenu.gridEditRowValid', routerLink: { name: 'ComponentGridEditRowValid' } },
        {
          // 临时数据 - 内置增删改
          i18nKey: 'app.compMenu.gridTempDataBuiltinCrud',
          children: [
            // 新增
            { i18nKey: 'app.compMenu.gridEditHandleTempInsert', routerLink: { name: 'ComponentGridEditHandleTempInsert' } },
            // 删除
            { i18nKey: 'app.compMenu.gridEditHandleTempRemove', routerLink: { name: 'ComponentGridEditHandleTempRemove' } },
            // 标记
            { i18nKey: 'app.compMenu.gridEditHandleTempPending', routerLink: { name: 'ComponentGridEditHandleTempPending' } },
            // 修改
            { i18nKey: 'app.compMenu.gridEditHandleTempUpdate', routerLink: { name: 'ComponentGridEditHandleTempUpdate' } },
            // 恢复
            { i18nKey: 'app.compMenu.gridEditHandleTempRevert', routerLink: { name: 'ComponentGridEditHandleTempRevert' } }
          ]
        },
        {
          // 同步数据源 - 自定义实现增删改
          i18nKey: 'app.compMenu.gridSyncDataSourceCustomCrud',
          children: [
            // 新增
            { i18nKey: 'app.compMenu.gridEditHandleOriginalInsert', routerLink: { name: 'ComponentGridEditHandleOriginalInsert' } },
            // 删除
            { i18nKey: 'app.compMenu.gridEditHandleOriginalRemove', routerLink: { name: 'ComponentGridEditHandleOriginalRemove' } },
            // 修改
            { i18nKey: 'app.compMenu.gridEditHandleOriginalUpdate', routerLink: { name: 'ComponentGridEditHandleOriginalUpdate' } }
          ]
        },
        // 插入临时数据
        { i18nKey: 'app.compMenu.gridEditInsert', routerLink: { name: 'ComponentGridEditInsert' } },
        // 修改数据
        { i18nKey: 'app.compMenu.gridEditUpdate', routerLink: { name: 'ComponentGridEditUpdate' } },
        // 删除行数据
        { i18nKey: 'app.compMenu.gridEditRemove', routerLink: { name: 'ComponentGridEditRemove' } },
        // 标记删除行
        { i18nKey: 'app.compMenu.gridEditPending', routerLink: { name: 'ComponentGridEditPending' } },
        // 还原数据
        { i18nKey: 'app.compMenu.gridEditRevert', routerLink: { name: 'ComponentGridEditRevert' } },
        // 自动选中
        { i18nKey: 'app.compMenu.gridEditSelect', routerLink: { name: 'ComponentGridEditSelect' } },
        // 实现行保存功能
        { i18nKey: 'app.compMenu.gridEditRowSave', routerLink: { name: 'ComponentGridEditRowSave' } },
        // 实现单元格实时保存
        { i18nKey: 'app.compMenu.gridEditRealtimeSave', routerLink: { name: 'ComponentGridEditRealtimeSave' } },
        // 实现复选框启用编辑
        { i18nKey: 'app.compMenu.gridEditCheckboxCol', routerLink: { name: 'ComponentGridEditCheckboxCol' } },
        // 实现每行独立下拉选项
        { i18nKey: 'app.compMenu.gridEditSelectRowOption', routerLink: { name: 'ComponentGridEditSelectRowOption' } },
        // 实现每行唯一下拉选项
        { i18nKey: 'app.compMenu.gridEditUniqueSelect', routerLink: { name: 'ComponentGridEditUniqueSelect' } },
        // 实现多列下拉联动
        { i18nKey: 'app.compMenu.gridEditCascadingSelect', routerLink: { name: 'ComponentGridEditCascadingSelect' } },
        // 实现联动禁用
        { i18nKey: 'app.compMenu.gridEditLinkageDisabled', routerLink: { name: 'ComponentGridEditLinkageDisabled' } },
        // 实现多行文本编辑
        { i18nKey: 'app.compMenu.gridEditMultiLineText', routerLink: { name: 'ComponentGridEditMultiLineText' } },
        // 设置行高
        { i18nKey: 'app.compMenu.gridEditRowHeight', routerLink: { name: 'ComponentGridEditRowHeight' } },
        // 使用合并行与列
        { i18nKey: 'app.compMenu.gridEditSpan', routerLink: { name: 'ComponentGridEditSpan' } },
        // 使用右键菜单
        { i18nKey: 'app.compMenu.gridEditMenu', routerLink: { name: 'ComponentGridEditMenu' } },
        // 树结构
        { i18nKey: 'app.compMenu.gridEditTree', routerLink: { name: 'ComponentGridEditTree' } },
        // 实现附件列表
        { i18nKey: 'app.compMenu.gridEditFileList', routerLink: { name: 'ComponentGridEditFileList' } },
        // 实现行字段的合计
        { i18nKey: 'app.compMenu.gridEditRowImmediately', routerLink: { name: 'ComponentGridEditRowImmediately' } },
        // 实现表尾实时合计
        { i18nKey: 'app.compMenu.gridEditFooterImmediately', routerLink: { name: 'ComponentGridEditFooterImmediately' } },
        // 负数自动标红
        { i18nKey: 'app.compMenu.gridEditShowNegativeStatus', routerLink: { name: 'ComponentGridEditShowNegativeStatus' } },
        // 实现弹窗编辑表单
        { i18nKey: 'app.compMenu.gridEditModalForm', routerLink: { name: 'ComponentGridEditModalForm' } },
        // 实现弹窗选择数据
        { i18nKey: 'app.compMenu.gridEditModalSelect', routerLink: { name: 'ComponentGridEditModalSelect' } },
        // 实现抽屉编辑表单
        { i18nKey: 'app.compMenu.gridEditDrawerForm', routerLink: { name: 'ComponentGridEditDrawerForm' } },
        // 实现抽屉选择数据
        { i18nKey: 'app.compMenu.gridEditDrawerSelect', routerLink: { name: 'ComponentGridEditDrawerSelect' } },
        // 自定义实现编辑
        { i18nKey: 'app.compMenu.gridEditCustomMultiRow', routerLink: { name: 'ComponentGridEditCustomMultiRow' } },
        // 复制与粘贴
        { i18nKey: 'app.compMenu.gridCopyAndPaste', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'areaClip' }, query: { previewPath: '%2FextendCellArea%2Fgrid%2Fclip%2Fbase' } } },
        // 渲染图表
        { i18nKey: 'app.compMenu.gridRenderChart', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'areaBasicsEcharts' }, query: { previewPath: '%2FextendCellArea%2Fplugin%2Fplugin-render-echarts%2Fgrid%2FareaBase' } } }
      ]
    },
    {
      // 可编辑 - 渲染 - 配置式
      i18nKey: 'app.compMenu.gridEditableRenderConfig',
      children: [
        // input 原生-输入框
        { i18nKey: 'app.compMenu.gridEditRenderInput', routerLink: { name: 'ComponentGridEditRenderInput' } },
        // select 原生-下拉框
        { i18nKey: 'app.compMenu.gridEditRenderSelect', routerLink: { name: 'ComponentGridEditRenderSelect' } },
        // VxeInput 单行输入框
        { i18nKey: 'app.compMenu.gridEditRenderVxeInput', routerLink: { name: 'ComponentGridEditRenderVxeInput' } },
        // VxeNumberInput 数值输入
        { i18nKey: 'app.compMenu.gridEditRenderVxeNumberInput', routerLink: { name: 'ComponentGridEditRenderVxeNumberInput' } },
        // VxeIconPicker 图标选择
        { i18nKey: 'app.compMenu.gridEditRenderVxeIconPicker', routerLink: { name: 'ComponentGridEditRenderVxeIconPicker' } },
        // VxeColorPicker 颜色选择
        { i18nKey: 'app.compMenu.gridEditRenderVxeColorPicker', routerLink: { name: 'ComponentGridEditRenderVxeColorPicker' } },
        // VxeDatePicker 日期选择
        { i18nKey: 'app.compMenu.gridEditRenderVxeDatePicker', routerLink: { name: 'ComponentGridEditRenderVxeDatePicker' } },
        // VxeDateRangePicker 日期范围选择
        { i18nKey: 'app.compMenu.gridEditRenderVxeDateRangePicker', routerLink: { name: 'ComponentGridEditRenderVxeDateRangePicker' } },
        // VxeSelect 下拉选择
        { i18nKey: 'app.compMenu.gridEditRenderVxeSelect', routerLink: { name: 'ComponentGridEditRenderVxeSelect' } },
        // VxeTreeSelect 下拉树选择
        { i18nKey: 'app.compMenu.gridEditRenderVxeTreeSelect', routerLink: { name: 'ComponentGridEditRenderVxeTreeSelect' } },
        // VxeCascader 级联选择
        { i18nKey: 'app.compMenu.gridEditRenderVxeCascader', routerLink: { name: 'ComponentGridEditRenderVxeCascader' } },
        // VxeTableSelect 下拉表格选择
        { i18nKey: 'app.compMenu.gridEditRenderVxeTableSelect', routerLink: { name: 'ComponentGridEditRenderVxeTableSelect' } },
        // 启用与关闭
        { i18nKey: 'app.compMenu.gridEditRenderEnabled', routerLink: { name: 'ComponentGridEditRenderEnabled' } },
        // 禁用编辑
        { i18nKey: 'app.compMenu.gridEditRenderDisableEdit', routerLink: { name: 'ComponentGridEditRenderDisableEdit' } },
        // 切换编辑与只读
        { i18nKey: 'app.compMenu.gridEditRenderReadonly', routerLink: { name: 'ComponentGridEditRenderReadonly' } },
        // 阻止激活编辑
        { i18nKey: 'app.compMenu.gridEditRenderBeforeEdit', routerLink: { name: 'ComponentGridEditRenderBeforeEdit' } },
        // 事件监听
        { i18nKey: 'app.compMenu.gridEditRenderEvents', routerLink: { name: 'ComponentGridEditRenderEvents' } },
        // 集成第三方扩展插件
        { i18nKey: 'app.compMenu.gridIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/grid/edit/el-input`, linkTarget: '_blank' },
        {
          // 自定义渲染器
          i18nKey: 'app.compMenu.gridCustomRenderer',
          children: [
            // 实现输入框渲染器
            { i18nKey: 'app.compMenu.gridEditRenderCustomRenserMyInput', routerLink: { name: 'ComponentGridEditRenderCustomRenserMyInput' } },
            // 渲染器组合使用
            { i18nKey: 'app.compMenu.gridEditRenderCustomRenserMixLabel', routerLink: { name: 'ComponentGridEditRenderCustomRenserMixLabel' } }
          ]
        }
      ]
    },
    {
      // 可编辑 - 渲染 - 插槽式
      i18nKey: 'app.compMenu.gridEditableRenderSlot',
      children: [
        // input 原生-输入框
        { i18nKey: 'app.compMenu.gridEditTemplateInput', routerLink: { name: 'ComponentGridEditTemplateInput' } },
        // select 原生-下拉框
        { i18nKey: 'app.compMenu.gridEditTemplateSelect', routerLink: { name: 'ComponentGridEditTemplateSelect' } },
        // VxeButton 按钮
        { i18nKey: 'app.compMenu.gridEditTemplateVxeButton', routerLink: { name: 'ComponentGridEditTemplateVxeButton' } },
        // VxeInput 单行输入框
        { i18nKey: 'app.compMenu.gridEditTemplateVxeInput', routerLink: { name: 'ComponentGridEditTemplateVxeInput' } },
        // VxeNumberInput 数值输入
        { i18nKey: 'app.compMenu.gridEditTemplateVxeNumberInput', routerLink: { name: 'ComponentGridEditTemplateVxeNumberInput' } },
        // VxeIconPicker 图标选择
        { i18nKey: 'app.compMenu.gridEditTemplateVxeIconPicker', routerLink: { name: 'ComponentGridEditTemplateVxeIconPicker' } },
        // VxeDatePicker 日期选择
        { i18nKey: 'app.compMenu.gridEditTemplateVxeDatePicker', routerLink: { name: 'ComponentGridEditTemplateVxeDatePicker' } },
        // VxeDateRangePicker 日期范围选择
        { i18nKey: 'app.compMenu.gridEditTemplateVxeDateRangePicker', routerLink: { name: 'ComponentGridEditTemplateVxeDateRangePicker' } },
        // VxeSelect 下拉选择
        { i18nKey: 'app.compMenu.gridEditTemplateVxeSelect', routerLink: { name: 'ComponentGridEditTemplateVxeSelect' } },
        // VxeTreeSelect 下拉树选择
        { i18nKey: 'app.compMenu.gridEditTemplateVxeTreeSelect', routerLink: { name: 'ComponentGridEditTemplateVxeTreeSelect' } },
        // VxeCascader 级联选择
        { i18nKey: 'app.compMenu.gridEditTemplateVxeCascader', routerLink: { name: 'ComponentGridEditTemplateVxeCascader' } },
        // VxeTableSelect 下拉表格选择
        { i18nKey: 'app.compMenu.gridEditTemplateVxeTableSelect', routerLink: { name: 'ComponentGridEditTemplateVxeTableSelect' } },
        // VxePulldown 下拉容器
        { i18nKey: 'app.compMenu.gridEditTemplateVxePulldown', routerLink: { name: 'ComponentGridEditTemplateVxePulldown' } },
        // VxeModal 弹窗
        { i18nKey: 'app.compMenu.gridEditTemplateVxeModal', routerLink: { name: 'ComponentGridEditTemplateVxeModal' } },
        // VxeDrawer 抽屉
        { i18nKey: 'app.compMenu.gridEditTemplateVxeDrawer', routerLink: { name: 'ComponentGridEditTemplateVxeDrawer' } },
        // 阻止激活编辑
        { i18nKey: 'app.compMenu.gridEditTemplateBeforeEdit', routerLink: { name: 'ComponentGridEditTemplateBeforeEdit' } },
        // 禁用编辑
        { i18nKey: 'app.compMenu.gridEditTemplateDisableEdit', routerLink: { name: 'ComponentGridEditTemplateDisableEdit' } },
        // 集成第三方扩展插件
        { i18nKey: 'app.compMenu.gridIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/grid/edit/el-input`, linkTarget: '_blank' }
      ]
    },
    {
      // 数据校验
      i18nKey: 'app.compMenu.gridDataValidation',
      children: [
        // 校验规则配置
        { i18nKey: 'app.compMenu.gridValidateRules', routerLink: { name: 'ComponentGridValidateRules' } },
        // 字符串校验规则
        { i18nKey: 'app.compMenu.gridValidateString', routerLink: { name: 'ComponentGridValidateString' } },
        // 数值校验规则
        { i18nKey: 'app.compMenu.gridValidateNumber', routerLink: { name: 'ComponentGridValidateNumber' } },
        // 正则校验规则
        { i18nKey: 'app.compMenu.gridValidateRegexp', routerLink: { name: 'ComponentGridValidateRegexp' } },
        // 数组校验规则
        { i18nKey: 'app.compMenu.gridValidateArray', routerLink: { name: 'ComponentGridValidateArray' } },
        // 多关联字段校验规则
        { i18nKey: 'app.compMenu.gridValidateField', routerLink: { name: 'ComponentGridValidateField' } },
        // 自定义校验规则
        { i18nKey: 'app.compMenu.gridValidateCustom', routerLink: { name: 'ComponentGridValidateCustom' } },
        // 校验模式
        { i18nKey: 'app.compMenu.gridValidateMode', routerLink: { name: 'ComponentGridValidateMode' } },
        // 校验指定单元格
        { i18nKey: 'app.compMenu.gridValidateValidateField', routerLink: { name: 'ComponentGridValidateValidateField' } },
        // 错误提示样式
        { i18nKey: 'app.compMenu.gridValidateTheme', routerLink: { name: 'ComponentGridValidateTheme' } },
        // 自动清除校验
        { i18nKey: 'app.compMenu.gridValidateAutoClear', routerLink: { name: 'ComponentGridValidateAutoClear' } },
        // 复制粘贴与数据校验
        { i18nKey: 'app.compMenu.gridCopyPasteAndValidation', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_edit_valid' }, query: { previewPath: '%2FextendCellArea%2Fgrid%2Fedit%2Fvalid' } } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义编辑模板
            { i18nKey: 'app.compMenu.gridValidateTemplateEdit', routerLink: { name: 'ComponentGridValidateTemplateEdit' } },
            // 自定义错误提示模板
            { i18nKey: 'app.compMenu.gridValidateTemplateValid', routerLink: { name: 'ComponentGridValidateTemplateValid' } }
          ]
        }
      ]
    },
    {
      // 实现自定义编辑
      i18nKey: 'app.compMenu.gridImplementCustomEdit',
      children: [
        {
          // 基于列表插槽模板实现
          i18nKey: 'app.compMenu.gridBasedOnListSlotTemplate',
          children: [
            // 默认全部编辑
            { i18nKey: 'app.compMenu.gridCustomEditRewriteDefaulEdit', routerLink: { name: 'ComponentGridCustomEditRewriteDefaulEdit' } },
            // 按钮编辑
            { i18nKey: 'app.compMenu.gridCustomEditRewriteMultiRow', routerLink: { name: 'ComponentGridCustomEditRewriteMultiRow' } },
            // 单击编辑
            { i18nKey: 'app.compMenu.gridCustomEditRewriteClickEdit', routerLink: { name: 'ComponentGridCustomEditRewriteClickEdit' } }
          ]
        },
        {
          // 基于可编辑实现
          i18nKey: 'app.compMenu.gridBasedOnEditable',
          children: [
            // 默认全部编辑
            { i18nKey: 'app.compMenu.gridCustomEditMixingDefaulEdit', routerLink: { name: 'ComponentGridCustomEditMixingDefaulEdit' } },
            // 数据校验
            { i18nKey: 'app.compMenu.gridCustomEditMixingValid', routerLink: { name: 'ComponentGridCustomEditMixingValid' } },
            // 增删改查
            { i18nKey: 'app.compMenu.gridCustomEditMixingClick', routerLink: { name: 'ComponentGridCustomEditMixingClick' } }
          ]
        }
      ]
    },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.gridCustomSlotTemplate',
      children: [
        // 自定义布局模板
        { i18nKey: 'app.compMenu.gridTemplateLayout', routerLink: { name: 'ComponentGridTemplateLayout' } },
        // 自定义表单模板
        { i18nKey: 'app.compMenu.gridTemplateForm', routerLink: { name: 'ComponentGridTemplateForm' } },
        // 自定义分页模板
        { i18nKey: 'app.compMenu.gridTemplatePager', routerLink: { name: 'ComponentGridTemplatePager' } },
        // 自定义单元格模板
        { i18nKey: 'app.compMenu.gridTemplateDefault', routerLink: { name: 'ComponentGridTemplateDefault' } },
        // 自定义标题模板
        { i18nKey: 'app.compMenu.gridTemplateTitle', routerLink: { name: 'ComponentGridTemplateTitle' } },
        // 自定义表头模板
        { i18nKey: 'app.compMenu.gridTemplateHeader', routerLink: { name: 'ComponentGridTemplateHeader' } },
        // 自定义表尾模板
        { i18nKey: 'app.compMenu.gridTemplateFooter', routerLink: { name: 'ComponentGridTemplateFooter' } },
        // 自定义单元格提示模板
        { i18nKey: 'app.compMenu.gridTemplateTooltip', routerLink: { name: 'ComponentGridTemplateTooltip' } },
        // 自定义排序按钮模板
        { i18nKey: 'app.compMenu.gridTemplateSort', routerLink: { name: 'ComponentGridTemplateSort' } },
        // 自定义复选框模板
        { i18nKey: 'app.compMenu.gridTemplateCheckbox', routerLink: { name: 'ComponentGridTemplateCheckbox' } },
        // 自定义单选框模板
        { i18nKey: 'app.compMenu.gridTemplateRadio', routerLink: { name: 'ComponentGridTemplateRadio' } },
        // 自定义展开行模板
        { i18nKey: 'app.compMenu.gridTemplateContent', routerLink: { name: 'ComponentGridTemplateContent' } },
        // 自定义筛选模板
        { i18nKey: 'app.compMenu.gridTemplateFilter', routerLink: { name: 'ComponentGridTemplateFilter' } },
        // 自定义编辑模板
        { i18nKey: 'app.compMenu.gridTemplateEdit', routerLink: { name: 'ComponentGridTemplateEdit' } },
        // 自定义单元格校验模板
        { i18nKey: 'app.compMenu.gridTemplateValid', routerLink: { name: 'ComponentGridTemplateValid' } }
      ]
    },
    {
      // 按键导航
      i18nKey: 'app.compMenu.gridKeyboardNavigation',
      children: [
        // 单元格选中
        { i18nKey: 'app.compMenu.gridKeyboardSelected', routerLink: { name: 'ComponentGridKeyboardSelected' } },
        // 按键操作
        { i18nKey: 'app.compMenu.gridKeyboardKeyboard', routerLink: { name: 'ComponentGridKeyboardKeyboard' } },
        // 高亮行
        { i18nKey: 'app.compMenu.gridKeyboardCurrRow', routerLink: { name: 'ComponentGridKeyboardCurrRow' } },
        // 高亮列
        { i18nKey: 'app.compMenu.gridKeyboardCurrColumn', routerLink: { name: 'ComponentGridKeyboardCurrColumn' } },
        // 高亮行与列
        { i18nKey: 'app.compMenu.gridKeyboardCurrRowCol', routerLink: { name: 'ComponentGridKeyboardCurrRowCol' } },
        // 切换选中状态
        { i18nKey: 'app.compMenu.gridKeyboardSelection', routerLink: { name: 'ComponentGridKeyboardSelection' } },
        // Tab键最后自动新增行
        { i18nKey: 'app.compMenu.gridKeyTabAppend', routerLink: { name: 'ComponentGridKeyTabAppend' } },
        // 回车自动新增一行
        { i18nKey: 'app.compMenu.gridKeyboardEnterAppend', routerLink: { name: 'ComponentGridKeyboardEnterAppend' } },
        // 可编辑按键操作
        { i18nKey: 'app.compMenu.gridKeyboardEdit', routerLink: { name: 'ComponentGridKeyboardEdit' } },
        // 设置为追加式编辑
        { i18nKey: 'app.compMenu.gridKeyboardEditMethod', routerLink: { name: 'ComponentGridKeyboardEditMethod' } },
        // 树结构按键操作
        { i18nKey: 'app.compMenu.gridKeyboardTree', routerLink: { name: 'ComponentGridKeyboardTree' } },
        // 树结构可编辑
        { i18nKey: 'app.compMenu.gridKeyboardTreeEdit', routerLink: { name: 'ComponentGridKeyboardTreeEdit' } },
        // 撤销与重做
        { i18nKey: 'app.compMenu.gridKeyboardUndoRedo', routerLink: { name: 'ComponentGridKeyboardUndoRedo' } },
        // 右键菜单-全键盘
        { i18nKey: 'app.compMenu.gridContextMenuFullKeyboard', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_menu' }, query: { previewPath: '%2FextendCellArea%2Fplugin%2Fplugin-menu%2Fgrid%2FareaBase' } } },
        // 单元格选择-全键盘
        { i18nKey: 'app.compMenu.gridCellSelectFullKeyboard', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_keypad' }, query: { previewPath: '%2FextendCellArea%2Fgrid%2Fkeypad%2Fkeypad' } } }
      ]
    },
    {
      // 导出数据
      i18nKey: 'app.compMenu.gridExportData',
      children: [
        // 导出数据
        { i18nKey: 'app.compMenu.gridExportBase', routerLink: { name: 'ComponentGridExportBase' } },
        // 导出 TXT 格式
        { i18nKey: 'app.compMenu.gridExportTxt', routerLink: { name: 'ComponentGridExportTxt' } },
        // 导出 XML 格式
        { i18nKey: 'app.compMenu.gridExportXml', routerLink: { name: 'ComponentGridExportXml' } },
        // 导出 HTML 格式
        { i18nKey: 'app.compMenu.gridExportHtml', routerLink: { name: 'ComponentGridExportHtml' } },
        // 导出 CSV 格式
        { i18nKey: 'app.compMenu.gridExportCsv', routerLink: { name: 'ComponentGridExportCsv' } },
        // 导出 XLSX 格式
        { i18nKey: 'app.compMenu.gridExportXlsx', isPlugin: true, linkUrl: `${otherUrl}#/plugin-export-xlsx/grid/export`, linkTarget: '_blank' },
        // 导出 PDF 格式
        { i18nKey: 'app.compMenu.gridExportPdf', isPlugin: true, linkUrl: `${otherUrl}#/plugin-export-pdf/grid/export`, linkTarget: '_blank' },
        // 自定义数据
        { i18nKey: 'app.compMenu.gridCustomData', routerLink: { name: 'ComponentGridExportData' } },
        // 格式化导出内容
        { i18nKey: 'app.compMenu.gridExportExportMethod', routerLink: { name: 'ComponentGridExportExportMethod' } },
        // 排除列
        { i18nKey: 'app.compMenu.gridExportExcludeFields', routerLink: { name: 'ComponentGridExportExcludeFields' } },
        // 指定列
        { i18nKey: 'app.compMenu.gridExportIncludeFields', routerLink: { name: 'ComponentGridExportIncludeFields' } },
        // 自定义列
        { i18nKey: 'app.compMenu.gridExportColumns', routerLink: { name: 'ComponentGridExportColumns' } },
        // 禁止勾选列
        { i18nKey: 'app.compMenu.gridExportCheckMethod', routerLink: { name: 'ComponentGridExportCheckMethod' } },
        // 单元格类型
        { i18nKey: 'app.compMenu.gridExportCellType', routerLink: { name: 'ComponentGridExportCellType' } },
        // 高级导出
        { i18nKey: 'app.compMenu.gridExportAdvanced', routerLink: { name: 'ComponentGridExportAdvanced' } },
        // 弹窗参数
        { i18nKey: 'app.compMenu.gridExportModelOptions', routerLink: { name: 'ComponentGridExportModelOptions' } },
        // 功能设置
        { i18nKey: 'app.compMenu.gridExportSettingOptions', routerLink: { name: 'ComponentGridExportSettingOptions' } },
        // 服务端导出
        { i18nKey: 'app.compMenu.gridExportRemote', routerLink: { name: 'ComponentGridExportRemote' } },
        // 自定义保存类型
        { i18nKey: 'app.compMenu.gridExportTypes', routerLink: { name: 'ComponentGridExportTypes' } },
        // 自定义选择数据
        { i18nKey: 'app.compMenu.gridExportModes', routerLink: { name: 'ComponentGridExportModes' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.gridExportTemplateTop', routerLink: { name: 'ComponentGridExportTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.gridExportTemplateBottom', routerLink: { name: 'ComponentGridExportTemplateBottom' } },
            // 自定义参数设置模板
            { i18nKey: 'app.compMenu.gridExportTemplateParameter', routerLink: { name: 'ComponentGridExportTemplateParameter' } },
            // 自定义表尾模板
            { i18nKey: 'app.compMenu.gridExportTemplateFooter', routerLink: { name: 'ComponentGridExportTemplateFooter' } },
            // 自定义默认模板
            { i18nKey: 'app.compMenu.gridExportTemplateDefault', routerLink: { name: 'ComponentGridExportTemplateDefault' } }
          ]
        }
      ]
    },
    {
      // 导入数据
      i18nKey: 'app.compMenu.gridImportData',
      children: [
        // 导入数据
        { i18nKey: 'app.compMenu.gridImportBase', routerLink: { name: 'ComponentGridImportBase' } },
        // 导入 TXT 格式
        { i18nKey: 'app.compMenu.gridImportTxt', routerLink: { name: 'ComponentGridImportTxt' } },
        // 导入 XML 格式
        { i18nKey: 'app.compMenu.gridImportXml', routerLink: { name: 'ComponentGridImportXml' } },
        // 导入 HTML 格式
        { i18nKey: 'app.compMenu.gridImportHtml', routerLink: { name: 'ComponentGridImportHtml' } },
        // 导入 CSV 格式
        { i18nKey: 'app.compMenu.gridImportCsv', routerLink: { name: 'ComponentGridImportCsv' } },
        // 导入 XLSX 格式
        { i18nKey: 'app.compMenu.gridImportXlsx', isPlugin: true, linkUrl: `${otherUrl}#/plugin-export-xlsx/grid/import` },
        // 高级导入
        { i18nKey: 'app.compMenu.gridImportAdvanced', routerLink: { name: 'ComponentGridImportAdvanced' } },
        // 服务端导入
        { i18nKey: 'app.compMenu.gridImportRemote', routerLink: { name: 'ComponentGridImportRemote' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.gridImportTemplateTop', routerLink: { name: 'ComponentGridImportTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.gridImportTemplateBottom', routerLink: { name: 'ComponentGridImportTemplateBottom' } },
            // 自定义表尾模板
            { i18nKey: 'app.compMenu.gridImportTemplateFooter', routerLink: { name: 'ComponentGridImportTemplateFooter' } },
            // 自定义默认模板
            { i18nKey: 'app.compMenu.gridImportTemplateDefault', routerLink: { name: 'ComponentGridImportTemplateDefault' } }
          ]
        }
      ]
    },
    {
      // 打印表格
      i18nKey: 'app.compMenu.gridPrintTable',
      children: [
        // 打印表格
        { i18nKey: 'app.compMenu.gridPrintBase', routerLink: { name: 'ComponentGridPrintBase' } },
        // 列宽
        { i18nKey: 'app.compMenu.gridPrintWidth', routerLink: { name: 'ComponentGridPrintWidth' } },
        // 自定义页眉/标题
        { i18nKey: 'app.compMenu.gridPrintHeader', routerLink: { name: 'ComponentGridPrintHeader' } },
        // 自定义页尾/页码
        { i18nKey: 'app.compMenu.gridPrintFooter', routerLink: { name: 'ComponentGridPrintFooter' } },
        // 设置边距
        { i18nKey: 'app.compMenu.gridPrintMargin', routerLink: { name: 'ComponentGridPrintMargin' } },
        // 自定义顶部和底部
        { i18nKey: 'app.compMenu.gridPrintBeforeMethod', routerLink: { name: 'ComponentGridPrintBeforeMethod' } },
        // 指定列
        { i18nKey: 'app.compMenu.gridPrintColumns', routerLink: { name: 'ComponentGridPrintColumns' } },
        // 禁止勾选列
        { i18nKey: 'app.compMenu.gridPrintCheckMethod', routerLink: { name: 'ComponentGridPrintCheckMethod' } },
        // 高级打印
        { i18nKey: 'app.compMenu.gridPrintAdvanced', routerLink: { name: 'ComponentGridPrintAdvanced' } },
        // 弹窗参数
        { i18nKey: 'app.compMenu.gridPrintModelOptions', routerLink: { name: 'ComponentGridPrintModelOptions' } },
        // 功能设置
        { i18nKey: 'app.compMenu.gridPrintSettingOptions', routerLink: { name: 'ComponentGridPrintSettingOptions' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.gridCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.gridPrintTemplateTop', routerLink: { name: 'ComponentGridPrintTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.gridPrintTemplateBottom', routerLink: { name: 'ComponentGridPrintTemplateBottom' } },
            // 自定义参数设置模板
            { i18nKey: 'app.compMenu.gridPrintTemplateParameter', routerLink: { name: 'ComponentGridPrintTemplateParameter' } },
            // 自定义表尾模板
            { i18nKey: 'app.compMenu.gridPrintTemplateFooter', routerLink: { name: 'ComponentGridPrintTemplateFooter' } },
            // 自定义默认模板
            { i18nKey: 'app.compMenu.gridPrintTemplateDefault', routerLink: { name: 'ComponentGridPrintTemplateDefault' } }
          ]
        },
        // 实现将表格切割为多页打印
        { i18nKey: 'app.compMenu.gridPrintPage', routerLink: { name: 'ComponentGridPrintPage' } },
        // 实现打印多张表格
        { i18nKey: 'app.compMenu.gridPrintMultilist', routerLink: { name: 'ComponentGridPrintMultilist' } },
        // 实现打印出货单
        { i18nKey: 'app.compMenu.gridPrintOrder', routerLink: { name: 'ComponentGridPrintOrder' } }
      ]
    },
    {
      // 虚拟滚动（超大数据量表格）
      i18nKey: 'app.compMenu.gridVirtualScrollLargeData',
      children: [
        // 纵向虚拟滚动
        { i18nKey: 'app.compMenu.gridScrollVertical', routerLink: { name: 'ComponentGridScrollVertical' } },
        // 横向虚拟滚动
        { i18nKey: 'app.compMenu.gridScrollHorizontal', routerLink: { name: 'ComponentGridScrollHorizontal' } },
        // 紧凑型单元格
        { i18nKey: 'app.compMenu.gridScrollCompactV', routerLink: { name: 'ComponentGridScrollCompactV' } },
        // 紧凑型单元格 + 可编辑
        { i18nKey: 'app.compMenu.gridScrollCompactEdit', routerLink: { name: 'ComponentGridScrollCompactEdit' } },
        // 列头自适应换行
        { i18nKey: 'app.compMenu.gridScrollColBreak', routerLink: { name: 'ComponentGridScrollColBreak' } },
        // 纵向和横向
        { i18nKey: 'app.compMenu.gridScrollHV', routerLink: { name: 'ComponentGridScrollHV' }, keywords: 'loadData,reloadData,loadColumn,reloadColumn' },
        // 排序与筛选
        { i18nKey: 'app.compMenu.gridScrollHFull', routerLink: { name: 'ComponentGridScrollHFull' } },
        // 函数式加载数据
        { i18nKey: 'app.compMenu.gridScrollLoadData', routerLink: { name: 'ComponentGridScrollLoadData' } },
        // 冻结列 + 复杂渲染
        { i18nKey: 'app.compMenu.gridScrollFixed', routerLink: { name: 'ComponentGridScrollFixed' } },
        // 复杂渲染 + 大量下拉框
        { i18nKey: 'app.compMenu.gridScrollSelect', routerLink: { name: 'ComponentGridScrollSelect' } },
        // 滚动模式 + 复杂渲染
        { i18nKey: 'app.compMenu.gridScrollMode', routerLink: { name: 'ComponentGridScrollMode' } },
        // 自适应列宽
        { i18nKey: 'app.compMenu.gridScrollAutoColumnWidth', routerLink: { name: 'ComponentGridScrollAutoColumnWidth' } },
        // 设置同等行高
        { i18nKey: 'app.compMenu.gridScrollRowHeight', routerLink: { name: 'ComponentGridScrollRowHeight' } },
        // 自适应行高
        { i18nKey: 'app.compMenu.gridScrollAutoRowHeight', routerLink: { name: 'ComponentGridScrollAutoRowHeight' }, keywords: '自适应行高,自适应高度,auto-height' },
        // 自适应行高 + 纵向和横向
        { i18nKey: 'app.compMenu.gridScrollAutoRowVH', routerLink: { name: 'ComponentGridScrollAutoRowVH' }, keywords: '自适应行高,自适应高度,auto-height' },
        // 自适应行高 + 复杂渲染
        { i18nKey: 'app.compMenu.gridScrollAutoRowFixed', routerLink: { name: 'ComponentGridScrollAutoRowFixed' }, keywords: '自适应行高,自适应高度,auto-height' },
        // 设置不同行高 + 自适应行高
        { i18nKey: 'app.compMenu.gridScrollSetRowHeight', routerLink: { name: 'ComponentGridScrollSetRowHeight' } },
        // 拖拽调整行顺序
        { i18nKey: 'app.compMenu.gridScrollDragRow', routerLink: { name: 'ComponentGridScrollDragRow' } },
        // 拖拽调整列顺序
        { i18nKey: 'app.compMenu.gridScrollDragCol', routerLink: { name: 'ComponentGridScrollDragCol' } },
        // 使用分组表头
        { i18nKey: 'app.compMenu.gridScrollGroup', routerLink: { name: 'ComponentGridScrollGroup' } },
        // 使用表尾
        { i18nKey: 'app.compMenu.gridScrollFooter', routerLink: { name: 'ComponentGridScrollFooter' } },
        // 合并行与列
        { i18nKey: 'app.compMenu.gridScrollMerge', routerLink: { name: 'ComponentGridScrollMerge' } },
        // 合并与复杂功能
        { i18nKey: 'app.compMenu.gridScrollMergeFixed', routerLink: { name: 'ComponentGridScrollMergeFixed' } },
        // 大量单元格合并
        { i18nKey: 'app.compMenu.gridScrollMergeBig', routerLink: { name: 'ComponentGridScrollMergeBig' } },
        // 树形 + 纵向
        { i18nKey: 'app.compMenu.gridScrollTree', routerLink: { name: 'ComponentGridScrollTree' } },
        // 树形 + 纵向和横向
        { i18nKey: 'app.compMenu.gridScrollHVTree', routerLink: { name: 'ComponentGridScrollHVTree' } },
        // 树拖拽 + 纵向
        { i18nKey: 'app.compMenu.gridScrollDragTree', routerLink: { name: 'ComponentGridScrollDragTree' } },
        // 展开行
        { i18nKey: 'app.compMenu.gridScrollExpand', routerLink: { name: 'ComponentGridScrollExpand' } },
        // 展开行 + 复杂子表渲染
        { i18nKey: 'app.compMenu.gridScrollExpandFixed', routerLink: { name: 'ComponentGridScrollExpandFixed' } },
        // 可编辑 + 纵向
        { i18nKey: 'app.compMenu.gridScrollEdit', routerLink: { name: 'ComponentGridScrollEdit' } },
        // 可编辑 + 纵向和横向
        { i18nKey: 'app.compMenu.gridScrollHVEdit', routerLink: { name: 'ComponentGridScrollHVEdit' } },
        // 按键导航
        { i18nKey: 'app.compMenu.gridScrollKeyboard', routerLink: { name: 'ComponentGridScrollKeyboard' } },
        // 百万级数据量
        { i18nKey: 'app.compMenu.gridScrollBigData', routerLink: { name: 'ComponentGridScrollBigData' }, keywords: 'big' }
      ]
    },
    {
      // 数据代理
      i18nKey: 'app.compMenu.gridDataProxy',
      children: [
        // 查询接口
        { i18nKey: 'app.compMenu.gridProxyQuery', routerLink: { name: 'ComponentGridProxyQuery' } },
        // 分页查询接口
        { i18nKey: 'app.compMenu.gridProxyPager', routerLink: { name: 'ComponentGridProxyPager' } },
        // 手动调用 - 操作分页
        { i18nKey: 'app.compMenu.gridProxyManualPager', routerLink: { name: 'ComponentGridProxyManualPager' } },
        // 工具栏 - 查询
        { i18nKey: 'app.compMenu.gridProxyToolbarQuery', routerLink: { name: 'ComponentGridProxyToolbarQuery' } },
        // 手动调用 - 查询
        { i18nKey: 'app.compMenu.gridProxyManualQuery', routerLink: { name: 'ComponentGridProxyManualQuery' } },
        // 集成排序查询
        { i18nKey: 'app.compMenu.gridProxySort', routerLink: { name: 'ComponentGridProxySort' } },
        // 手动调用 - 操作排序
        { i18nKey: 'app.compMenu.gridProxyManualSort', routerLink: { name: 'ComponentGridProxyManualSort' } },
        // 集成筛选查询
        { i18nKey: 'app.compMenu.gridProxyFilter', routerLink: { name: 'ComponentGridProxyFilter' } },
        // 集成表单查询
        { i18nKey: 'app.compMenu.gridProxyForm', routerLink: { name: 'ComponentGridProxyForm' } },
        // 集成表尾查询
        { i18nKey: 'app.compMenu.gridProxyFooter', routerLink: { name: 'ComponentGridProxyFooter' } },
        // 集成分页序号
        { i18nKey: 'app.compMenu.gridProxySeq', routerLink: { name: 'ComponentGridProxySeq' } },
        // 工具栏 - 全量数据导出
        { i18nKey: 'app.compMenu.gridProxyToolbarExport', routerLink: { name: 'ComponentGridProxyToolbarExport' } },
        // 工具栏 - 服务端导出
        { i18nKey: 'app.compMenu.gridProxyToolbarRemoteExport', routerLink: { name: 'ComponentGridProxyToolbarRemoteExport' } },
        // 工具栏 - 删除已选
        { i18nKey: 'app.compMenu.gridProxyToolbarDelete', routerLink: { name: 'ComponentGridProxyToolbarDelete' } },
        // 手动调用 - 删除已选
        { i18nKey: 'app.compMenu.gridProxyManualDelete', routerLink: { name: 'ComponentGridProxyManualDelete' } },
        // 工具栏 - 批量标记删除
        { i18nKey: 'app.compMenu.gridProxyToolbarMark', routerLink: { name: 'ComponentGridProxyToolbarMark' } },
        // 手动调用 - 标记删除状态
        { i18nKey: 'app.compMenu.gridProxyManualMark', routerLink: { name: 'ComponentGridProxyManualMark' } },
        // 工具栏 - 增删改查
        { i18nKey: 'app.compMenu.gridProxyToolbarSave', routerLink: { name: 'ComponentGridProxyToolbarSave' } },
        // 手动调用 - 增删改查
        { i18nKey: 'app.compMenu.gridProxyManualSave', routerLink: { name: 'ComponentGridProxyManualSave' } }
      ]
    },
    {
      // 表格搜索
      i18nKey: 'app.compMenu.gridTableSearch',
      children: [
        // 实现表格搜索
        { i18nKey: 'app.compMenu.gridSearchList', routerLink: { name: 'ComponentGridSearchList' } },
        // 实现树形表格搜索
        { i18nKey: 'app.compMenu.gridSearchTree', routerLink: { name: 'ComponentGridSearchTree' } },
        // 查找与替换
        { i18nKey: 'app.compMenu.gridFindAndReplace', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'table_extend_cell_area_fnr' }, query: { previewPath: '%2FextendCellArea%2Fgrid%2Fexcel%2Ffnr' } } }
      ]
    },
    {
      // 滚动条
      i18nKey: 'app.compMenu.gridScrollbar',
      children: [
        {
          // 原生滚动条
          i18nKey: 'app.compMenu.gridNativeScrollbar',
          children: [
            // 是否显示
            { i18nKey: 'app.compMenu.gridScrollbarNativeBarVisible', routerLink: { name: 'ComponentGridScrollbarNativeBarVisible' } },
            // 滚动条宽度
            { i18nKey: 'app.compMenu.gridScrollbarNativeBarStyle', routerLink: { name: 'ComponentGridScrollbarNativeBarStyle' } },
            // 滚动条位置
            { i18nKey: 'app.compMenu.gridScrollbarNativeBarPos', routerLink: { name: 'ComponentGridScrollbarNativeBarPos' } }
          ]
        },
        {
          // 虚拟滚动条
          i18nKey: 'app.compMenu.gridVirtualScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.gridScrollbarUseScrollbarScrollbar', routerLink: { name: 'ComponentGridScrollbarUseScrollbarScrollbar' } },
            // 滚动条宽度
            { i18nKey: 'app.compMenu.gridScrollbarUseScrollbarBarWidth', routerLink: { name: 'ComponentGridScrollbarUseScrollbarBarWidth' } },
            // 滚动条颜色
            { i18nKey: 'app.compMenu.gridScrollbarUseScrollbarBarColor', routerLink: { name: 'ComponentGridScrollbarUseScrollbarBarColor' } },
            // 显示位置
            { i18nKey: 'app.compMenu.gridScrollbarUseScrollbarPosition', routerLink: { name: 'ComponentGridScrollbarUseScrollbarPosition' } },
            // 自动隐藏
            { i18nKey: 'app.compMenu.gridScrollbarUseScrollbarAutoHide', routerLink: { name: 'ComponentGridScrollbarUseScrollbarAutoHide' } },
            // 悬浮滚动条
            { i18nKey: 'app.compMenu.gridScrollbarUseScrollbarFluentOverlay', routerLink: { name: 'ComponentGridScrollbarUseScrollbarFluentOverlay' } }
          ]
        }
      ]
    },
    {
      // 事件监听
      i18nKey: 'app.compMenu.gridEventListen',
      children: [
        // 准备就绪
        { i18nKey: 'app.compMenu.gridEventsReady', routerLink: { name: 'ComponentGridEventsReady' } },
        // 数据加载事件
        { i18nKey: 'app.compMenu.gridEventsRendered', routerLink: { name: 'ComponentGridEventsRendered' } },
        // 点击/双击事件
        { i18nKey: 'app.compMenu.gridEventsClick', routerLink: { name: 'ComponentGridEventsClick' } },
        // 滚动事件
        { i18nKey: 'app.compMenu.gridEventsScroll', routerLink: { name: 'ComponentGridEventsScroll' } }
      ]
    },
    {
      // 无限加载
      i18nKey: 'app.compMenu.gridInfiniteLoading',
      children: [
        // 实现加载行
        { i18nKey: 'app.compMenu.gridLoadMoreVertical', routerLink: { name: 'ComponentGridLoadMoreVertical' } },
        // 实现加载列
        { i18nKey: 'app.compMenu.gridLoadMoreHorizontal', routerLink: { name: 'ComponentGridLoadMoreHorizontal' } },
        // 实现同时加载行与列
        { i18nKey: 'app.compMenu.gridLoadMoreVH', routerLink: { name: 'ComponentGridLoadMoreVH' } },
        // 指定阈值加载行
        { i18nKey: 'app.compMenu.gridLoadMoreBoundaryY', routerLink: { name: 'ComponentGridLoadMoreBoundaryY' } },
        // 指定阈值加载列
        { i18nKey: 'app.compMenu.gridLoadMoreBoundaryX', routerLink: { name: 'ComponentGridLoadMoreBoundaryX' } },
        // 指定阈值同时加载行与列
        { i18nKey: 'app.compMenu.gridLoadMoreBoundaryXY', routerLink: { name: 'ComponentGridLoadMoreBoundaryXY' } }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.compMenu.gridFeatureExamples',
      children: [
        // 自定义序号字段
        { i18nKey: 'app.compMenu.gridOtherSeqField', routerLink: { name: 'ComponentGridOtherSeqField' } },
        // 紧凑型单元格
        { i18nKey: 'app.compMenu.gridOtherCompactCell', routerLink: { name: 'ComponentGridOtherCompactCell' } },
        // 单元格性能优化
        { i18nKey: 'app.compMenu.gridOtherOptimization', routerLink: { name: 'ComponentGridOtherOptimization' } },
        // 操作列的显示隐藏
        { i18nKey: 'app.compMenu.gridOtherVisibleColumn', routerLink: { name: 'ComponentGridOtherVisibleColumn' } },
        // 实现折叠列
        { i18nKey: 'app.compMenu.gridOtherCollapseColumn', routerLink: { name: 'ComponentGridOtherCollapseColumn' } },
        // 在页签中使用
        { i18nKey: 'app.compMenu.gridOtherTabs', routerLink: { name: 'ComponentGridOtherTabs' } },
        // 定位行、定位列的使用
        { i18nKey: 'app.compMenu.gridOtherScrollTo', routerLink: { name: 'ComponentGridOtherScrollTo' } },
        // 实现数据自动滚动
        { i18nKey: 'app.compMenu.gridOtherAutoScroll', routerLink: { name: 'ComponentGridOtherAutoScroll' } },
        // 实现数据定时更新
        { i18nKey: 'app.compMenu.gridOtherAutoIncrement', routerLink: { name: 'ComponentGridOtherAutoIncrement' } },
        // 实现反转列与行
        { i18nKey: 'app.compMenu.gridOtherReverse', routerLink: { name: 'ComponentGridOtherReverse' } },
        // 实现上传文件列表
        { i18nKey: 'app.compMenu.gridOtherFileList', routerLink: { name: 'ComponentGridOtherFileList' } },
        // 实现多行文本溢出省略
        { i18nKey: 'app.compMenu.gridOtherLineEllipsis', routerLink: { name: 'ComponentGridOtherLineEllipsis' } },
        // 实现最小行高同时自适应行高
        { i18nKey: 'app.compMenu.gridOtherMinAutoRowHeight', routerLink: { name: 'ComponentGridOtherMinAutoRowHeight' } },
        // 实现动态生成月份表头
        { i18nKey: 'app.compMenu.gridOtherYearMonth', routerLink: { name: 'ComponentGridOtherYearMonth' } },
        // 实现分页复选框选择
        { i18nKey: 'app.compMenu.gridOtherPageCheckbox', routerLink: { name: 'ComponentGridOtherPageCheckbox' } },
        // 实现记账凭证
        { i18nKey: 'app.compMenu.gridOtherBookkeepingVoucher', routerLink: { name: 'ComponentGridOtherBookkeepingVoucher' } },
        // 单元格可拖拽调整宽高
        { i18nKey: 'app.compMenu.gridOtherAllRowColDrag', routerLink: { name: 'ComponentGridOtherAllRowColDrag' } },
        // 实现粘贴上传
        { i18nKey: 'app.compMenu.gridOtherPasteToUpload', routerLink: { name: 'ComponentGridOtherPasteToUpload' } },
        // 实现左边树和右边表格
        { i18nKey: 'app.compMenu.gridOtherLeftRight', routerLink: { name: 'ComponentGridOtherLeftRight' } },
        // 实现表格穿梭框选择
        { i18nKey: 'app.compMenu.gridOtherTableTransfer', routerLink: { name: 'ComponentGridOtherTableTransfer' } },
        // 树形实现子节点自定义表头
        { i18nKey: 'app.compMenu.gridOtherTreeSubCols', routerLink: { name: 'ComponentGridOtherTreeSubCols' } },
        // 实现产品对比表
        { i18nKey: 'app.compMenu.gridOtherCompareTable', routerLink: { name: 'ComponentGridOtherCompareTable' } },
        // 实现复杂的分组列和数据合并大类
        { i18nKey: 'app.compMenu.gridOtherRowColMerge', routerLink: { name: 'ComponentGridOtherRowColMerge' } }
      ]
    }
  ]
}
