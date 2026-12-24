<template>
  <div>
    <CodeLight path="grid/keyboard/selected/Demo1">
      <template #tip>
        <!--单元格选中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridKeyboardSelected')">
          <div>通过设置 mouse-config 启用单元格选择功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
