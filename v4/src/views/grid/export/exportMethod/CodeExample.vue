<template>
  <div>
    <CodeLight path="grid/export/exportMethod/Demo1">
      <template #tip>
        <!--格式化导出内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportExportMethod')">
          <div>通过 <ApiLink name="grid" prop="export-method" /> 可以格式化导出单元格的内容</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridExportExportMethodD12')">
          <div>优先级 <ApiLink name="grid" prop="export-method" /> > <ApiLink name="grid" prop="formatter" /> > <ApiLink name="grid" prop="field" />，两者区别是一个会显示在单元格中，一个不会显示在单元格中</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/export/exportMethod/Demo2">
      <template #tip>
        <!--格式化导出内容-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExportExportMethodD21')">
          <div>通过 <ApiLink name="grid" prop="formatter" /> 来格式化</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
