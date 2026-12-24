<template>
  <div>
    <CodeLight path="grid/rowResizable/manual/Demo1">
      <template #tip>
        <!--手动操作行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowResizableManual')">
          <div>通过调用 <ApiLink name="grid" prop="setRowHeight" /> 设置行高与 <ApiLink name="grid" prop="getRowHeight" /> 获取行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
