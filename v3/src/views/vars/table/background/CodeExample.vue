<template>
  <div>
    <CodeLight path="vars/table/background/Demo1">
      <template #tip>
        <!--表格背景色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cssVarTableBackground')">
          <div>可以通过 css 变量修改表格背景色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
