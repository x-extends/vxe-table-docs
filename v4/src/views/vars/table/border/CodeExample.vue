<template>
  <div>
    <CodeLight path="vars/table/border/Demo1">
      <template #tip>
        <!--单元格边框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cssVarTableBorder')">
          <div>可以通过 css 变量修改表格单元格边框样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
