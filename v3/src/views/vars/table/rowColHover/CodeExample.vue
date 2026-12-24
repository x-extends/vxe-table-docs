<template>
  <div>
    <CodeLight path="vars/table/rowColHover/Demo1">
      <template #tip>
        <!--行与列上移背景色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cssVarTableRowColHover')">
          <div>可以通过 css 变量修改表格单元格边框样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
