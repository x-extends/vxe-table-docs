<template>
  <div>
    <CodeLight path="table/scroll/edit/Demo1">
      <template #tip>
        <!--可编辑 + 横向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollEdit')">
          <div>开启虚拟滚动后支持单元格编辑，可切换不同数据量并增删行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
