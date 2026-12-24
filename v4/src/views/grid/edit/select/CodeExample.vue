<template>
  <div>
    <CodeLight path="grid/edit/select/Demo1">
      <template #tip>
        <!--自动选中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditSelect')">
          <div>通过 item-render.autoSelect 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
