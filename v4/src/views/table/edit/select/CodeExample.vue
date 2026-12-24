<template>
  <div>
    <CodeLight path="table/edit/select/Demo1">
      <template #tip>
        <!--自动选中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditSelect')">
          <div>通过 item-render.autoSelect 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
