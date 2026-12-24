<template>
  <div>
    <CodeLight path="table/scroll/rowHeight/Demo1">
      <template #tip>
        <!--设置行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollRowHeight')">
          <div>纵向虚拟滚动启用后，还可以通过 <ApiLink name="table" prop="cell-config" />.height 修改单元格的高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
