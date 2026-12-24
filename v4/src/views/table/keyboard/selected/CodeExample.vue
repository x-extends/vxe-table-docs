<template>
  <div>
    <CodeLight path="table/keyboard/selected/Demo1">
      <template #tip>
        <!--单元格选中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableKeyboardSelected')">
          <div>通过设置 mouse-config 启用单元格选择功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
