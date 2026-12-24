<template>
  <div>
    <CodeLight path="grid/base/getColumn/Demo1">
      <template #tip>
        <!--数据表格列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseGetColumn')">
          <div>可以通过调用 <ApiLink name="table" prop="getColumns" />, <ApiLink name="table" prop="getTableColumn" /> 等方法获取当前列信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
