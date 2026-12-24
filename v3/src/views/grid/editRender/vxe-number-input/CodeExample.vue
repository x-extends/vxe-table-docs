<template>
  <div>
    <CodeLight path="grid/editRender/vxe-number-input/Demo1">
      <template #tip>
        <!--VxeNumberInput 数值输入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRenderVxeNumberInput')">
          <div>查看 <ApiLink name="number-input" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/editRender/vxe-number-input/Demo2">
      <template #tip>
        <!--显示中文金额-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditRenderVxeNumberInputD21')">
          <div>通过 <code>props.type</code>='amount' 及中文金额格式化，在单元格中显示中文大写金额</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
