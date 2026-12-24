<template>
  <div>
    <CodeLight path="table/import/advanced/Demo1">
      <template #tip>
        <!--高级导入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableImportAdvanced')">
          <div>必须设置参数 import-config 才能启用高级导入功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
