<template>
  <div>
    <CodeLight path="grid/export/data/Demo1">
      <template #tip>
        <!--自定义数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomData')">
          <div>导出时可以通过指定 data 来自定义数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
