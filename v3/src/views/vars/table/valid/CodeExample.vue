<template>
  <div>
    <CodeLight path="vars/table/valid/Demo1">
      <template #tip>
        <!--校验提示框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cssVarTableValid')">
          <div>可以通过 css 变量修改表格校验提示框的样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
