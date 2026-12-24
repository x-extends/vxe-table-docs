<template>
  <div>
    <CodeLight path="grid/editRender/vxe-date-picker/Demo1">
      <template #tip>
        <!--VxeDatePicker 日期选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRenderVxeDatePicker')">
          <div>查看 <ApiLink name="date-picker" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/editRender/vxe-date-picker/Demo2">
      <template #tip>
        <!--更多类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditRenderVxeDatePickerD21')">
          <div>通过 <code>props.type</code> 设置周、年份、季度、月份等更多日期类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
