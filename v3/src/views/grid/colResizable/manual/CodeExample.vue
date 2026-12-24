<template>
  <div>
    <CodeLight path="grid/colResizable/manual/Demo1">
      <template #tip>
        <!--手动操作列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColResizableManual')">
          <div>通过调用 <ApiLink name="grid" prop="setColumnWidth" /> 设置列宽与 <ApiLink name="grid" prop="getColumnWidth" /> 获取列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
