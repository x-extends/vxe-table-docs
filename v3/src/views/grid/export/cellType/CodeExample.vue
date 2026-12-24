<template>
  <div>
    <CodeLight path="grid/export/cellType/Demo1">
      <template #tip>
        <!--单元格类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportCellType')">
          <div>通过设置 <ApiLink name="table" prop="cell-type" /> 指定单元格的数据类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
