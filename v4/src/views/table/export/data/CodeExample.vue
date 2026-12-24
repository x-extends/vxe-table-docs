<template>
  <div>
    <CodeLight path="table/export/data/Demo1">
      <template #tip>
        <!--指定数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSpecifyData')">
          <div>通过 data 来传指定要导出的数据列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
