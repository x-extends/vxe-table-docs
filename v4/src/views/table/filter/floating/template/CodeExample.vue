<template>
  <div>
    <CodeLight path="table/filter/floating/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableFilterFloatingTemplate')">
          <div>通过插槽自定义筛选面板的内容模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
