<template>
  <div>
    <CodeLight path="table/toolbar/refresh/Demo1">
      <template #tip>
        <!--刷新功能-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableToolbarRefresh')">
          <div>通过 <ApiLink name="toolbar" prop="refresh" /> 启用表格刷新功能，配合 <ApiLink name="toolbar" prop="refresh-options" />.<ApiLink name="toolbar" prop="queryMethod" /> 自定义刷新方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
