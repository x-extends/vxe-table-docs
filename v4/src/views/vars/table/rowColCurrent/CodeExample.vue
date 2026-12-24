<template>
  <div>
    <CodeLight path="vars/table/rowColCurrent/Demo1">
      <template #tip>
        <!--当前行与列背景色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cssVarTableRowColCurrent')">
          <div>可以通过 css 变量修改表格单元格边框样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
