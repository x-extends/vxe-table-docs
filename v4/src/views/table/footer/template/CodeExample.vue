<template>
  <div>
    <CodeLight path="table/footer/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableFooterTemplate')">
          <div>通过列插槽 <code>#footer</code> 自定义表尾单元格内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
